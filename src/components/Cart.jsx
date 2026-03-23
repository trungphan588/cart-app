import { useCart } from "../context/CartContext";

export default function Cart() {
  const { state, dispatch } = useCart();

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div style={box}>
      <h2>Cart</h2>

      {state.cart.length === 0 && <p>Cart is empty</p>}

      {state.cart.map(item => (
        <div
          key={item.id}
          style={{ ...row, flexDirection: "column", alignItems: "flex-start" }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>
              {item.name} - ${item.price} x {item.qty}
            </span>

            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", id: item.id })
              }
            >
              Remove
            </button>
          </div>

          <div style={{ marginTop: 6 }}>
            <button
              onClick={() =>
                dispatch({ type: "DECREASE_QTY", id: item.id })
              }
            >
              -
            </button>

            <button
              onClick={() =>
                dispatch({ type: "INCREASE_QTY", id: item.id })
              }
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h3>Total: ${total}</h3>
    </div>
  );
}

const box = {
  border: "1px solid #ccc",
  padding: 16,
  borderRadius: 8,
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
};