import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import { inr } from "../utils/format";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const { data } = await api.get("/orders");
        if (alive) setOrders(data);
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    window.addEventListener("sv:trade", load);
    return () => {
      alive = false;
      window.removeEventListener("sv:trade", load);
    };
  }, []);

  if (loading) return <div className="list-empty">Loading orders...</div>;

  if (orders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any orders yet</p>
          <Link to="/" className="btn">Get started</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Orders ({orders.length})</h3>
      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Instrument</th>
              <th>Type</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{new Date(o.createdAt).toLocaleString("en-IN")}</td>
                <td>{o.symbol}</td>
                <td><span className={o.mode === "BUY" ? "buy-tag" : "sell-tag"}>{o.mode}</span></td>
                <td>{o.qty}</td>
                <td>{inr(o.price)}</td>
                <td>{inr(o.price * o.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}