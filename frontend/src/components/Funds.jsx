import { useState } from "react";
import api, { errorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { inr } from "../utils/format";

function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

const QUICK = [500, 1000, 5000, 10000];

export default function Funds() {
  const { user, refreshUser } = useAuth();
  const [amount, setAmount] = useState("1000");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const addFunds = async () => {
    const rupees = Number(amount);
    if (!Number.isInteger(rupees) || rupees < 1) {
      return setMsg({ type: "error", text: "Enter a whole amount of at least ₹1" });
    }
    setBusy(true);
    setMsg({ type: "", text: "" });

    try {
      if (!(await loadRazorpay())) throw new Error("Could not load Razorpay checkout");

      const { data: order } = await api.post("/payment/create-order", { amount: rupees });

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "ScripVector",
        description: "Add funds to wallet",
        prefill: { name: user?.name, email: user?.email },
        theme: { color: "#4184f3" },
        
        handler: async (resp) => {
          try {
            await api.post("/payment/verify", resp);
            await refreshUser();
            setMsg({ 
                type: "success", 
                text: `₹${inr(rupees)} added to your wallet` 
            });
          } catch (e) {
            setMsg({ 
                type: "error", 
                text: errorMessage(e) 
            });
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", (r) =>
        setMsg({ 
          type: "error", 
          text: r.error?.description || "Payment failed" 
        })
      );
      rzp.open();
    } catch (e) {
      setMsg({ type: "error", text: errorMessage(e) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="row">
        <div className="col" style={{ flexBasis: "60%" }}>
          <span><p>Equity</p></span>
          <div className="table">
            <div className="data">
              <p>Available cash</p>
              <p className="imp colored">₹{inr(user?.walletBalance)}</p>
            </div>
            <hr />
            <p className="fund-title">Add funds</p>

            <div className="fund-input">
              <span>₹</span>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="chips">
              {QUICK.map((v) => (
                <button key={v} className="chip" onClick={() => setAmount(String(v))}>
                  +{v.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            {msg.text && <p className={msg.type === "error" ? "ow-error" : "ow-success"}>{msg.text}</p>}

            <button className="btn btn-green" onClick={addFunds} disabled={busy}>
              {busy ? "Please wait..." : "Add funds"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}