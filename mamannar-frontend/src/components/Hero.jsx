const Hero = () => {
  return (
       <section
      id="hero"
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-md">
          Maamannar Marudhu Pandiyar Mandapam
        </h1>

        <p className="text-white/90 mt-4 max-w-2xl mx-auto text-lg sm:text-xl">
          Where traditions meet elegance — perfect for weddings, corporate
          events & celebrations.
        </p>
      </div>
    </section>
  );
};

export default Hero;
