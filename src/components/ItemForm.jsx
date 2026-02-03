import { useState } from "react";

function uid() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now() + Math.random());
}

export default function ItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Tops");
  const [price, setPrice] = useState("");
  const [timesWorn, setTimesWorn] = useState(0);

  function submit(e) {
    e.preventDefault();

    const p = Number(price);
    const w = Number(timesWorn);

    if (!name.trim() || !Number.isFinite(p)) return;

    onAdd({
      id: uid(),
      name: name.trim(),
      category,
      price: p,
      timesWorn: w || 0,
      createdAt: new Date().toISOString()
    });

    setName("");
    setPrice("");
    setTimesWorn(0);
    setCategory("Tops");
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>Add item</h2>

      <input
        placeholder="Item name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option>Tops</option>
        <option>Bottoms</option>
        <option>Outerwear</option>
        <option>Shoes</option>
        <option>Accessories</option>
      </select>

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <input
        type="number"
        placeholder="Times worn"
        value={timesWorn}
        onChange={e => setTimesWorn(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}
