import React from "react";

export default function Section2() {
  return (
    <section className="py-20 px-4 bg-white text-gray-800 text-center">
      <h2 className="text-4xl font-bold mb-6">Why Choose Us</h2>
      <p className="max-w-2xl mx-auto mb-10">
        We combine creativity, technology, and strategy to deliver solutions
        that truly make a difference. Our clients trust us to bring their
        visions to life.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-6">
        <div className="p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-2">Expert Team</h3>
          <p>Highly skilled professionals with years of experience.</p>
        </div>
        <div className="p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-2">Quality Work</h3>
          <p>We deliver projects on time with top-notch quality.</p>
        </div>
        <div className="p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-2">Customer Support</h3>
          <p>Reliable support to help you every step of the way.</p>
        </div>
      </div>
    </section>
  );
}
