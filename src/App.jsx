import AppRoutes from "./routes/AppRoutes";
import IPhoneWrapper from "./components/IPhoneWrapper";
import { CartProvider } from "./context/CartContext";

const App = () => {
  return (
    <CartProvider>
      <IPhoneWrapper>
        <AppRoutes />
      </IPhoneWrapper>
    </CartProvider>
  );
};

export default App;
