import { useState } from "react";
import { PageHeader, Card, Badge, Button, EmptyState } from "../components/common/Common";
import { useFetch } from "../hooks/useFetch";
import { staffApi } from "../api/staffApi";
import { formatRupiah } from "../utils/format";
import StaffFormModal from "../components/common/StaffFormModal";

export default function StaffPage() {
  const staff = useFetch(staffApi.getAll);
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="Pengguna"
        title="Staf"
        description="Kelola data Admin dan Kasir, termasuk shift kerja dan informasi gaji."
        action={<Button onClick={() => setShowForm(true)}>+ Tambah Staf</Button>}
      />

      <Card padded={false}>
        {(staff.data ?? []).length === 0 ? (
          <EmptyState title="Belum ada staf" description="Tambahkan Admin atau Kasir menggunakan tombol di atas." />
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Kontak</th>
                <th>Posisi</th>
                <th>Shift</th>
                <th>Gaji</th>
              </tr>
            </thead>
            <tbody>
              {staff.data!.map((s) => (
                <tr key={s.id}>
                  <td className="data-table__name">{s.nama}</td>
                  <td>
                    <div>{s.email}</div>
                    <div className="data-table__sub">{s.noTelp}</div>
                  </td>
                  <td>
                    <Badge tone={s.posisi === "ADMIN" ? "accent" : "neutral"}>{s.posisi}</Badge>
                  </td>
                  <td>{s.shiftKerja}</td>
                  <td>{formatRupiah(s.gaji)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {showForm && (
        <StaffFormModal
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            staff.reload();
          }}
        />
      )}
    </div>
  );
}
