export default function ItemCard({ item, onDelete, onWear }) {

  const costPerWear =
    item.worn > 0
      ? (item.price / item.worn).toFixed(2)
      : item.price.toFixed(2);

  return (
    <div className="card">

      <h3>{item.name}</h3>
      <p>{item.category}</p>

      <div className="stats">
        <div>
          <small>Price</small>
          <p>US${item.price.toFixed(2)}</p>
        </div>

        <div>
          <small>Worn</small>
          <p>{item.worn}</p>
        </div>

        <div>
          <small>Cost / wear</small>
          <p>US${costPerWear}</p>
        </div>
      </div>

      <button onClick={() => onWear(item.id)}>
        +1 wear
      </button>

      <button
        onClick={() => onDelete(item.id)}
        style={{ background: "#ff6b81" }}
      >
        Delete
      </button>

    </div>
  );
}
