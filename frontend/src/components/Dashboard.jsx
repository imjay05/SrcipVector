import { Routes, Route, Navigate } from "react-router-dom";
import WatchList from "./WatchList";
import Summary from "./Summary";
import Orders from "./Orders";
import Holdings from "./Holdings";
import Funds from "./Funds";
import Compare from "./Compare";
import { OrderWindowProvider } from "../context/OrderWindowContext";
import useMediaQuery from "../hooks/useMediaQuery";

export default function Dashboard() {
  const compact = useMediaQuery("(max-width: 1000px)");

  return (
    <OrderWindowProvider>
      <div className="dashboard-container">
        {!compact && <WatchList />}
        <div className="content">
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route
              path="/watchlist"
              element={compact ? <WatchList /> : <Navigate to="/app" replace />}
            />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Routes>
        </div>
      </div>
    </OrderWindowProvider>
  );
}