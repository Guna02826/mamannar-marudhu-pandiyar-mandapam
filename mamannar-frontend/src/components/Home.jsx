import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Gallery from "./Gallery";
import BookingForm from "./BookingForm";
import Testimonials from "./Testimonials";
import Contact from "./Contact";

const Home = () => (
  <div className="font-sans text-gray-800">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <BookingForm />
      <Testimonials />
      <Contact />
    </main>
  </div>
);

export default Home;
