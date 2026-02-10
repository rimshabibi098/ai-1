"use client";
import { useState } from "react";

export default function AIProject() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="scroll-smooth">
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full bg-slate-900/95 backdrop-blur-sm text-white z-50 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold">AI.LAB</div>
          
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-blue-400 transition">
                {link.name}
              </a>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col space-y-4 pt-4 pb-2 text-center">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block py-2">
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* --- HOME SECTION --- */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h1 className="text-6xl font-black text-slate-900 leading-tight">
              Next-Gen <span className="text-blue-600">Intelligence</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Developing autonomous systems and predictive models to solve real-world problems. 
              Clean code. Powerful AI.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="#contact" className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700">Get Started</a>
              <a href="#about" className="border border-slate-300 px-8 py-3 rounded-full hover:bg-slate-50">Learn More</a>
            </div>
          </div>
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" alt="AI Tech" className="rounded-3xl shadow-2xl" />
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800" alt="Robotics" className="rounded-2xl" />
          <div>
            <h2 className="text-4xl font-bold mb-6">Pioneering AI Research</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Our lab focuses on the intersection of human creativity and machine logic. 
              We believe that AI shouldn't replace humans, but empower them to reach new heights.
            </p>
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="py-24 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Core Competencies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {['Python', 'Next.js', 'TensorFlow', 'TypeScript', 'PyTorch', 'Tailwind', 'OpenAI API', 'Data Visualization'].map((skill) => (
            <div key={skill} className="p-8 border rounded-2xl hover:border-blue-500 hover:text-blue-600 transition cursor-default font-semibold">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">What We Offer</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "LLM Fine-tuning", icon: "🤖" },
              { title: "Computer Vision", icon: "👁️" },
              { title: "Strategy & Audit", icon: "📊" }
            ].map((s) => (
              <div key={s.title} className="bg-slate-800 p-10 rounded-3xl hover:bg-slate-700 transition">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-slate-400">Scaling intelligence through specialized neural architectures.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Let's Build Together</h2>
        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" className="p-4 bg-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="Last Name" className="p-4 bg-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <input type="email" placeholder="Email Address" className="w-full p-4 bg-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
          <textarea placeholder="Tell us about your project" className="w-full p-4 bg-slate-100 rounded-xl h-40 outline-none focus:ring-2 focus:ring-blue-500"></textarea>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-10 text-center border-t text-slate-500">
        © 2026 AI.LAB Project. Built with Next.js & Tailwind.
      </footer>
    </div>
  );
}