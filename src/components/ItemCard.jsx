import { costPerWear, money } from "../utils/math";

export default function ItemCard({ item, onDelete, onWear }) {
  const cpw = costPerWear(item.price, item.timesWorn);

  return (
    <div className="card">
      <div className="cardTop">
        <div>
          <h3>{item.name}</h3>
          <p className="muted">{item.category}</p>
        </div>
        <button className="danger" onClick={onDelete}>Delete</button>
      </div>

      <div className="stats">
        <div>
          <span className="muted">Price</span>
          <strong>{money(item.price)}</strong>
        </div>
        <div>
          <span className="muted">Worn</span>
          <strong>{item.timesWorn}</strong>
        </div>
        <div>
          <span className="muted">Cost / wear</span>
          <strong>{money(cpw)}</strong>
        </div>
      </div>

      <div className="actions">
        <button onClick={onWear}>+1 wear</button>
      </div>
    </div>
  );
}
