function StatusState({ tipe, pesan, onRetry }) {
  if (tipe === 'loading') {
    return (
      <section className="card status-state status-loading" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <h2 className="status-title">Memuat data...</h2>
        <p className="status-pesan">
          {pesan || 'Sedang mengambil daftar peserta arisan dari API.'}
        </p>
      </section>
    );
  }

  if (tipe === 'error') {
    return (
      <section className="card status-state status-error" role="alert">
        <h2 className="status-title">Gagal memuat data</h2>
        <p className="status-pesan">
          {pesan || 'Terjadi kesalahan saat menghubungi server API.'}
        </p>
        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            Coba Lagi
          </button>
        )}
      </section>
    );
  }

  return (
    <section className="card status-state status-empty">
      <h2 className="status-title">Belum ada peserta</h2>
      <p className="status-pesan">
        {pesan ||
          'Daftar peserta arisan masih kosong. Tambahkan peserta baru lewat form di atas atau muat ulang dari API.'}
      </p>
      {onRetry && (
        <button type="button" className="btn btn-outline" onClick={onRetry}>
          Muat Ulang dari API
        </button>
      )}
    </section>
  );
}

export default StatusState;
