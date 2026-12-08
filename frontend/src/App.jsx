import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/footer/Footer";
import LandingPage from "./features/landing/LandingPage";
import LoginPage from "./features/auth/LoginPage";
import RegisterPage from "./features/auth/RegisterPage";
import ClassifyPage from "./features/classify/ClassifyPage";
import MarketplacePage from "./features/marketplace/MarketplacePage";
import { ROUTES } from "./constants/routes";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path={ROUTES.home} element={<LandingPage />} />
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.register} element={<RegisterPage />} />
          <Route path={ROUTES.classify} element={<ClassifyPage />} />
          <Route path={ROUTES.marketplace} element={<MarketplacePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;