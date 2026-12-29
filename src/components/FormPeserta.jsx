import { useState } from 'react';

function FormPeserta({ onTambahPeserta, sedangKirim }) {
  const [nama, setNama] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const namaBersih = nama.trim();

    if (!namaBersih) {
      setError('Nama peserta tidak boleh kosong.');
      return;
    }

    setError('');
    const hasil = await onTambahPeserta(namaBersih);
    if (!hasil.ok) {
      setError(hasil.message || 'Gagal menambahkan peserta.');
      return;
    }

    setNama('');
  };

  return (
    <form className="card form-peserta" onSubmit={handleSubmit}>
      <label htmlFor="input-nama" className="form-label">
        Tambah Peserta Baru
      </label>
      <div className="form-row">
        <input
          id="input-nama"
          type="text"
          value={nama}
          disabled={sedangKirim}
          onChange={(e) => {
            setNama(e.target.value);
            if (error) setError('');
          }}
          placeholder="Contoh: Rina Marlina"
          className="input-nama"
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={sedangKirim}
        >
          {sedangKirim ? 'Menyimpan...' : '+ Tambah'}
        </button>
      </div>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default FormPeserta;
