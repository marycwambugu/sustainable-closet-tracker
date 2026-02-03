import { costPerWear, money } from "../utils/math";

function safe(n) {
  return Number.isFinite(n) ? n : 0;
}

export default function Dashboard({ items }) {
  const totalItems = items.length;

  const totalValue = items.reduce((s, i) => s + safe(i.price), 0);
  const totalWears = items.reduce((s, i) => s + safe(i.timesWorn), 0);

  const avgCPW =
    totalItems === 0
      ? 0
      : items.reduce((s, i) => s + costPerWear(i.price, i.timesWorn), 0) /
        totalItems;

  // Sustainability metric: money saved by rewearing
  const moneySaved = items.reduce((sum, i) => {
    const price = safe(i.price);
    const worn = safe(i.timesWorn);
    return sum + Math.max(0, (worn - 1) * price);
  }, 0);

  const highestCPWItem =
    totalItems === 0
      ? null
      : [...items].sort(
          (a, b) =>
            costPerWear(b.price, b.timesWorn) -
            costPerWear(a.price, a.timesWorn)
        )[0];

  const leastWornItem =
    totalItems === 0
      ? null
      : [...items].sort((a, b) => safe(a.timesWorn) - safe(b.timesWorn))[0];

  function wearsToGoal(item, goal) {
    const price = safe(item.price);
    const worn = Math.max(safe(item.timesWorn), 0);
    const target = Math.ceil(price / goal);
    return Math.max(0, target - worn);
  }

  const GOAL = 5;

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="stats">
        <div>
          <span className="muted">Items</span>
          <strong>{totalItems}</strong>
        </div>

        <div>
          <span className="muted">Closet value</span>
          <strong>{money(totalValue)}</strong>
        </div>

        <div>
          <span className="muted">Total wears</span>
          <strong>{totalWears}</strong>
        </div>

        <div>
          <span className="muted">Avg cost/wear</span>
          <strong>{money(avgCPW)}</strong>
        </div>

        <div>
          <span className="muted">Money saved</span>
          <strong>{money(moneySaved)}</strong>
        </div>

        <div>
          <span className="muted">Goal CPW</span>
          <strong>{money(GOAL)}</strong>
        </div>
      </div>

      {totalItems === 0 ? (
        <p className="muted" style={{ marginTop: 12 }}>
          Add items to start tracking your wardrobe impact.
        </p>
      ) : (
        <>
          {highestCPWItem && (
            <p className="insight">
              Your highest cost-per-wear item is{" "}
              <strong>{highestCPWItem.name}</strong>.  
              Wearing it more increases its value and reduces waste.  
              Aim for{" "}
              <strong>
                {wearsToGoal(highestCPWItem, GOAL)}
              </strong>{" "}
              more wears to reach {money(GOAL)} per wear.
            </p>
          )}

          {leastWornItem && (
            <p className="insight">
              Rewear suggestion:{" "}
              <strong>{leastWornItem.name}</strong>  
              (only worn {leastWornItem.timesWorn} times).
            </p>
          )}
        </>
      )}
    </div>
  );
}
