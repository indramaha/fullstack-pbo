import { useState } from "react";
import { PageHeader, Card, Badge, Button, EmptyState } from "../components/common/Common";
import { useFetch } from "../hooks/useFetch";
import { memberApi } from "../api/memberApi";
import { formatDate } from "../utils/format";
import MemberFormModal from "../components/common/MemberFormModal";
import PerpanjangModal from "../components/common/PerpanjangModal";
import type { GymMember } from "../types/user";

export default function MembersPage() {
  const members = useFetch(memberApi.getAll);
  const [showForm, setShowForm] = useState(false);
  const [perpanjangFor, setPerpanjangFor] = useState<GymMember | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Pengguna"
        title="Anggota Gym"
        description="Kelola data member, status keanggotaan, dan perpanjangan masa aktif."
        action={<Button onClick={() => setShowForm(true)}>+ Daftarkan Member</Button>}
      />

      <Card padded={false}>
        {(members.data ?? []).length === 0 ? (
          <EmptyState title="Belum ada member" description="Daftarkan member baru menggunakan tombol di atas." />
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Kontak</th>
                <th>Jenis Membership</th>
                <th>Status</th>
                <th>Berakhir</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {members.data!.map((m) => (
                <tr key={m.id}>
                  <td className="data-table__name">{m.nama}</td>
                  <td>
                    <div>{m.email}</div>
                    <div className="data-table__sub">{m.noTelp}</div>
                  </td>
                  <td>{m.jenisMembership}</td>
                  <td>
                    <Badge tone={m.statusAktif ? "mint" : "accent"}>
                      {m.statusAktif ? "Aktif" : "Tidak Aktif"}
                    </Badge>
                  </td>
                  <td className="data-table__sub">{formatDate(m.tanggalBerakhirMembership)}</td>
                  <td>
                    <Button variant="ghost" onClick={() => setPerpanjangFor(m)}>Perpanjang</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {showForm && (
        <MemberFormModal
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            members.reload();
          }}
        />
      )}

      {perpanjangFor && (
        <PerpanjangModal
          member={perpanjangFor}
          onClose={() => setPerpanjangFor(null)}
          onSaved={() => {
            setPerpanjangFor(null);
            members.reload();
          }}
        />
      )}
    </div>
  );
}
