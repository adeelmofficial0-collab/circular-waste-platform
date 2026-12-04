import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/footer/Footer";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-50">
      <Navbar />
      <main className="flex-1"></main>
      <Footer />
    </div>
  );
}

export default App;