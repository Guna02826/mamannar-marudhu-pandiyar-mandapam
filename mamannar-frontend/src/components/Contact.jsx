import React from "react";

const Contact = () => (
  <section id="contact" className="py-20">
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
      <div>
        <h3 className="text-2xl font-semibold mb-4">Contact</h3>
        <p className="text-gray-700">Mamannar Marudhu Pandiyar Maaligai</p>
        <p className="text-gray-700">Porur, Chennai, Tamil Nadu, India</p>
        <p className="mt-4">
          Phone:{" "}
          <a href="tel:+91987654321" className="text-primary">
            +91-987654321
          </a>
        </p>
        <p>
          Email:{" "}
          <a href="mailto:info@mamannarvenue.com" className="text-primary">
            info@mamannarvenue.com
          </a>
        </p>
        <div className="mt-4 space-x-3">
          <a
            className="text-blue-600"
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
          <a
            className="text-pink-500"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-4">Find us</h3>
        <div className="rounded-lg overflow-hidden shadow">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d444.23654654283285!2d80.1873773301522!3d12.970635587344622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525dc18de6e447%3A0xeb20193b3231ad63!2sMaamannar%20Marudhu%20Pandiyar%20Mandapam!5e1!3m2!1sen!2sin!4v1762593003104!5m2!1sen!2sin"
            width="100%"
            height="300"
            className="border-0 rounded-lg"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
