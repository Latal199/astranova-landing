import Image from "next/image";
import { ArrowRight, Beaker, Boxes, Building2, CalendarDays, CheckCircle2, FlaskConical, Globe2, Leaf, MapPin, Microscope, PackageCheck, Pill, ShieldCheck, TestTube2, UserRound, Factory, Mail, Phone, Linkedin } from "lucide-react";

const industries = [
  [Pill, "Pharmaceutical", "Supporting pharmaceutical manufacturing and quality control laboratories."],
  [Factory, "Petrochemical", "Analytical solutions for oil, gas, and petrochemical industries."],
  [Microscope, "Scientific Research", "Enabling research laboratories and institutions with reliable technology."],
  [Leaf, "Environmental", "Solutions for environmental monitoring, testing, and sustainability."],
  [TestTube2, "Food & Beverage", "Ensuring safety, quality, and compliance across the food industry."],
  [Building2, "Industrial Manufacturing", "Precision instruments for industrial and manufacturing applications."],
];

const solutions = [
  [FlaskConical, "Laboratory Equipment", "Wide range of laboratory equipment for various applications and industries."],
  [Microscope, "Analytical Instruments", "High-performance analytical instruments for accurate and reliable results."],
  [TestTube2, "Scientific Consumables", "Quality consumables and accessories to support your laboratory operations."],
  [Globe2, "International Sourcing", "Access to leading global manufacturers and hard-to-find equipment."],
  [Boxes, "Logistics & Trade Coordination", "End-to-end logistics, customs clearance, and trade support."],
  [UserRound, "Technical Consultation", "Expert consultation to help you choose the right solutions for your needs."],
];

