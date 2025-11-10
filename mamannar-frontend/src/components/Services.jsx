const services = [
  {
    title: "Weddings",
    desc: "Indoor & outdoor wedding spaces, decoration support, curated packages.",
  },
  {
    title: "Corporate",
    desc: "Conference-ready halls, AV & seating arrangements, catering.",
  },
  {
    title: "Parties",
    desc: "Birthday, anniversary & private functions. Flexible timings.",
  },
  {
    title: "Amenities",
    desc: "Parking, on-site catering, backup power, changing rooms.",
  },
];

const Services = () => (
  <section id="services" className="py-20">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-10">
        Our Services & Spaces
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-lg shadow hover:shadow-2xl transition"
          >
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
