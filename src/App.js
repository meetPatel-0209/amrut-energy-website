import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./pages/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";

function App() {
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