import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./pages/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000
    });
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <Products />
      <WhyChooseUs />
      <Contact />
    </div>
  );
}

export default App;