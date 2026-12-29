import { useState } from 'react';
import HeaderArisan from './components/HeaderArisan';
import FormPeserta from './components/FormPeserta';
import DaftarPeserta from './components/DaftarPeserta';
import './App.css';

const IURAN_PER_ORANG = 50000;

const DATA_AWAL = [
  { id: 'p-1', nama: 'Budi Santoso', sudahBayar: true, sudahMenang: false },
  { id: 'p-2', nama: 'Siti Aminah', sudahBayar: true, sudahMenang: false },
  { id: 'p-3', nama: 'Andi Wijaya', sudahBayar: false, sudahMenang: false },
  { id: 'p-4', nama: 'Dewi Lestari', sudahBayar: true, sudahMenang: false },
];

function App() {
  const [peserta, setPeserta] = useState(DATA_AWAL);
  const [pemenang, setPemenang] = useState(null);
  const [pesan, setPesan] = useState('');

  const jumlahLunas = peserta.filter((p) => p.sudahBayar).length;
  const totalTerkumpul = jumlahLunas * IURAN_PER_ORANG;

  const handleTambahPeserta = (namaBaru) => {
    const sudahAda = peserta.some(
      (p) => p.nama.toLowerCase() === namaBaru.toLowerCase()
    );
    if (sudahAda) return false;

    const pesertaBaru = {
      id: crypto.randomUUID(),
      nama: namaBaru,
      sudahBayar: false,
      sudahMenang: false,
    };

    setPeserta((prev) => [...prev, pesertaBaru]);
    setPesan('');
    return true;
  };

  const handleToggleBayar = (id) => {
    setPeserta((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, sudahBayar: !p.sudahBayar } : p
      )
    );
    setPesan('');
  };

  const handleHapusPeserta = (id) => {
    setPeserta((prev) => prev.filter((p) => p.id !== id));
    if (pemenang && pemenang.id === id) {
      setPemenang(null);
    }
    setPesan('');
  };

  const handleKocokArisan = () => {
    const kandidat = peserta.filter((p) => p.sudahBayar && !p.sudahMenang);

    if (kandidat.length === 0) {
      setPesan(
        'Tidak ada peserta yang memenuhi syarat (harus sudah bayar dan belum pernah menang pada putaran ini).'
      );
      return;
    }

    const indeksAcak = Math.floor(Math.random() * kandidat.length);
    const terpilih = kandidat[indeksAcak];

    setPeserta((prev) =>
      prev.map((p) => (p.id === terpilih.id ? { ...p, sudahMenang: true } : p))
    );
    setPemenang(terpilih);
    setPesan('');
  };

  const handleResetPutaran = () => {
    setPeserta((prev) =>
      prev.map((p) => ({ ...p, sudahBayar: false, sudahMenang: false }))
    );
    setPemenang(null);
    setPesan('');
  };

  return (
    <main className="app-container">
      <HeaderArisan
        judul="Simple Arisan"
        iuran={IURAN_PER_ORANG}
        totalPeserta={peserta.length}
        jumlahLunas={jumlahLunas}
        totalTerkumpul={totalTerkumpul}
        pemenang={pemenang}
      />

      <FormPeserta onTambahPeserta={handleTambahPeserta} />

      <section className="card aksi-section">
        <div className="aksi-buttons">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleKocokArisan}
          >
            Kocok Pemenang
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetPutaran}
          >
            Reset Putaran Baru
          </button>
        </div>
        {pesan && <p className="error-text">{pesan}</p>}
      </section>

      <DaftarPeserta
        daftarPeserta={peserta}
        onToggleBayar={handleToggleBayar}
        onHapusPeserta={handleHapusPeserta}
      />
    </main>
  );
}

export default App;
