import { useEffect, useMemo, useState } from "react";

const API = "http://localhost:3000/bolts";

export default function App() {
  const [bolts, setBolts] = useState([]);
  const [name, setName] = useState("");
  const [boxes, setBoxes] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(true);

  const totalBoxes = useMemo(() => bolts.reduce((sum, item) => sum + item.boxes, 0), [bolts]);
  const money = totalBoxes * 84;

  async function loadSales() {
    try {
      const response = await fetch(API);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load sales.");
      setBolts(data.bolts);
      setMessage("");
    } catch (error) {
      setMessage("Cannot connect. Make sure MongoDB and the server are running.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadSales(); }, []);

  function showMessage(text, type = "success") {
    setMessage(text);
    setMessageType(type);
  }

  async function submitSale(action) {
    const cleanName = name.trim();
    if (!cleanName) return showMessage("Type a name.", "error");
    if (boxes.trim() === "" || !Number.isFinite(Number(boxes)) || Number(boxes) < 1) {
      return showMessage("Type a number.", "error");
    }

    try {
      const response = await fetch(
        action === "add" ? API : `${API}/${encodeURIComponent(cleanName)}`,
        {
          method: action === "add" ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: cleanName, boxes: Number(boxes) })
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Request failed.");
      showMessage(data.message);
      setName("");
      setBoxes("");
      await loadSales();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand-mark">BC</div>
        <div className="brand-copy">
          <strong>Bolt Counter</strong>
          <span>Daily sales book</span>
        </div>
        <span className="lab-tag">LAB 11</span>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">AIR UNIVERSITY · KHARIAN CAMPUS</p>
          <h1>Good morning<span>.</span></h1>
          <p className="subtitle">Keep the counter simple. Every box is recorded here.</p>
        </div>
        <div className="price-chip"><span>Price per box</span><strong>Rs. 84</strong></div>
      </section>

      <section className="money-card">
        <div>
          <p className="money-label">TOTAL MONEY</p>
          <h2>Rs. {money.toLocaleString("en-PK")}</h2>
          <p className="money-note">{totalBoxes} boxes sold · Roll no. 247274</p>
        </div>
        <div className="money-icon">Rs</div>
      </section>

      <section className="content-grid">
        <div className="panel sales-panel">
          <div className="panel-heading">
            <div><p className="eyebrow">COUNTER RECORD</p><h3>Today's sales</h3></div>
            <span className="count-pill">{bolts.length} customers</span>
          </div>
          {loading ? <p className="empty-state">Loading counter...</p> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Customer</th><th>Boxes</th><th>Amount</th></tr></thead>
                <tbody>
                  {bolts.map((sale) => (
                    <tr key={sale._id}>
                      <td><span className="avatar">{sale.name.charAt(0).toUpperCase()}</span><strong>{sale.name}</strong></td>
                      <td>{sale.boxes}</td>
                      <td className="amount">Rs. {(sale.boxes * 84).toLocaleString("en-PK")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {bolts.length === 0 && <p className="empty-state">No sales yet. Add the first customer.</p>}
            </div>
          )}
          <div className="table-foot"><span>Total boxes</span><strong>{totalBoxes}</strong></div>
        </div>

        <div className="panel form-panel">
          <p className="eyebrow">UPDATE THE BOOK</p>
          <h3>Add or change a sale</h3>
          <p className="form-help">Enter a customer name and the number of boxes.</p>
          <label htmlFor="customer">Customer name</label>
          <input id="customer" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ali" />
          <label htmlFor="boxes">Number of boxes</label>
          <input id="boxes" type="number" min="1" value={boxes} onChange={(e) => setBoxes(e.target.value)} placeholder="e.g. 3" />
          <div className="button-row">
            <button className="primary-btn" onClick={() => submitSale("add")}>＋ Add</button>
            <button className="secondary-btn" onClick={() => submitSale("change")}>Change</button>
          </div>
          {message && <p className={`notice ${messageType}`} role="status">{message}</p>}
          <p className="small-note">Change updates the customer's existing record.</p>
        </div>
      </section>

      <footer>Built for Full Stack Web Development · BSCS-F24-A · Fall 2026</footer>
    </main>
  );
}
