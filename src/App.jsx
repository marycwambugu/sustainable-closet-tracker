// src/App.jsx
import { useEffect, useMemo, useState } from "react";

import ItemForm from "./components/ItemForm.jsx";
import ItemList from "./components/ItemList.jsx";
import Dashboard from "./components/Dashboard.jsx";

import { CATEGORIES } from "./utils/categories.js";
import { loadItems, saveItems } from "./utils/storage.js";

const GOAL_CPW = 5;

// ✅ use these if you don't want local files
const HERO_IMG_1 =
  "https://i.pinimg.com/736x/0f/d8/c7/0fd8c712c2e1af9f190712292d420bf2.jpg";
const HERO_IMG_2 = "https://i.pinimg.com/1200x/97/e0/9d/97e09d8062669da583c8a160551457f7.jpg";
const HERO_IMG_3 = "https://i.pinimg.com/736x/07/24/f1/0724f1499464fcd33c830290b71a1b25.jpg";

export default function App() {
  // ---- state (persisted) ----
  const [items, setItems] = useState(() => loadItems());

  // keep localStorage in sync
  useEffect(() => {
    saveItems(items);
  }, [items]);

  // ---- helpers ----
  const safeItems = useMemo(
    () =>
      items.map((i) => ({
        ...i,
        price: Number(i.price) || 0,
        worn: Number(i.worn) || 0,
      })),
    [items]
  );

  function handleAddItem(newItem) {
    setItems((prev) => [newItem, ...prev]);
  }

  function handleDelete(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function handleWear(id) {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, worn: Number(i.worn || 0) + 1 } : i))
    );
  }

  // ---- derived insights ----
  const totalItems = safeItems.length;

  const closetValue = safeItems.reduce((sum, i) => sum + i.price, 0);
  const totalWears = safeItems.reduce((sum, i) => sum + i.worn, 0);

  const avgWearsPerItem = totalItems === 0 ? 0 : totalWears / totalItems;

  const avgCostPerWear =
    totalWears === 0 ? 0 : closetValue / Math.max(totalWears, 1);

  // highest CPW (worn > 0)
  const highestCPWItem = useMemo(() => {
    const candidates = safeItems
      .filter((i) => i.worn > 0)
      .map((i) => ({
        ...i,
        cpw: i.price / i.worn,
      }));
    if (candidates.length === 0) return null;
    return candidates.reduce((max, cur) => (cur.cpw > max.cpw ? cur : max));
  }, [safeItems]);

  // most worn
  const mostWornItem = useMemo(() => {
    if (safeItems.length === 0) return null;
    return safeItems.reduce((max, cur) => (cur.worn > max.worn ? cur : max));
  }, [safeItems]);

  const rewearSuggestion = useMemo(() => {
    // Suggest: item with highest CPW where worn>0, else most expensive item
    if (highestCPWItem) return highestCPWItem;
    if (safeItems.length === 0) return null;
    return safeItems.reduce((max, cur) => (cur.price > max.price ? cur : max));
  }, [highestCPWItem, safeItems]);

  const wearsNeeded =
    highestCPWItem && highestCPWItem.worn > 0
      ? Math.max(
          0,
          Math.ceil(highestCPWItem.price / GOAL_CPW) - highestCPWItem.worn
        )
      : 0;

  return (
    <div className="app container">
      {/* ---------- Header ---------- */}
      <header className="header">
        <h1 className="title">Sustainable Closet Tracker</h1>
        <p className="subtitle">
          Track wears, see cost-per-wear, and rewear what you own.
        </p>
      </header>

      {/* ---------- Hero (fashiony, like your inspo) ---------- */}
      <section className="hero">
        <div className="heroCard heroLeft">
          <div className="heroKicker">SUSTAINABILITY</div>
          <h2 className="heroTitle">Wear it more. Waste less.</h2>
          <p className="heroText">
            Track cost-per-wear, learn what’s worth rewearing, and build a smarter
            closet with the pieces you already own.
          </p>

          <div className="heroPills">
            <span className="pill">Cost-per-wear</span>
            <span className="pill">Rewear tips</span>
            <span className="pill">Closet value</span>
          </div>
        </div>

        <div className="heroCard">
          <div className="heroImages">
            <img
              className="heroImg heroImgTall"
              src={HERO_IMG_1}
              alt="Closet aesthetic"
              loading="lazy"
            />
            <img
              className="heroImg"
              src={HERO_IMG_2}
              alt="Fashion detail"
              loading="lazy"
            />
            <img
              className="heroImg"
              src={HERO_IMG_3}
              alt="Outfit styling"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="panel how">
        <h2>How it works 🩰˚˖𓍢 🦢✧˚.🎀</h2>
        <ol>
          <li>
            <b>Add your clothes:</b> Enter item name, category, price, and how many
            times you’ve worn it.
          </li>
          <li>
            <b>Track wears:</b> Click <b>+1 wear</b> every time you wear it.
          </li>
          <li>
            <b>View insights:</b> Dashboard summarizes closet value and cost-per-wear.
          </li>
          <li>
            <b>Rewear smarter:</b> Lower cost-per-wear = more value &amp; less waste 🩷
          </li>
        </ol>
        <div className="tinyNote">💡 Tip: Aim for under US${GOAL_CPW} cost-per-wear for max value.</div>
      </section>

      {/* ---------- Form ---------- */}
      <section className="panel formPanel">
        <ItemForm onAdd={handleAddItem} categories={CATEGORIES} />
      </section>

      {/* ---------- Main layout: list left, dashboard right ---------- */}
      <div className="grid">
        <section className="panel">
          {totalItems === 0 ? (
            <p className="muted">No items yet. Add your first piece above.</p>
          ) : (
            <ItemList items={safeItems} onWear={handleWear} onDelete={handleDelete} />
          )}
        </section>

        <aside className="panel dashboardPanel">
          <Dashboard
            items={safeItems}
            totalItems={totalItems}
            closetValue={closetValue}
            totalWears={totalWears}
            avgWearsPerItem={avgWearsPerItem}
            avgCostPerWear={avgCostPerWear}
            goalCPW={GOAL_CPW}
            mostWornItem={mostWornItem}
            highestCPWItem={highestCPWItem}
            wearsNeeded={wearsNeeded}
            rewearSuggestion={rewearSuggestion}
          />
        </aside>
      </div>
    </div>
  );
}
