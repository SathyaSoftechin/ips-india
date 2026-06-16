import React, { useEffect, useState, useRef } from "react";
import {
  Briefcase,
  Building2,
  Handshake,
  Target,
  Building,
  Sparkles,
  TrendingUp,
  Landmark,
  Lightbulb,
  Users,
  UserRound,
  CalendarDays,
  MapPin,
  MessageCircle,
  Mail,
  ParkingCircle,
  Hotel,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import ipsLogo from "@/assets/ips-logo.png";
import srRealtyLogo from "@/assets/sr-realty.png";
import srMediaLogo from "@/assets/sr-media.png";

// Configurable WhatsApp number (no '+' or spaces; country code + number)
const WHATSAPP_NUMBER = "971508193499";
const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const openWA = (text) => window.open(waLink(text), "_blank", "noopener");

const NAV = [
  ["Home", "home"],
  ["About", "about"],
  ["Why Exhibit", "exhibit"],
  ["Why Visit", "visit"],
  ["Highlights", "highlights"],
  ["Sponsors", "sponsors"],
  ["Venue", "venue"],
  ["Gallery", "gallery"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <Hero />
      <About />
      <WhyExhibit />
      <WhyVisit />
      <Highlights />
      <Stats />
      <Categories />
      <Sponsors />
      <Registration />
      <Venue />
      <Gallery />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------- NAVBAR ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[color:var(--navy-deep)]/95 backdrop-blur-md shadow-elegant" : "bg-transparent"
      }`}
    >
      <div className="container-px mx-auto flex h-18 items-center justify-between py-4">
        <button onClick={() => go("home")} className="flex items-center gap-3 text-white">
          <img src={ipsLogo} alt="IPS India 2026" className="h-14 w-auto drop-shadow-md" />
        </button>
        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map(([label, id]) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="text-sm font-medium text-white/85 hover:text-gold transition-colors"
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="hidden lg:block">
          <button
            onClick={() => go("register")}
            className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy-deep hover:bg-gold-soft transition-all shadow-gold"
          >
            Register Now
          </button>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white p-2"
          aria-label="Menu"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-[color:var(--navy-deep)] border-t border-white/10">
          <div className="container-px py-4 flex flex-col gap-1">
            {NAV.map(([label, id]) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="text-left py-2.5 text-white/90 hover:text-gold border-b border-white/5"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => go("register")}
              className="mt-3 rounded-full bg-gold px-6 py-3 font-semibold text-navy-deep"
            >
              Register Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="IPS India 2026 exhibition"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--navy-deep)]/95 via-[color:var(--navy-deep)]/80 to-[color:var(--navy-deep)]/40" />
      <div className="relative container-px mx-auto py-32 lg:py-40 text-white max-w-5xl">
        <div className="inline-flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 rounded-2xl bg-white/60 px-3 py-2 sm:py-2 text-navy-deep shadow-2xl animate-fade-up select-none">
          <div className="flex items-center gap-2.5 font-bold text-sm sm:text-base tracking-wide text-navy-deep">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy/5 text-navy">
              <CalendarDays className="h-4.5 w-4.5" />
            </span>
            1 & 2 August 2026
          </div>
          <div className="hidden sm:block h-6 w-[1px] bg-navy-deep/10" />
          <div className="flex items-center gap-2.5 font-semibold text-sm sm:text-base text-navy-deep/90">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500">
              <MapPin className="h-4.5 w-4.5" />
            </span>
            ND Gardens, Bhimavaram
          </div>
        </div>
        <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] animate-fade-up">
          IPS <span className="text-gradient-gold">India 2026</span>
        </h1>
        <p className="mt-4 text-xl lg:text-2xl font-light text-white/90 animate-fade-up">
          India's Premier Property &amp; Investment Expo
        </p>
        <p className="mt-5 max-w-2xl text-base lg:text-lg text-white/75 leading-relaxed animate-fade-up">
          Connect developers, investors, brokers, financial institutions, and property buyers under one
          roof. Two days of opportunity, networking, and India's most ambitious real estate showcase.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 animate-fade-up">
          <button
            onClick={() => openWA("Visitor Registration\nName:\nPhone:\nEmail:\nCity:")}
            className="rounded-full bg-gold px-7 py-3.5 font-semibold text-navy-deep hover:bg-gold-soft transition-all shadow-gold hover-lift"
          >
            Register as Visitor
          </button>
          <button
            onClick={() =>
              openWA("Exhibitor Enquiry\nCompany:\nContact Person:\nPhone:\nEmail:\nRequirement:")
            }
            className="rounded-full border-2 border-white/80 px-7 py-3.5 font-semibold text-white hover:bg-white hover:text-navy-deep transition-all"
          >
            Book Exhibition Space
          </button>
        </div>
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
          {[
            ["5000+", "Visitors"],
            ["100+", "Exhibitors"],
            ["50+", "Developers"],
            ["20+", "Industry Experts"],
          ].map(([n, l]) => (
            <div key={l} className="border-l-2 border-gold pl-4">
              <div className="text-3xl lg:text-4xl font-black text-gold">{n}</div>
              <div className="text-xs sm:text-sm text-white/70 uppercase tracking-wider mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION TITLE ---------- */
function SectionTitle({ eyebrow, title, desc, light }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-14">
      <div className="text-xs font-semibold tracking-[0.3em] uppercase text-gold">{eyebrow}</div>
      <h2 className={`mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold ${light ? "text-white" : "text-navy-deep"}`}>
        {title}
      </h2>
      {desc && (
        <p className={`mt-4 text-base lg:text-lg ${light ? "text-white/75" : "text-muted-foreground"}`}>
          {desc}
        </p>
      )}
    </div>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  const items = [
    { t: "Investment Opportunities", d: "Curated investment options across residential, commercial and luxury sectors.", Icon: Briefcase },
    { t: "Property Showcase", d: "Hundreds of projects from India's most reputed developers under one roof.", Icon: Building2 },
    { t: "Networking Sessions", d: "Connect with investors, brokers, financiers and decision-makers.", Icon: Handshake },
    { t: "Expert Consultations", d: "1-on-1 advisory from leading industry & financial experts.", Icon: Target },
  ];
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container-px mx-auto">
        <SectionTitle
          eyebrow="About the Expo"
          title={<>About <span className="text-gold">IPS India</span></>}
          desc="IPS India is a premier platform connecting developers, investors, brokers, financial institutions and property buyers. The exhibition showcases residential, commercial, luxury and investment opportunities from across India."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((x) => (
            <div key={x.t} className="group rounded-2xl border border-border bg-card p-7 hover-lift">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-navy text-gold"><x.Icon size={26} /></div>
              <h3 className="mt-5 text-lg font-semibold text-navy-deep">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY EXHIBIT ---------- */
function WhyExhibit() {
  const items = [
    { t: "Generate Qualified Leads", d: "Meet thousands of serious property buyers and investors actively looking to transact." },
    { t: "Meet Property Buyers", d: "Direct face-to-face conversations with end-users, NRIs, and HNI investors." },
    { t: "Increase Brand Visibility", d: "Showcase your brand across press, digital, on-ground and partner channels." },
    { t: "Network with Investors", d: "Build a high-value network of institutional and private capital partners." },
  ];
  return (
    <section id="exhibit" className="py-24 lg:py-32 bg-navy-gradient text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_30%,var(--gold),transparent_50%)]" />
      <div className="relative container-px mx-auto">
        <SectionTitle
          light
          eyebrow="For Exhibitors"
          title={<>Why <span className="text-gold">Exhibit</span> at IPS India</>}
          desc="Position your brand in front of India's most serious property buyers and investors."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((x, i) => (
            <div
              key={x.t}
              className="group rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm hover:border-gold/50 transition-all hover-lift"
            >
              <div className="text-gold font-display text-5xl font-black opacity-80">0{i + 1}</div>
              <h3 className="mt-3 text-lg font-semibold">{x.t}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button
            onClick={() =>
              openWA("Exhibitor Enquiry\nCompany:\nContact Person:\nPhone:\nEmail:\nRequirement:")
            }
            className="rounded-full bg-gold px-8 py-3.5 font-semibold text-navy-deep hover:bg-gold-soft transition-all shadow-gold"
          >
            Book Your Stall
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY VISIT ---------- */
function WhyVisit() {
  const items = [
    { Icon: Building, t: "Meet Top Developers", d: "Engage with India's leading residential and commercial developers." },
    { Icon: Sparkles, t: "Explore New Projects", d: "Be the first to see project launches, pre-launches & exclusive offers." },
    { Icon: TrendingUp, t: "Investment Opportunities", d: "Curated investment-grade properties across major Indian cities." },
    { Icon: Landmark, t: "Financing Solutions", d: "Compare home loans, EMI plans and instant approvals on the spot." },
    { Icon: Lightbulb, t: "Industry Insights", d: "Live panels, expert keynotes and market outlook sessions." },
    { Icon: Users, t: "Networking Opportunities", d: "Connect with brokers, NRIs, HNIs and institutional investors." },
  ];
  return (
    <section id="visit" className="py-24 lg:py-32 bg-secondary">
      <div className="container-px mx-auto">
        <SectionTitle
          eyebrow="For Visitors"
          title={<>Why <span className="text-gold">Visit</span> IPS India</>}
          desc="Everything you need to make confident property and investment decisions — in two focused days."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((x) => (
            <div key={x.t} className="group rounded-2xl bg-card p-7 border border-border hover-lift">
              <div className="text-gold"><x.Icon size={30} /></div>
              <h3 className="mt-4 text-lg font-semibold text-navy-deep">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{x.d}</p>
              <div className="mt-4 h-px w-10 bg-gold group-hover:w-20 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- HIGHLIGHTS ---------- */
function Highlights() {
  const items = [
    { t: "Property Investment Summit", d: "High-value sessions with India's top investors and analysts." },
    { t: "Developer Showcase", d: "Premium pavilions featuring flagship and upcoming projects." },
    { t: "Investor Networking", d: "Curated meetups and private lounges for serious capital." },
    { t: "Expert Sessions", d: "Live keynotes on market trends, taxation and financing." },
    { t: "Project Launches", d: "Exclusive first-look unveilings reserved only for IPS India." },
    { t: "Awards & Recognition", d: "Honoring excellence across India's real estate ecosystem." },
  ];
  return (
    <section id="highlights" className="py-24 lg:py-32 bg-background">
      <div className="container-px mx-auto">
        <SectionTitle
          eyebrow="What's On"
          title={<>Event <span className="text-gold">Highlights</span></>}
          desc="A two-day calendar built for outcomes — deals, partnerships, learning and discovery."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((x, i) => (
            <div key={x.t} className="relative rounded-2xl overflow-hidden bg-navy-gradient text-white p-8 hover-lift">
              <div className="absolute top-0 right-0 text-[7rem] font-black text-white/5 leading-none -mt-4">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="relative text-xl font-semibold">{x.t}</h3>
              <p className="relative mt-3 text-sm text-white/75 leading-relaxed">{x.d}</p>
              <div className="relative mt-5 h-px w-12 bg-gold" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- STATS (count-up) ---------- */
function useCountUp(target, active, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      setVal(Math.floor(p * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return val;
}

function StatItem({ n, suffix, label }) {
  const [active, setActive] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), {
      threshold: 0.4,
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const v = useCountUp(n, active);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-gradient-gold">
        {v.toLocaleString("en-IN")}
        {suffix}
      </div>
      <div className="mt-2 text-sm text-white/70 uppercase tracking-widest">{label}</div>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-20 bg-[color:var(--navy-deep)] text-white border-y border-white/5">
      <div className="container-px mx-auto grid grid-cols-2 lg:grid-cols-5 gap-10">
        <StatItem n={5000} suffix="+" label="Visitors" />
        <StatItem n={100} suffix="+" label="Exhibitors" />
        <StatItem n={50} suffix="+" label="Developers" />
        <StatItem n={500} suffix="Cr+" label="Opportunities" />
        <StatItem n={20} suffix="+" label="Experts" />
      </div>
    </section>
  );
}

/* ---------- CATEGORIES ---------- */
function Categories() {
  const cats = [
    "Residential Developers",
    "Commercial Developers",
    "Luxury Villas",
    "Plot Developers",
    "Banks",
    "Home Loan Providers",
    "PropTech Companies",
    "Construction Companies",
  ];
  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="container-px mx-auto">
        <SectionTitle
          eyebrow="Exhibitor Categories"
          title={<>Who's <span className="text-gold">Exhibiting</span></>}
          desc="A 360° real estate ecosystem under one roof."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {cats.map((c) => (
            <div
              key={c}
              className="group rounded-xl border border-border bg-card p-6 text-center hover:border-gold transition-all hover-lift"
            >
              <div className="mx-auto h-10 w-10 rounded-full bg-gold/10 grid place-items-center text-gold group-hover:bg-gold group-hover:text-navy-deep transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="mt-3 text-sm font-semibold text-navy-deep">{c}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SPONSORS ---------- */
function Sponsors() {
  return (
    <section id="sponsors" className="py-24 lg:py-32 bg-background">
      <div className="container-px mx-auto">
        <SectionTitle
          eyebrow="Partners"
          title={<>Event <span className="text-gold">Partners</span></>}
          desc="Powered by industry-leading brands behind IPS India 2026."
        />
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="rounded-2xl border border-border bg-card p-8 hover-lift text-center">
            <div className="text-xs font-bold tracking-[0.3em] text-gold uppercase mb-6">Event Organizer</div>
            <div className="h-40 flex items-center justify-center">
              <img
                src={srRealtyLogo}
                alt="SR Realty — Event Organizer"
                className="max-h-32 max-w-full object-contain"
              />
            </div>
            <div className="mt-6 text-lg font-semibold text-navy-deep">SR Realty</div>
            <div className="text-sm text-muted-foreground">India &amp; UAE, Singapore, Malaysia</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 hover-lift text-center">
            <div className="text-xs font-bold tracking-[0.3em] text-gold uppercase mb-6">Branding Sponsor</div>
            <div className="h-40 flex items-center justify-center">
              <img
                src={srMediaLogo}
                alt="SR Media — Branding Sponsor"
                className="max-h-32 max-w-full object-contain"
              />
            </div>
            <div className="mt-6 text-lg font-semibold text-navy-deep">SR Media</div>
            <div className="text-sm text-muted-foreground">Next Generation Ideas</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- REGISTRATION ---------- */
function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:bg-white/10 outline-none transition-all"
      />
    </label>
  );
}

function Registration() {
  const [vis, setVis] = useState({ name: "", phone: "", email: "", city: "" });
  const [exh, setExh] = useState({ company: "", contact: "", phone: "", email: "", req: "" });

  const submitVis = (e) => {
    e.preventDefault();
    openWA(
      `Visitor Registration\nName: ${vis.name}\nPhone: ${vis.phone}\nEmail: ${vis.email}\nCity: ${vis.city}`
    );
  };
  const submitExh = (e) => {
    e.preventDefault();
    openWA(
      `Exhibitor Enquiry\nCompany: ${exh.company}\nContact Person: ${exh.contact}\nPhone: ${exh.phone}\nEmail: ${exh.email}\nRequirement: ${exh.req}`
    );
  };

  return (
    <section id="register" className="py-24 lg:py-32 bg-navy-gradient text-white">
      <div className="container-px mx-auto">
        <SectionTitle
          light
          eyebrow="Registration"
          title={<>Reserve Your <span className="text-gold">Spot</span></>}
          desc="Choose your registration type. All enquiries are routed instantly to our team on WhatsApp."
        />
        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={submitVis} className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold text-navy-deep">
                <UserRound size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">Visitor Registration</h3>
                <p className="text-sm text-white/60">Free entry — register in seconds</p>
              </div>
            </div>
            <div className="space-y-4">
              <Field
                label="Full Name"
                required
                value={vis.name}
                onChange={(e) => setVis({ ...vis, name: e.target.value })}
                placeholder="Your full name"
              />
              <Field
                label="Phone Number"
                required
                type="tel"
                value={vis.phone}
                onChange={(e) => setVis({ ...vis, phone: e.target.value })}
                placeholder="+91 ..."
              />
              <Field
                label="Email"
                required
                type="email"
                value={vis.email}
                onChange={(e) => setVis({ ...vis, email: e.target.value })}
                placeholder="you@example.com"
              />
              <Field
                label="City"
                required
                value={vis.city}
                onChange={(e) => setVis({ ...vis, city: e.target.value })}
                placeholder="Bhimavaram"
              />
              <button
                type="submit"
                className="w-full mt-2 rounded-full bg-gold py-3.5 font-semibold text-navy-deep hover:bg-gold-soft transition-all shadow-gold"
              >
                Register Now
              </button>
            </div>
          </form>
          <form onSubmit={submitExh} className="rounded-2xl border border-gold/40 bg-gold/5 p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold text-navy-deep">
                <Building2 size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">Exhibitor Registration</h3>
                <p className="text-sm text-white/60">Book your exhibition space</p>
              </div>
            </div>
            <div className="space-y-4">
              <Field
                label="Company Name"
                required
                value={exh.company}
                onChange={(e) => setExh({ ...exh, company: e.target.value })}
                placeholder="Your company"
              />
              <Field
                label="Contact Person"
                required
                value={exh.contact}
                onChange={(e) => setExh({ ...exh, contact: e.target.value })}
                placeholder="Full name"
              />
              <Field
                label="Phone"
                required
                type="tel"
                value={exh.phone}
                onChange={(e) => setExh({ ...exh, phone: e.target.value })}
                placeholder="+91 ..."
              />
              <Field
                label="Email"
                required
                type="email"
                value={exh.email}
                onChange={(e) => setExh({ ...exh, email: e.target.value })}
                placeholder="you@company.com"
              />
              <Field
                label="Stall Requirement"
                required
                value={exh.req}
                onChange={(e) => setExh({ ...exh, req: e.target.value })}
                placeholder="e.g. 6m × 3m premium booth"
              />
              <button
                type="submit"
                className="w-full mt-2 rounded-full bg-gold py-3.5 font-semibold text-navy-deep hover:bg-gold-soft transition-all shadow-gold"
              >
                Book Exhibition Space
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- VENUE ---------- */
function Venue() {
  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=ND+Gardens+Bhimavaram+Andhra+Pradesh";
  return (
    <section id="venue" className="py-24 lg:py-32 bg-background">
      <div className="container-px mx-auto">
        <SectionTitle
          eyebrow="Venue & Location"
          title={<>Where to <span className="text-gold">Find Us</span></>}
          desc="ND Gardens, Bhimavaram — easily accessible, ample parking, and a host of nearby hotels."
        />
        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-border shadow-elegant min-h-[400px]">
            <iframe
              title="ND Gardens, Bhimavaram"
              src="https://www.google.com/maps?q=ND+Gardens+Bhimavaram+Andhra+Pradesh&output=embed"
              className="w-full h-full min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Venue Address</div>
              <h3 className="mt-2 text-lg font-bold text-navy-deep">ND Gardens</h3>
              <p className="text-sm text-muted-foreground">Bhimavaram, Andhra Pradesh, India</p>
              <p className="mt-3 text-sm text-muted-foreground">1 & 2 August 2026 · 10:00 AM – 8:00 PM</p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy transition-colors"
              >
                Get Directions →
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-gold"><ParkingCircle size={28} /></div>
                <div className="mt-2 text-sm font-semibold text-navy-deep">Parking</div>
                <div className="text-xs text-muted-foreground">Ample on-site parking</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-gold"><Hotel size={28} /></div>
                <div className="mt-2 text-sm font-semibold text-navy-deep">Nearby Hotels</div>
                <div className="text-xs text-muted-foreground">5+ hotels within 3 km</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- GALLERY ---------- */
const galleryImgs = [
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=900&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=900&auto=format&fit=crop&q=70",
];

function Gallery() {
  const [open, setOpen] = useState(null);
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-secondary">
      <div className="container-px mx-auto">
        <SectionTitle
          eyebrow="Gallery"
          title={<>Inside <span className="text-gold">IPS India</span></>}
          desc="Glimpses of past expos, panels and high-impact networking moments."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {galleryImgs.map((src, i) => (
            <button
              key={i}
              onClick={() => setOpen(src)}
              className={`group relative overflow-hidden rounded-xl bg-card ${
                i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"
              }`}
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/40 transition-colors grid place-items-center">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <path d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16zM8 11h6M11 8v6" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>
      {open && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] bg-navy-deep/95 backdrop-blur-sm grid place-items-center p-4 animate-fade-up"
        >
          <img
            src={open}
            alt="Gallery preview"
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain shadow-elegant"
          />
          <button
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 text-white p-2"
            aria-label="Close"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const faqs = [
    {
      q: "How can I register?",
      a: "Use the Visitor Registration form on this page. On submit, your details open instantly in WhatsApp to confirm with our team.",
    },
    {
      q: "How do I book a stall?",
      a: "Fill the Exhibitor Registration form. Our team will share stall layouts, pricing and confirm your booking on WhatsApp.",
    },
    {
      q: "Is parking available?",
      a: "Yes — ND Gardens offers ample on-site parking for visitors and exhibitors throughout both days.",
    },
    {
      q: "Can I become a sponsor?",
      a: "Absolutely. Tap the WhatsApp button and mention 'Sponsorship Enquiry' — we'll share Platinum, Gold and Silver decks.",
    },
    {
      q: "Is visitor entry free?",
      a: "Yes, entry is complimentary for pre-registered visitors. Walk-ins are welcome subject to availability.",
    },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-24 lg:py-32 bg-background">
      <div className="container-px mx-auto max-w-3xl">
        <SectionTitle
          eyebrow="FAQ"
          title={<>Frequently <span className="text-gold">Asked</span></>}
        />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <span className="font-semibold text-navy-deep">{f.q}</span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 text-gold transition-transform ${
                    open === i ? "rotate-45" : ""
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  const [f, setF] = useState({ name: "", phone: "", email: "", message: "" });
  const submit = (e) => {
    e.preventDefault();
    openWA(
      `Contact Enquiry\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nMessage: ${f.message}`
    );
  };
  return (
    <section id="contact" className="py-24 lg:py-32 bg-navy-gradient text-white">
      <div className="container-px mx-auto">
        <SectionTitle
          light
          eyebrow="Get in Touch"
          title={<>Contact <span className="text-gold">IPS India</span></>}
          desc="Questions, partnership, or media enquiries? Reach us on WhatsApp or email us at info@ips-india.com."
        />
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {[
              { Icon: CalendarDays, t: "Event Dates", v: "1 & 2 August 2026" },
              { Icon: MapPin, t: "Venue", v: "ND Gardens, Bhimavaram" },
              { Icon: MessageCircle, t: "WhatsApp Support", v: "Available 9 AM \u2013 9 PM IST" },
              { Icon: Mail, t: "Email", v: "info@ips-india.com", href: "mailto:info@ips-india.com" },
            ].map(({ Icon, t, v, href }) => (
              <div key={t} className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="text-gold mt-0.5"><Icon size={22} /></div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-gold">{t}</div>
                  {href ? (
                    <a href={href} className="text-sm text-white/85 mt-0.5 hover:text-gold transition-colors block">{v}</a>
                  ) : (
                    <div className="text-sm text-white/85 mt-0.5">{v}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={submit}
            className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Name"
                required
                value={f.name}
                onChange={(e) => setF({ ...f, name: e.target.value })}
                placeholder="Your name"
              />
              <Field
                label="Phone"
                required
                type="tel"
                value={f.phone}
                onChange={(e) => setF({ ...f, phone: e.target.value })}
                placeholder="+91 ..."
              />
            </div>
            <Field
              label="Email"
              required
              type="email"
              value={f.email}
              onChange={(e) => setF({ ...f, email: e.target.value })}
              placeholder="you@example.com"
            />
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                Message
              </span>
              <textarea
                required
                rows={5}
                value={f.message}
                onChange={(e) => setF({ ...f, message: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:bg-white/10 outline-none transition-all"
                placeholder="How can we help?"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-gold py-3.5 font-semibold text-navy-deep hover:bg-gold-soft transition-all shadow-gold"
            >
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const cols = [
    {
      t: "About",
      links: [
        ["About IPS India", "about"],
        ["Why Exhibit", "exhibit"],
        ["Why Visit", "visit"],
        ["Highlights", "highlights"],
      ],
    },
    {
      t: "Quick Links",
      links: [
        ["Home", "home"],
        ["Venue", "venue"],
        ["Gallery", "gallery"],
        ["FAQ", "faq"],
      ],
    },
    {
      t: "For Visitors",
      links: [
        ["Register", "register"],
        ["Venue & Map", "venue"],
        ["Highlights", "highlights"],
      ],
    },
    {
      t: "For Exhibitors",
      links: [
        ["Book Stall", "register"],
        ["Sponsors", "sponsors"],
        ["Contact", "contact"],
      ],
    },
  ];
  return (
    <footer className="bg-[color:var(--navy-deep)] text-white pt-20 pb-8">
      <div className="container-px mx-auto">
        <div className="grid lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-gold font-display font-black text-navy-deep">
                IPS
              </span>
              <div>
                <div className="font-display font-bold text-lg">IPS INDIA 2026</div>
                <div className="text-[10px] text-gold tracking-[0.25em]">PROPERTY &amp; INVESTMENT EXPO</div>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/65 leading-relaxed max-w-sm">
              India's premier property and investment exhibition. Connecting developers, investors,
              brokers and buyers — 1 & 2 August 2026 at ND Gardens, Bhimavaram.
            </p>
            <div className="mt-5 flex gap-3">
              {["Facebook", "Instagram", "LinkedIn", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-gold hover:text-navy-deep hover:border-gold transition-all"
                >
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.t}>
              <div className="font-display font-semibold text-gold mb-4">{c.t}</div>
              <ul className="space-y-2.5 text-sm">
                {c.links.map(([l, id]) => (
                  <li key={l}>
                    <button
                      onClick={() => go(id)}
                      className="text-white/70 hover:text-gold transition-colors text-left"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <div>© 2026 IPS India. All Rights Reserved.</div>
          <div>Designed for investors, developers &amp; property buyers.</div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }) {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor" };
  if (name === "Facebook")
    return (
      <svg {...common}>
        <path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.4-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z" />
      </svg>
    );
  if (name === "Instagram")
    return (
      <svg {...common}>
        <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.5 1s.8.9 1 1.5c.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-1 1.5s-.9.8-1.5 1c-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.5-1s-.8-.9-1-1.5c-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.3-1.8.4-2.2.2-.6.5-1 1-1.5s.9-.8 1.5-1c.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1zm0 3.4c-3.5 0-6.4 2.9-6.4 6.4s2.9 6.4 6.4 6.4 6.4-2.9 6.4-6.4-2.9-6.4-6.4-6.4zm0 10.6c-2.3 0-4.2-1.9-4.2-4.2s1.9-4.2 4.2-4.2 4.2 1.9 4.2 4.2-1.9 4.2-4.2 4.2zm6.6-10.8c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5-.7-1.5-1.5-1.5z" />
      </svg>
    );
  if (name === "LinkedIn")
    return (
      <svg {...common}>
        <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.3 18.3H5.7V9.7h2.6v8.6zM7 8.6a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm11.3 9.7h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-2.6V9.7h2.5v1.2h.1c.4-.7 1.3-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1v4.7z" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M21.6 7.2c-.2-.9-.9-1.6-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
    </svg>
  );
}

/* ---------- FLOATING WHATSAPP ---------- */
function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi IPS India 2026 team, I'd like to know more.")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-3 rounded-full bg-[#25D366] pl-4 pr-5 py-3 shadow-elegant hover:scale-105 transition-all"
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#25D366]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.4-1.8-1.6-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.2.2 2.1 3.2 5.1 4.4.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.3c1.4.8 3 1.2 4.7 1.2h.1c5.5 0 10-4.5 10-10S17.5 2 12 2z" />
        </svg>
      </span>
      <span className="hidden sm:inline text-sm font-semibold text-white">Chat With Our Team</span>
    </a>
  );
}
