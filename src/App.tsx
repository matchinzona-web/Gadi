import Categories from "@/components/Categories";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Highlights from "@/components/Highlights";
import Hero from "@/components/Hero";
import Locations from "@/components/Locations";
import Social from "@/components/Social";
import WhyUs from "@/components/WhyUs";

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <a
        href="#cosa-troviamo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-ink focus:shadow-card"
      >
        Vai al contenuto
      </a>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Categories />
        <WhyUs />
        <Locations />
        <Social />
      </main>
      <Footer />
    </div>
  );
}

export default App;
