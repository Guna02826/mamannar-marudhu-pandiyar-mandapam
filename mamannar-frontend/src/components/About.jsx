export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-6">
          About Us
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Established in 2018 and located in the vibrant Madipakkam-Kannan
              Nagar area of Chennai, Mamannar Marudhu Pandiyar Maaligai has
              swiftly earned a reputation as a go-to venue for weddings,
              receptions and special gatherings.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With capacity to seat approximately 350 guests and accommodate up
              to 700 in a floating setup, it’s designed to host everything from
              intimate ceremonies to large-scale celebrations.
            </p>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li>
                <strong>Location:</strong> No 9, 3rd Main Road, Kannan Nagar,
                Madipakkam, Chennai 600091 — easily accessible by major bus
                routes.
              </li>
              <li>
                <strong>Amenities:</strong> Includes AC & non-AC halls, power
                backup, ample parking, and flexible setup for catering including
                outside caterers.
              </li>
              <li>
                <strong>Mission:</strong> To create memorable events with
                seamless service, generous hospitality and a venue that honours
                Tamil tradition and celebration.
              </li>
            </ul>
          </div>
          <img
            src="/images/venue.jpg"
            alt="Mamannar Marudhu Pandiyar Maaligai – Venue Hall"
            className="rounded-lg shadow-lg w-full object-cover h-64"
          />
        </div>
      </div>
    </section>
  );
}
