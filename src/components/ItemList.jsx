import ItemCard from "./ItemCard";
import { costPerWear } from "../utils/math";

function sortItems(items, sort) {
  const copy = [...items];
  const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);

  if (sort === "newest") return copy.sort(byNewest);
  if (sort === "worn_desc") return copy.sort((a, b) => b.timesWorn - a.timesWorn);
  if (sort === "worn_asc") return copy.sort((a, b) => a.timesWorn - b.timesWorn);
  if (sort === "cpw_desc") {
    return copy.sort(
      (a, b) => costPerWear(b.price, b.timesWorn) - costPerWear(a.price, a.timesWorn)
    );
  }
  if (sort === "cpw_asc") {
    return copy.sort(
      (a, b) => costPerWear(a.price, a.timesWorn) - costPerWear(b.price, b.timesWorn)
    );
  }
  return copy.sort(byNewest);
}

export default function ItemList({ items, sort, onDelete, onWear }) {
  const sorted = sortItems(items, sort);

  if (sorted.length === 0) {
    return <p className="muted">No items yet. Add your first piece above.</p>;
  }

  return (
    <div className="list">
      {sorted.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onDelete={() => onDelete(item.id)}
          onWear={() => onWear(item.id)}
        />
      ))}
    </div>
  );
}
