import CartOverview from "../features/cart/CartOverview";
import Header from "./Header";

function AppLayout() {
  return (
    <div>
      <Header />
      <main>Content</main>
      <CartOverview />
    </div>
  );
}

export default AppLayout;
