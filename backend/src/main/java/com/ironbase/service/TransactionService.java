package com.ironbase.service;

import com.ironbase.dto.TransactionDto;
import com.ironbase.exception.InvalidOperationException;
import com.ironbase.exception.ResourceNotFoundException;
import com.ironbase.model.*;
import com.ironbase.repository.GymMemberRepository;
import com.ironbase.repository.MembershipPlanRepository;
import com.ironbase.repository.PhysicalProductRepository;
import com.ironbase.repository.StaffRepository;
import com.ironbase.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

/**
 * TransactionService menjalankan logika Sistem Kasir (POS).
 *
 * Bagian PALING PENTING: method tambahItemKeTransaksi() menerima objek
 * Purchasable yang sebenarnya merupakan Supplement, Merchandise, ATAU
 * MembershipPlan — namun diperlakukan secara seragam lewat interface
 * Purchasable. Inilah wujud konkret Polymorphism pada keranjang transaksi.
 */
@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final StaffRepository staffRepository;
    private final GymMemberRepository gymMemberRepository;
    private final PhysicalProductRepository physicalProductRepository;
    private final MembershipPlanRepository membershipPlanRepository;

    public TransactionService(TransactionRepository transactionRepository,
                               StaffRepository staffRepository,
                               GymMemberRepository gymMemberRepository,
                               PhysicalProductRepository physicalProductRepository,
                               MembershipPlanRepository membershipPlanRepository) {
        this.transactionRepository = transactionRepository;
        this.staffRepository = staffRepository;
        this.gymMemberRepository = gymMemberRepository;
        this.physicalProductRepository = physicalProductRepository;
        this.membershipPlanRepository = membershipPlanRepository;
    }

    public List<Transaction> getAll() {
        return transactionRepository.findAll();
    }

    public Transaction getById(Long id) {
        return transactionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Transaksi dengan id " + id + " tidak ditemukan"));
    }

    /**
     * Membuat transaksi baru beserta seluruh item di keranjang.
     * Setiap ItemRequest di-resolve menjadi objek Purchasable yang konkret
     * (Supplement / Merchandise / MembershipPlan), lalu ditambahkan ke
     * Transaction.tambahItem(Purchasable, int) — method yang sama,
     * untuk tipe yang berbeda-beda (Polymorphism).
     */
    @Transactional
    public Transaction createTransaction(TransactionDto.CreateRequest request) {
        Staff kasir = staffRepository.findById(request.getStaffId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff (kasir) tidak ditemukan"));

        GymMember member = null;
        if (request.getMemberId() != null) {
            member = gymMemberRepository.findById(request.getMemberId())
                    .orElseThrow(() -> new ResourceNotFoundException("Member tidak ditemukan"));
        }

        String idTransaksi = "TRX-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        Transaction transaction = new Transaction(idTransaksi, kasir, member);

        for (TransactionDto.ItemRequest itemReq : request.getItems()) {
            Purchasable purchasable = resolvePurchasable(itemReq.getItemType(), itemReq.getItemId());

            // Jika item berupa produk fisik, validasi & kurangi stok terlebih dahulu.
            if (purchasable instanceof PhysicalProduct physicalProduct) {
                boolean stokCukup = physicalProduct.kurangiStok(itemReq.getQuantity());
                if (!stokCukup) {
                    throw new InvalidOperationException(
                            "Stok tidak cukup untuk " + physicalProduct.getNamaBarang()
                                    + " (sisa: " + physicalProduct.getStok() + ")"
                    );
                }
                physicalProductRepository.save(physicalProduct);
            }

            // Method yang sama dipanggil untuk SEMUA tipe Purchasable.
            transaction.tambahItem(purchasable, itemReq.getQuantity());
        }

        // Kasir memproses transaksi (memenuhi method Staff.prosesTransaksi()).
        kasir.prosesTransaksi(transaction);

        return transactionRepository.save(transaction);
    }

    /**
     * Menyelesaikan pembayaran transaksi. Jika ada MembershipPlan di dalam
     * keranjang dan transaksi terkait seorang member, status member otomatis
     * diperpanjang (perpanjangMembership()).
     */
    @Transactional
    public Transaction checkout(Long transactionId, TransactionDto.CheckoutRequest request) {
        Transaction transaction = getById(transactionId);

        if ("SELESAI".equals(transaction.getStatus())) {
            throw new InvalidOperationException("Transaksi sudah diselesaikan sebelumnya");
        }

        transaction.selesaikan(request.getMetodePembayaran());

        // Jika ada item MEMBERSHIP_PLAN dan transaksi punya member terkait,
        // perpanjang membership member tersebut secara otomatis.
        if (transaction.getMember() != null) {
            for (TransactionItem item : transaction.getItems()) {
                if ("MEMBERSHIP_PLAN".equals(item.getItemType()) && item.getMembershipPlanId() != null) {
                    membershipPlanRepository.findById(item.getMembershipPlanId()).ifPresent(plan -> {
                        GymMember member = transaction.getMember();
                        member.perpanjangMembership(plan.getDurasiBulan() * item.getQuantity());
                        gymMemberRepository.save(member);
                    });
                }
            }
        }

        return transactionRepository.save(transaction);
    }

    public String getStruk(Long transactionId) {
        return getById(transactionId).generateStruk();
    }

    /**
     * Resolusi polymorphic: mengambil entitas konkret berdasarkan tipe,
     * lalu mengembalikannya sebagai interface Purchasable.
     */
    private Purchasable resolvePurchasable(String itemType, Long itemId) {
        return switch (itemType.toUpperCase()) {
            case "SUPPLEMENT", "MERCHANDISE" -> physicalProductRepository.findById(itemId)
                    .orElseThrow(() -> new ResourceNotFoundException("Produk dengan id " + itemId + " tidak ditemukan"));
            case "MEMBERSHIP_PLAN" -> membershipPlanRepository.findById(itemId)
                    .orElseThrow(() -> new ResourceNotFoundException("Membership plan dengan id " + itemId + " tidak ditemukan"));
            default -> throw new InvalidOperationException("Tipe item tidak dikenal: " + itemType);
        };
    }
}
