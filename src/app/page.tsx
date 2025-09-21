"use client";
import Image from "next/image";

export default function Portfolio() {
  return (
    <div className="font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-gray-900 text-white shadow-lg sticky top-0">
        <h1 className="text-2xl font-bold text-yellow-400">MyPortfolio</h1>
        <div className="space-x-6">
          <a href="#home" className="hover:text-yellow-400">Home</a>
          <a href="#about" className="hover:text-yellow-400">About</a>
          <a href="#projects" className="hover:text-yellow-400">Projects</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-r from-yellow-100 to-gray-100 px-6"
      >
        <Image
          src="/abc.jpg"
          alt="Profile"
          width={200}
          height={200}
          className="rounded-full shadow-2xl mb-6 border-4 border-yellow-400"
        />
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          Hi, I'm <span className="text-yellow-600">Areeba</span>
        </h1>
        <p className="text-xl text-gray-700 mb-6">
          A passionate <span className="font-semibold">Web Developer</span> 🚀
        </p>
        <a
          href="#projects"
          className="bg-yellow-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-600 transition"
        >
          View My Work
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center bg-white px-6 py-12">
        <h2 className="text-4xl font-bold mb-6 text-yellow-600">About Me</h2>
        <p className="max-w-3xl text-gray-700 text-lg leading-relaxed text-center">
          I'm a dedicated developer skilled in <b>Next.js, Tailwind CSS, and modern web technologies</b>.  
          I love building clean, responsive, and user-friendly websites. My goal is to provide creative digital solutions
          that help businesses and individuals shine online ✨.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-12">
        <h2 className="text-4xl font-bold mb-10 text-yellow-600">My Projects</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl">
          <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition">
            <Image src="/vc.jpg" alt="Project 1" width={400} height={250} className="rounded-lg mb-4" />
            <h3 className="text-2xl font-semibold">E-Commerce Website</h3>
            <p className="text-gray-600">A fully responsive store built with Next.js and Tailwind CSS.</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition">
            <Image src="/ac.jpg" alt="Project 2" width={400} height={250} className="rounded-lg mb-4" />
            <h3 className="text-2xl font-semibold">Business Website</h3>
            <p className="text-gray-600">A corporate site for showcasing services and company profile.</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition">
            <Image src="/img.jpg" alt="Project 3" width={400} height={250} className="rounded-lg mb-4" />
            <h3 className="text-2xl font-semibold">Event Website</h3>
            <p className="text-gray-600">A stylish wedding & event invitation website with RSVP form.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen bg-gradient-to-r from-yellow-100 to-gray-100 flex flex-col items-center justify-center px-6 py-12">
        <h2 className="text-4xl font-bold mb-6 text-yellow-700">Contact Me</h2>
        <form className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>© 2025 MyPortfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}
