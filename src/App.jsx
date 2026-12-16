import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Model from "./components/Model";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="bg-black text-white min-h-dvh">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Model />
        <Features />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
};

export default App;
