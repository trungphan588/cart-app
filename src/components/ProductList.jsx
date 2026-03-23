import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Tablet", price: 300 },
];

export default function ProductList() {
  const { dispatch } = useCart();

  return (
    <div style={box}>
      <h2>Product List</h2>

      {products.map(p => (
        <div key={p.id} style={row}>
          <span>
            {p.name} - ${p.price}
          </span>

          <button
            onClick={() => dispatch({ type: "ADD_TO_CART", product: p })}
          >
            Add to Cart
          </button>
        </div>
      ))}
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