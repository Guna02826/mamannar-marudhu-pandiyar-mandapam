import React from "react";

const reviews = [
  {
    name: "SITTAMBALAM BALAKRISHNAN",
    text: "Road connectivity Good optimum space available for having small functions with approximately 700 people car parking security available familiar location neat and clean dining hall big size lift etc., very nice experience with interaction with the manager all good",
  },
  {
    name: "Karthikeyan D.S",
    text: "Went to this place for one my colleague's  brother reception. Hall can accommodate 200 to 300 people and was neat and tidy. But ac maintenance was worst. Dining hall was also equally good in terms of cleanliness.  Bike parking was their not sure about car as I couldn't find a spot ended up parking in streets.",
  },
  {
    name: "GAYATHRI DEVI",
    text: "2nd floor Room all super. Marriage hall and dinning very need and clean very good and car parking 10.",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-20 bg-gray-50">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8">
        Testimonials
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-700">"{r.text}"</p>
            <p className="mt-4 font-semibold">{r.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
