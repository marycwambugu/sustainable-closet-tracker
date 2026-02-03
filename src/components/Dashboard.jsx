export default function Dashboard({ items }) {
  const totalItems = items.length;

  const closetValue = items.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
  const totalWears = items.reduce((sum, i) => sum + (Number(i.worn) || 0), 0);

  // ✅ sustainability-friendly metrics
  const avgWearsPerItem = totalItems > 0 ? totalWears / totalItems : 0;
  const avgCostPerWear = totalWears > 0 ? closetValue / totalWears : 0;

  const goalCPW = 5;

  // Highest cost-per-wear (worn > 0)
  let highestItem = null;
  let highestCPW = -Infinity;

  // Most worn item
  let mostWornItem = null;
  let maxWorn = -Infinity;

  // Rewear suggestion: item worn the least (to encourage rotation)
  let rewearItem = null;
  let minWorn = Infinity;

  for (const i of items) {
    const price = Number(i.price) || 0;
    const worn = Number(i.worn) || 0;

    if (worn > 0) {
      const cpw = price / worn;
      if (cpw > highestCPW) {
        highestCPW = cpw;
        highestItem = i;
      }
    }

    if (worn > maxWorn) {
      maxWorn = worn;
      mostWornItem = i;
    }

    if (worn < minWorn) {
      minWorn = worn;
      rewearItem = i;
    }
  }

  // Wears needed to reach goal on highest CPW item
  let wearsNeeded = 0;
  if (highestItem) {
    const price = Number(highestItem.price) || 0;
    const worn = Number(highestItem.worn) || 0;
    wearsNeeded = Math.max(0, Math.ceil(price / goalCPW - worn));
  }

  return (
    <div className="panel dashboard">
      <h2>Dashboard</h2>

      {/* ✅ bring back the “boxed stats” layout */}
      <div className="dashGrid">
        <div className="dashStat">
          <div className="dashLabel">Items</div>
          <div className="dashValue">{totalItems}</div>
        </div>

        <div className="dashStat">
          <div className="dashLabel">Closet value</div>
          <div className="dashValue">US${closetValue.toFixed(2)}</div>
        </div>

        <div className="dashStat">
          <div className="dashLabel">Total wears</div>
          <div className="dashValue">{totalWears}</div>
        </div>

        <div className="dashStat">
          <div className="dashLabel">Avg wears/item</div>
          <div className="dashValue">{avgWearsPerItem.toFixed(1)}</div>
        </div>

        <div className="dashStat">
          <div className="dashLabel">Avg cost/wear</div>
          <div className="dashValue">US${avgCostPerWear.toFixed(2)}</div>
        </div>

        <div className="dashStat">
          <div className="dashLabel">Goal CPW</div>
          <div className="dashValue">US${goalCPW.toFixed(2)}</div>
        </div>
      </div>

      {totalItems === 0 ? (
        <p className="dashText">Add items to start tracking your wardrobe impact.</p>
      ) : (
        <>
          {/* ✅ sustainability: explicitly center “times worn” */}
          {mostWornItem && (
            <p className="dashText">
              Oh wow — ✧<b>{mostWornItem.name}</b>✧ is your most worn item at{" "}
              (<b>{Number(mostWornItem.worn) || 0}</b> times). Clock it sustainable queen! ₍ᐢ. .ᐢ₎ ₊˚⊹♡
            </p>
          )}

          {highestItem ? (
            <p className="dashText">
              Your highest cost-per-wear item is <b>{highestItem.name.toLowerCase()}</b>{" "}
              (US${highestCPW.toFixed(2)} per wear).{" "}
              {wearsNeeded > 0 && (
                <>
                  Aim for <b>{wearsNeeded}</b> more wears to reach <b>US${goalCPW.toFixed(2)}</b> per wear.
                </>
              )}
            </p>
          ) : (
            <p className="dashText">
              Wear an item at least once to unlock cost-per-wear insights.
            </p>
          )}

          {rewearItem && (
            <p className="dashText">
              Rewear suggestion: <b>{rewearItem.name.toLowerCase()}</b> (worn{" "}
              <b>{Number(rewearItem.worn) || 0}</b> times).
            </p>
          )}
        </>
      )}
    </div>
  );
}
