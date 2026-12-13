import { createContext, useCallback, useContext, useState } from "react";
import OrderWindow from "../components/OrderWindow";

const OrderWindowContext = createContext(null);

export function OrderWindowProvider({ children }) {
  const [order, setOrder] = useState(null); // { symbol, mode }

  const openOrderWindow = useCallback((symbol, mode = "BUY") => setOrder({ symbol, mode }), []);
  const closeOrderWindow = useCallback(() => setOrder(null), []);

  return (
    <OrderWindowContext.Provider value={{ openOrderWindow, closeOrderWindow }}>
      {children}
      {order && (
        <OrderWindow
          key={order.symbol + order.mode}
          symbol={order.symbol}
          initialMode={order.mode}
          onClose={closeOrderWindow}
        />
      )}
    </OrderWindowContext.Provider>
  );
}

export const useOrderWindow = () => useContext(OrderWindowContext);