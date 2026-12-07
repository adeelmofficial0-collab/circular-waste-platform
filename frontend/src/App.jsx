import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/footer/Footer";
import LandingPage from "./features/landing/LandingPage";
import { ROUTES } from "./constants/routes";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path={ROUTES.home} element={<LandingPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;