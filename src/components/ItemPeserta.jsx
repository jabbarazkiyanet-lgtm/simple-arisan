function ItemPeserta({ peserta, onToggleBayar, onHapusPeserta }) {
  return (
    <li className="item-peserta">
      <div className="item-info">
        <span className="item-nama">{peserta.nama}</span>
        <div className="badge-group">
          <span
            className={`badge ${
              peserta.sudahBayar ? 'badge-lunas' : 'badge-belum'
            }`}
          >
            {peserta.sudahBayar ? 'Lunas' : 'Belum Bayar'}
          </span>
          {peserta.sudahMenang && (
            <span className="badge badge-menang">Sudah Menang</span>
          )}
        </div>
      </div>

      <div className="item-actions">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => onToggleBayar(peserta.id)}
        >
          {peserta.sudahBayar ? 'Batalkan Lunas' : 'Tandai Lunas'}
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onHapusPeserta(peserta.id)}
        >
          Hapus
        </button>
      </div>
    </li>
  );
}

export default ItemPeserta;
