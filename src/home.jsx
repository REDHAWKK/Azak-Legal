import { useEffect, useState } from 'react';

export default function LawFirmWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const team = [
    { name: "Victoria Mercer", role: "Managing Partner", area: "Corporate Law", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" },
    { name: "James Whitfield", role: "Senior Partner", area: "Criminal Defense", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" },
    { name: "Sarah Chen", role: "Partner", area: "Litigation", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80" },
    { name: "David Okafor", role: "Partner", area: "Real Estate", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80" },
    { name: "Emily Rodriguez", role: "Associate", area: "Family Law", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80" },
    { name: "Michael Chang", role: "Associate", area: "Intellectual Property", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" },
  ];

  const practices = [
    { title: "Corporate Law", desc: "Strategic counsel for mergers, acquisitions, and corporate governance." },
    { title: "Criminal Defense", desc: "Vigorous defense protecting your rights and freedom." },
    { title: "Real Estate", desc: "Navigating complex transactions with precision and care." },
    { title: "Litigation", desc: "Resolute representation in high-stakes disputes." },
    { title: "Family Law", desc: "Compassionate guidance through sensitive matters." },
    { title: "Intellectual Property", desc: "Safeguarding innovation and creative assets." },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-black/90 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl md:text-2xl font-serif tracking-[0.2em] uppercase font-bold">
            Mercer & Associates
          </div>

          <div className="hidden md:flex gap-8 text-xs tracking-[0.2em] uppercase">
            {["About", "Practice", "Team", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="relative group py-2">
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <button className="md:hidden flex flex-col gap-1.5" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className={`w-6 h-px bg-white transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}></div>
            <div className={`w-6 h-px bg-white transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`}></div>
            <div className={`w-6 h-px bg-white transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 text-xl tracking-[0.2em] uppercase transition-all duration-500 md:hidden ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        {["About", "Practice", "Team", "Contact"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="hover:text-gray-400 transition-colors">
            {item}
          </a>
        ))}
      </div>

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center bg-fixed"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif tracking-widest uppercase mb-8 leading-tight">
            Mercer &<br className="md:hidden" /> Associates
          </h1>
          <div className="w-24 h-px bg-white mx-auto mb-8"></div>
          <p className="text-sm md:text-lg tracking-[0.4em] uppercase text-gray-300 mb-12">
            Advocacy Beyond Expectation
          </p>
          <a href="#about" className="inline-block border border-white px-10 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-500">
            Discover Our Firm
          </a>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-32 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif tracking-wide mb-8 leading-tight">
              A Legacy of<br />Excellence
            </h2>
            <div className="w-16 h-px bg-white"></div>
          </div>
          <div className="text-gray-400 leading-loose text-lg">
            <p className="mb-8">
              For over three decades, Mercer & Associates has stood at the forefront of legal excellence.
              We combine time-honored tradition with innovative strategy to deliver results that matter.
            </p>
            <p className="mb-8">
              Our approach is simple: every client deserves unwavering dedication, meticulous preparation,
              and the full force of our collective expertise.
            </p>
            <p className="text-white">We don't just practice law—we craft solutions.</p>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice" className="relative py-32 bg-gradient-to-b from-gray-950 via-black to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-serif tracking-wide mb-4">Practice Areas</h2>
            <div className="w-16 h-px bg-white"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-white/10">
            {practices.map((p, i) => (
              <div key={i} className="group p-10 md:p-12 bg-black hover:bg-white/5 transition-all duration-500 cursor-default">
                <h3 className="text-xl font-serif tracking-wide mb-4 group-hover:translate-x-2 transition-transform duration-300">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team — Horizontal Scroll */}
      <section id="team" className="relative py-32 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex justify-between items-end">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif tracking-wide mb-4">Our Team</h2>
            <div className="w-16 h-px bg-white mb-4"></div>
            <p className="text-gray-500 text-sm tracking-widest uppercase">Drag or scroll to explore</p>
          </div>
          <div className="hidden md:flex gap-2">
            <span className="w-12 h-px bg-white/30"></span>
            <span className="w-12 h-px bg-white"></span>
            <span className="w-12 h-px bg-white/30"></span>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-12 px-6 snap-x snap-mandatory hide-scrollbar">
          {team.map((m, i) => (
            <div key={i} className="flex-shrink-0 w-72 md:w-96 snap-center relative aspect-[3/4] overflow-hidden group cursor-pointer">
              <img
                src={m.img}
                alt={m.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl md:text-3xl font-serif tracking-wide mb-2">{m.name}</h3>
                <p className="text-white/60 text-xs uppercase tracking-[0.2em] mb-3">{m.role}</p>
                <div className="w-0 group-hover:w-12 h-px bg-white transition-all duration-500 mb-3"></div>
                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                  {m.area}
                </p>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-12 md:w-24"></div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-40 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-gray-950"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-serif tracking-wide mb-8 leading-tight">
            Begin Your<br />Consultation
          </h2>
          <div className="w-16 h-px bg-white mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg mb-16 leading-relaxed max-w-2xl mx-auto">
            When the stakes are high, experience matters. Reach out to discover how we can protect your interests and secure your future.
          </p>
          <a href="mailto:contact@mercerlaw.com" className="inline-block bg-white text-black px-12 py-5 text-xs tracking-[0.2em] uppercase hover:bg-gray-200 transition-all duration-300">
            Contact Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-serif tracking-[0.2em] uppercase font-bold">Mercer & Associates</div>
          <div className="text-gray-600 text-xs tracking-[0.2em] uppercase">© 2026 Mercer & Associates. All Rights Reserved.</div>
          <div className="flex gap-8 text-xs tracking-[0.2em] uppercase text-gray-500">
            <a href="#" className="hover:text-white transition-colors duration-300">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}