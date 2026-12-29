import ItemPeserta from './ItemPeserta';

function DaftarPeserta({ daftarPeserta, onToggleBayar, onHapusPeserta }) {
  return (
    <section className="card daftar-section">
      <h2 className="section-title">Daftar Peserta</h2>

      {daftarPeserta.length === 0 ? (
        <p className="empty-state">Belum ada peserta arisan.</p>
      ) : (
        <ul className="daftar-peserta">
          {daftarPeserta.map((item) => (
            <ItemPeserta
              key={item.id}
              peserta={item}
              onToggleBayar={onToggleBayar}
              onHapusPeserta={onHapusPeserta}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default DaftarPeserta;
