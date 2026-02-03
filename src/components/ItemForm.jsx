import { useMemo, useState } from "react";
import { CATEGORIES } from "../utils/categories";

export default function ItemForm({ onAdd }) {
  const categories = useMemo(() => CATEGORIES, []);

  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0] ?? "Tops");
  const [price, setPrice] = useState("");
  const [worn, setWorn] = useState("1");

  function onSubmit(e) {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanPrice = Number(price);
    const cleanWorn = Number(worn);

    if (!cleanName) return;
    if (!Number.isFinite(cleanPrice) || cleanPrice < 0) return;
    if (!Number.isFinite(cleanWorn) || cleanWorn < 1) return;

    onAdd({
      name: cleanName,
      category,
      price: cleanPrice,
      worn: cleanWorn,
    });

    setName("");
    setPrice("");
    setWorn("1");
    setCategory(categories[0] ?? "Tops");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>Add item</h2>

      <div className="addRow">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Item name"
          aria-label="Item name"
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          inputMode="decimal"
          aria-label="Price"
        />

        <input
          value={worn}
          onChange={(e) => setWorn(e.target.value)}
          placeholder="Worn"
          inputMode="numeric"
          aria-label="Times worn"
          title="How many times have you worn it already?"
        />

        <button type="submit">Add</button>
      </div>
    </form>
  );
}