const stats = [
  [Globe2, "200+", "Manufacturers", "Global Supplier Network"],
  [PackageCheck, "1,000+", "Projects", "Successful Deliveries"],
  [CheckCircle2, "40+", "Markets", "Countries Served"],
  [UserRound, "98%", "Satisfaction Rate", "Client Satisfaction"],
  [CalendarDays, "15+", "Years", "Years of Industry Experience"],
];

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image src="/images/logo.jpeg" alt="AstraNova logo" width={178} height={48} className="h-10 w-auto object-contain" priority />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <section className="hero-bg min-h-[660px] text-white">
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-10 text-sm font-medium text-white/90 lg:flex">
            <a href="#solutions" className="hover:text-blue">Solutions</a>
            <a href="#industries" className="hover:text-blue">Industries</a>
            <a href="#about" className="hover:text-blue">About</a>
            <a href="#why" className="hover:text-blue">Why AstraNova</a>
            <a href="#global" className="hover:text-blue">Global Reach</a>
            <a href="#contact" className="hover:text-blue">Contact</a>
          </nav>
          <a href="#contact" className="hidden rounded-md bg-blue px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blue/90 lg:block">Request Consultation</a>
        </header>

        <div className="mx-auto grid max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:pt-28">
          <div className="max-w-2xl">
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.25em] text-blue">Global Scientific Partner</p>
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-7xl">
              Global Scientific &<br />
              <span className="text-blue">Analytical Solutions</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-200">
              A trusted international sourcing and supply partner for laboratories, industrial organizations, and research institutions across emerging and global markets.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#contact" className="inline-flex items-center gap-3 rounded-md bg-blue px-7 py-4 text-sm font-bold text-white transition hover:bg-blue/90">Request Consultation <ArrowRight size={18} /></a>
              <a href="#solutions" className="inline-flex items-center gap-3 px-2 py-4 text-sm font-bold text-white/90 transition hover:text-blue">Explore Solutions <ArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.20em] text-blue">About AstraNova</p>
            <h2 className="max-w-lg text-4xl font-extrabold leading-tight tracking-[-0.03em] md:text-5xl">Built for Complex International Supply</h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600">
              AstraNova specializes in international sourcing, supply coordination, and analytical technology solutions. We connect our clients with leading global manufacturers, ensuring reliable equipment, efficient logistics, and long-term partnership at every step.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 text-sm font-semibold">
              {["Global Partnerships", "Reliable Supply Chain", "Client-Focused Solutions"].map((item) => (
                <div key={item} className="flex flex-col gap-3"><ShieldCheck className="text-blue" /><span>{item}</span></div>
              ))}
            </div>
          </div>
          <div className="lab-card-bg h-[330px] rounded-xl shadow-card ring-1 ring-slate-200" />
        </div>
      </section>

      <section id="industries" className="bg-slate-50 py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.20em] text-blue">Industries We Serve</p>
            <h2 className="text-4xl font-extrabold tracking-[-0.03em]">Solutions for Every Industry</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {industries.map(([Icon, title, text]) => (
              <div key={title as string} className="rounded-xl border border-slate-200 bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-card">
                <Icon className="mx-auto mb-5 text-blue" size={38} strokeWidth={1.7} />
                <h3 className="text-sm font-extrabold">{title as string}</h3>
                <p className="mt-4 text-xs leading-6 text-slate-500">{text as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-navy py-20 text-white lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.20em] text-blue">Our Solutions</p>
            <h2 className="text-4xl font-extrabold leading-tight tracking-[-0.03em]">Comprehensive Solutions<br />Tailored to Your Needs</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map(([Icon, title, text]) => (
              <div key={title as string} className="group flex min-h-36 items-center gap-6 rounded-xl border border-white/5 bg-white/[0.055] p-7 transition hover:bg-white/[0.08]">
                <Icon className="shrink-0 text-blue" size={48} strokeWidth={1.5} />
                <div className="flex-1"><h3 className="font-extrabold">{title as string}</h3><p className="mt-3 text-sm leading-6 text-slate-300">{text as string}</p></div>
                <ArrowRight className="text-blue opacity-80 transition group-hover:translate-x-1" size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="bg-white py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.20em] text-blue">Our Choose AstraNova</p>
            <h2 className="text-4xl font-extrabold leading-tight tracking-[-0.03em]">Your Trusted Partner in<br />Scientific Solutions</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {stats.map(([Icon, num, sub, title]) => (
              <div key={title as string} className="border-l border-slate-200 px-6 first:border-l-0">
                <Icon className="mb-4 text-blue" size={30} />
                <h3 className="text-sm font-extrabold">{title as string}</h3>
                <p className="mt-3 text-4xl font-extrabold text-blue">{num as string}</p>
                <p className="mt-1 text-sm text-slate-500">{sub as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="global" className="map-bg bg-navy py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center px-6 lg:grid-cols-2 lg:px-8">
          <div className="hidden lg:block" />
          <div className="max-w-xl lg:pl-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.20em] text-blue">Global Reach</p>
            <h2 className="text-4xl font-extrabold leading-tight tracking-[-0.03em]">Connecting Markets,<br />Building Partnerships</h2>
            <p className="mt-6 text-base leading-8 text-slate-300">AstraNova connects manufacturers, laboratories, and industrial organizations across multiple international markets.</p>
            <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-200"><MapPin size={18} className="text-blue" /> Headquartered in Dubai, UAE</p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white py-18 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.20em] text-blue">Get in Touch</p>
            <h2 className="text-3xl font-extrabold tracking-[-0.03em]">Let's Discuss Your Project</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">Have a question or need a custom solution? Our team is ready to help you find the right scientific and analytical solutions.</p>
            <div className="mt-8 space-y-3 text-sm text-slate-700">
              <p className="flex items-center gap-3"><MapPin size={18} /> Dubai, UAE</p>
              <p className="flex items-center gap-3"><Mail size={18} /> info@astranova.ae</p>
              <p className="flex items-center gap-3"><Phone size={18} /> +971 50 123 4567</p>
              <p className="flex items-center gap-3"><Linkedin size={18} /> LinkedIn</p>
            </div>
          </div>
          <form className="grid gap-4 md:grid-cols-2">
            <input placeholder="Full Name" className="rounded-md border border-slate-200 px-5 py-4 text-sm outline-none focus:border-blue" />
            <input placeholder="Company Name" className="rounded-md border border-slate-200 px-5 py-4 text-sm outline-none focus:border-blue" />
            <input placeholder="Email Address" className="rounded-md border border-slate-200 px-5 py-4 text-sm outline-none focus:border-blue md:col-span-1" />
            <textarea placeholder="Your Inquiry" rows={5} className="rounded-md border border-slate-200 px-5 py-4 text-sm outline-none focus:border-blue md:row-span-2" />
            <button type="button" className="inline-flex w-fit items-center gap-3 rounded-md bg-blue px-7 py-4 text-sm font-bold text-white transition hover:bg-blue/90">Send Inquiry <ArrowRight size={18} /></button>
          </form>
        </div>
      </section>

      <footer className="bg-navy py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 text-sm lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2"><Logo /><p className="mt-6 max-w-xs leading-7 text-slate-400">Global scientific and analytical solutions partner connecting laboratories and industries with advanced technologies worldwide.</p><p className="mt-8 text-xs text-slate-500">© 2026 AstraNova. All rights reserved.</p></div>
          <div><h4 className="font-bold">Solutions</h4><p className="mt-4 leading-7 text-slate-400">Laboratory Equipment<br/>Analytical Instruments<br/>Scientific Consumables<br/>International Sourcing</p></div>
          <div><h4 className="font-bold">Company</h4><p className="mt-4 leading-7 text-slate-400">About Us<br/>Why AstraNova<br/>Global Reach<br/>Contact</p></div>
          <div><h4 className="font-bold">Contact</h4><p className="mt-4 leading-7 text-slate-400">Dubai, UAE<br/>info@astranova.ae<br/>+971 50 123 4567<br/>LinkedIn</p></div>
        </div>
      </footer>
    </main>
  );
}
