import { useState } from 'react';

function FormPeserta({ onTambahPeserta }) {
  const [nama, setNama] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const namaBersih = nama.trim();

    if (!namaBersih) {
      setError('Nama peserta tidak boleh kosong.');
      return;
    }

    const berhasil = onTambahPeserta(namaBersih);
    if (!berhasil) {
      setError('Nama peserta sudah terdaftar.');
      return;
    }

    setNama('');
    setError('');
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
          onChange={(e) => {
            setNama(e.target.value);
            if (error) setError('');
          }}
          placeholder="Contoh: Rina Marlina"
          className="input-nama"
        />
        <button type="submit" className="btn btn-primary">
          + Tambah
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
    </form>
  );
}

export default FormPeserta;
