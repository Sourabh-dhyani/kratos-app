import AppRoutes from "./routes/AppRoutes";
import IPhoneWrapper from "./components/IPhoneWrapper";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <CartProvider>
      <IPhoneWrapper>
        <AppRoutes />
        <Toaster
          position="top-center"
          containerStyle={{ top: 104, zIndex: 9999 }}
          toastOptions={{
            duration: 2600,
            style: {
              background: "#0F1035",
              color: "#FFFFFF",
              border: "1px solid rgba(255, 89, 0, 0.3)",
              borderRadius: "16px",
              padding: "12px 16px",
              fontSize: "13px",
              fontWeight: 600,
              boxShadow: "0 12px 32px rgba(15, 16, 53, 0.22)",
            },
            success: {
              iconTheme: {
                primary: "#FF5900",
                secondary: "#FFFFFF",
              },
            },
            error: {
              iconTheme: {
                primary: "#FF5900",
                secondary: "#FFFFFF",
              },
            },
          }}
        />
      </IPhoneWrapper>
    </CartProvider>
  );
};

export default App;
