const images = [
  "/images/image1.png",
  "/images/image2.png",
  "/images/image3.png",
  "/images/image4.png",
];

const Gallery = () => (
  <section id="gallery" className="py-20 bg-gray-50">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8">
        Gallery
      </h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <div key={i} className="overflow-hidden rounded-lg shadow">
            <img
              src={src}
              alt={`gallery-${i}`}
              className="w-full h-64 object-cover transform hover:scale-105 transition"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
