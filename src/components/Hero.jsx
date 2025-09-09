import React from "react";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center px-4">
      <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
        Welcome to Leo9 Studio
      </h1>
      <p className="text-xl md:text-2xl mb-6 animate-fade-in delay-200">
        We craft stunning digital experiences.
      </p>
      <button className="bg-white text-purple-500 px-6 py-3 rounded-full hover:bg-gray-100 transition duration-300 animate-fade-in delay-400">
        Get Started
      </button>
    </section>
  );
}
