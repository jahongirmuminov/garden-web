import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import ProductList from "../components/ProductList";
import Features from "../components/Features";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Blog from "../components/Blog";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <ProductList />
      <Features />
      <Gallery />
      <Testimonials />
      <Newsletter />
      <Blog />
      <Footer />
    </main>
  );
}
