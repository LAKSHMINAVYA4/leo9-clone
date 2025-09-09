import React from "react";

export default function Section1() {
  return (
    <section className="py-20 px-4 bg-gray-100 text-gray-800 text-center">
      <h2 className="text-4xl font-bold mb-6">Our Services</h2>
      <p className="max-w-2xl mx-auto mb-10">
        We provide creative and innovative solutions to help your business
        grow. Our team specializes in web design, development, and digital
        marketing.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-6">
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-2">Web Design</h3>
          <p>Beautiful, responsive websites tailored to your brand.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-2">Development</h3>
          <p>High-quality, scalable web and mobile applications.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-2">Digital Marketing</h3>
          <p>Effective strategies to grow your online presence.</p>
        </div>
      </div>
    </section>
  );
}
