import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <CartProvider>
      <div style={layout}>
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
  );
}

const layout = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 20,
  padding: 20,
  fontFamily: "Arial",
};
