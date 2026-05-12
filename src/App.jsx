import "./index.css";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Catalogue from "./pages/Showroom.jsx";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App flex flex-col min-h-screen w-full bg-[--background-color] text-[--text-color]">
      <Navbar />
      <Hero />
      <Catalogue />
      <Footer />
    </div>
  );
}

export default App;
