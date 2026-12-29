import { useEffect, useState } from 'react';
import HeaderArisan from './components/HeaderArisan';
import FormPeserta from './components/FormPeserta';
import DaftarPeserta from './components/DaftarPeserta';
import StatusState from './components/StatusState';
import './App.css';

const API_URL =
  import.meta.env.VITE_API_URL || 'https://jsonplaceholder.typicode.com/users';
const IURAN_PER_ORANG = 50000;

function normalisasiPeserta(item, index) {
  const idAman = item?.id != null ? String(item.id) : `p-${index + 1}`;
  return {
    id: idAman,
    nama: item?.nama || item?.name || `Peserta ${index + 1}`,
    sudahBayar:
      typeof item?.sudahBayar === 'boolean'
        ? item.sudahBayar
        : index % 2 === 0,
    sudahMenang: Boolean(item?.sudahMenang),
  };
}

function App() {
  const [peserta, setPeserta] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorApi, setErrorApi] = useState('');
  const [sedangKirim, setSedangKirim] = useState(false);
  const [pemenang, setPemenang] = useState(null);
  const [pesan, setPesan] = useState('');
  const [notifikasi, setNotifikasi] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function muatAwal() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}: gagal memuat data peserta dari API.`
          );
        }
        const data = await response.json();
        const hasil = Array.isArray(data) ? data.map(normalisasiPeserta) : [];
        setPeserta(hasil);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setErrorApi(err.message || 'Gagal terhubung ke server API.');
        setStatus('error');
      }
    }

    muatAwal();
    return () => controller.abort();
  }, []);

  const handleMuatUlang = async () => {
    setStatus('loading');
    setErrorApi('');
    setPesan('');
    setNotifikasi('');
    setPemenang(null);

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(
          `HTTP ${response.status}: gagal memuat ulang data dari API.`
        );
      }
      const data = await response.json();
      const hasil = Array.isArray(data) ? data.map(normalisasiPeserta) : [];
      setPeserta(hasil);
      setStatus('success');
    } catch (err) {
      setErrorApi(err.message || 'Gagal terhubung ke server API.');
      setStatus('error');
    }
  };

  const jumlahLunas = peserta.filter((p) => p.sudahBayar).length;
  const totalTerkumpul = jumlahLunas * IURAN_PER_ORANG;

  const handleTambahPeserta = async (namaBaru) => {
    const sudahAda = peserta.some(
      (p) => p.nama.toLowerCase() === namaBaru.toLowerCase()
    );
    if (sudahAda) {
      return { ok: false, message: 'Nama peserta sudah terdaftar.' };
    }

    setSedangKirim(true);
    setPesan('');
    setNotifikasi('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama: namaBaru,
          name: namaBaru,
          sudahBayar: false,
          sudahMenang: false,
        }),
      });

      if (!response.ok) {
        throw new Error(
          `HTTP ${response.status}: gagal menyimpan peserta baru ke API.`
        );
      }

      const data = await response.json();
      const rawId = data?.id != null ? String(data.id) : `p-${Date.now()}`;
      const idUnik = peserta.some((p) => p.id === rawId)
        ? `${rawId}-${Date.now()}`
        : rawId;

      const pesertaBaru = {
        id: idUnik,
        nama: data?.nama || data?.name || namaBaru,
        sudahBayar: Boolean(data?.sudahBayar),
        sudahMenang: Boolean(data?.sudahMenang),
      };

      setPeserta((prev) => [...prev, pesertaBaru]);
      setStatus('success');
      setNotifikasi(`Berhasil menambahkan "${pesertaBaru.nama}" lewat POST API.`);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.message || 'Gagal mengirim data peserta ke API.',
      };
    } finally {
      setSedangKirim(false);
    }
  };

  const handleToggleBayar = (id) => {
    setPeserta((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, sudahBayar: !p.sudahBayar } : p
      )
    );
    setPesan('');
    setNotifikasi('');
  };

  const handleHapusPeserta = (id) => {
    setPeserta((prev) => prev.filter((p) => p.id !== id));
    if (pemenang && pemenang.id === id) {
      setPemenang(null);
    }
    setPesan('');
    setNotifikasi('');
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
    setNotifikasi(`Pemenang terpilih: ${terpilih.nama}`);
  };

  const handleResetPutaran = () => {
    setPeserta((prev) =>
      prev.map((p) => ({ ...p, sudahBayar: false, sudahMenang: false }))
    );
    setPemenang(null);
    setPesan('');
    setNotifikasi('Putaran arisan berhasil direset.');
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

      {status === 'loading' && (
        <StatusState
          tipe="loading"
          pesan="Sedang mengambil daftar peserta arisan dari API..."
        />
      )}

      {status === 'error' && (
        <StatusState
          tipe="error"
          pesan={errorApi}
          onRetry={handleMuatUlang}
        />
      )}

      {status === 'success' && (
        <>
          <FormPeserta
            onTambahPeserta={handleTambahPeserta}
            sedangKirim={sedangKirim}
          />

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
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleMuatUlang}
              >
                Muat Ulang dari API
              </button>
            </div>
            {notifikasi && (
              <p className="success-text" role="status">
                {notifikasi}
              </p>
            )}
            {pesan && (
              <p className="error-text" role="alert">
                {pesan}
              </p>
            )}
          </section>

          {peserta.length === 0 ? (
            <StatusState
              tipe="empty"
              pesan="Belum ada peserta arisan. Tambahkan peserta lewat form di atas atau muat ulang data dari API."
              onRetry={handleMuatUlang}
            />
          ) : (
            <DaftarPeserta
              daftarPeserta={peserta}
              onToggleBayar={handleToggleBayar}
              onHapusPeserta={handleHapusPeserta}
            />
          )}
        </>
      )}
    </main>
  );
}

export default App;
