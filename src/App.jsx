import { useEffect, useMemo, useState } from "react";
import "./styles.css";
import { loadItems, saveItems } from "./utils/storage";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [items, setItems] = useState(() => loadItems());
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("cpw_desc");

  useEffect(() => {
    saveItems(items);
  }, [items]);

  const categories = useMemo(() => {
    const set = new Set(items.map(i => i.category));
    return ["all", ...Array.from(set).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    let out = items;

    if (category !== "all") out = out.filter(i => i.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      out = out.filter(i => i.name.toLowerCase().includes(q));
    }

    // sorting handled in ItemList for simplicity, or do it here later
    return out;
  }, [items, query, category]);

  function addItem(newItem) {
    setItems(prev => [newItem, ...prev]);
  }

  function deleteItem(id) {
    setItems(prev => prev.filter(i => i.id !== id));
  }

  function incrementWear(id) {
    setItems(prev =>
      prev.map(i => (i.id === id ? { ...i, timesWorn: i.timesWorn + 1 } : i))
    );
  }

  function updateItem(updated) {
    setItems(prev => prev.map(i => (i.id === updated.id ? updated : i)));
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Sustainable Closet Tracker</h1>
        <p>Track wears, see cost-per-wear, and rewear what you own.</p>
      </header>

      <section className="panel">
        <ItemForm onAdd={addItem} />
      </section>

      <section className="panel controls">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search items…"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="cpw_desc">Highest cost-per-wear</option>
          <option value="cpw_asc">Lowest cost-per-wear</option>
          <option value="worn_desc">Most worn</option>
          <option value="worn_asc">Least worn</option>
          <option value="newest">Newest</option>
        </select>
      </section>

      <section className="grid">
        <div className="panel">
          <ItemList
            items={filtered}
            sort={sort}
            onDelete={deleteItem}
            onWear={incrementWear}
            onUpdate={updateItem}
          />
        </div>
        <div className="panel">
          <Dashboard items={items} />
        </div>
      </section>
    </div>
  );
}
