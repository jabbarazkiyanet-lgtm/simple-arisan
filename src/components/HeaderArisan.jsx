function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
}

function HeaderArisan({
  judul,
  iuran,
  totalPeserta,
  jumlahLunas,
  totalTerkumpul,
  pemenang,
}) {
  return (
    <header className="header-arisan">
      <h1>{judul}</h1>
      <p className="header-subtitle">
        Iuran per peserta: {formatRupiah(iuran)}
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Peserta</span>
          <span className="stat-value">{totalPeserta} orang</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Sudah Bayar</span>
          <span className="stat-value">
            {jumlahLunas} / {totalPeserta}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Kas Terkumpul</span>
          <span className="stat-value">{formatRupiah(totalTerkumpul)}</span>
        </div>
      </div>

      {pemenang && (
        <div className="pemenang-banner">
          Pemenang putaran ini: {pemenang.nama}
        </div>
      )}
    </header>
  );
}

export default HeaderArisan;
