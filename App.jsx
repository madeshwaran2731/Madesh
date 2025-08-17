import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Hammer, Building2, House, Ruler, Banknote, ShieldCheck, MapPin, MessageSquare, Send, GalleryHorizontal, IndianRupee, Calculator, ChevronRight, CheckCircle2, Instagram, Facebook, Mail, Clock, MessageCircle } from 'lucide-react';

const CTAButton = ({ href, children }) => (
  <a href={href} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-black font-semibold shadow-soft hover:opacity-90 transition">
    {children} <ChevronRight size={18} />
  </a>
);

const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <div className="mb-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h2>
        {subtitle && <p className="text-gray-300 mt-3">{subtitle}</p>}
        <div className="h-1 w-24 bg-primary mt-4 rounded"></div>
      </div>
      {children}
    </motion.div>
  </section>
);

const Feature = ({ icon: Icon, title, desc }) => (
  <div className="glass p-5 rounded-2xl flex gap-4 items-start hover:translate-y-[-2px] transition">
    <div className="p-3 rounded-xl bg-primary/20"><Icon /></div>
    <div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-gray-300">{desc}</p>
    </div>
  </div>
);

const PriceCalculator = () => {
  const [rate, setRate] = useState(2500);
  const [sqft, setSqft] = useState(1000);
  const total = useMemo(() => rate * sqft, [rate, sqft]);
  return (
    <div className="glass p-6 rounded-2xl">
      <div className="flex items-center gap-2 mb-4"><Calculator /><h4 className="font-semibold">Quick Cost Calculator</h4></div>
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="flex flex-col text-sm">Rate (₹/sqft)
          <input type="number" value={rate} onChange={e => setRate(+e.target.value || 0)} className="mt-1 rounded-lg p-2 bg-black/30 border border-white/10" />
        </label>
        <label className="flex flex-col text-sm">Total Sqft
          <input type="number" value={sqft} onChange={e => setSqft(+e.target.value || 0)} className="mt-1 rounded-lg p-2 bg-black/30 border border-white/10" />
        </label>
        <div className="flex flex-col text-sm">Estimated Cost
          <div className="mt-1 rounded-lg p-3 bg-black/30 border border-white/10 font-bold flex items-center gap-1"><IndianRupee size={18}/> {total.toLocaleString('en-IN')}</div>
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-2">*Estimate only. Taxes/extra features may vary.</p>
    </div>
  );
};

const Gallery = () => {
  const images = [
    "/assets/logo.jpg",
    "/assets/construction-details.jpg"
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((src, i) => (
        <motion.img key={i} src={src} alt={"Gallery " + (i+1)} className="w-full h-64 object-cover rounded-2xl shadow-soft"
          whileHover={{ scale: 1.02 }} loading="lazy" />
      ))}
    </div>
  );
};

const Header = () => (
  <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur border-b border-white/10">
    <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-8 py-3">
      <a href="#" className="flex items-center gap-3">
        <img src="/assets/logo.jpg" alt="Mr & Mrs Homes" className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="font-extrabold leading-none">Mr &amp; Mrs Homes</p>
          <p className="text-xs text-gray-400 -mt-0.5">A Construction Company</p>
        </div>
      </a>
      <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
        <a href="#services" className="hover:text-white">Services</a>
        <a href="#specs" className="hover:text-white">Specifications</a>
        <a href="#gallery" className="hover:text-white">Gallery</a>
        <a href="#offers" className="hover:text-white">Pricing</a>
        <a href="#contact" className="hover:text-white">Contact</a>
        <a href="tel:+917339462731" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-black font-semibold"><Phone size={16}/> 7339462731</a>
      </nav>
    </div>
  </header>
);

const Hero = () => (
  <div className="relative">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,164,76,0.18),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(201,164,76,0.12),transparent_40%)] pointer-events-none"></div>
    <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-24">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">We Build <span className="text-primary">Trust</span><br/> &amp; Beautiful Homes</h1>
          <p className="mt-4 text-gray-300 max-w-xl">DTCP-approved plots, end-to-end villa construction, transparent materials, and on-time delivery in and around Chennai.</p>
          <div className="mt-6 flex gap-3">
            <CTAButton href="#contact"><Phone size={18}/> Call / Enquire</CTAButton>
            <a href="#gallery" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl glass font-semibold">View Gallery</a>
          </div>
          <ul className="grid sm:grid-cols-3 gap-3 mt-8 text-sm">
            {[
              {icon: ShieldCheck, text:"DTCP Approved"},
              {icon: Banknote, text:"Bank Loan Support"},
              {icon: Ruler, text:"Custom Floor Plans"},
            ].map((f, i)=>(
              <li key={i} className="glass p-3 rounded-xl flex items-center gap-2"><f.icon size={18}/>{f.text}</li>
            ))}
          </ul>
        </div>
        <motion.img src="/assets/construction-details.jpg" alt="Featured" className="rounded-3xl shadow-soft w-full object-cover" whileHover={{ scale: 1.01 }} />
      </motion.div>
    </section>
  </div>
);

export default function App(){
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />

      <Section id="services" title="Our Services" subtitle="One-stop solutions for land to luxury living">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Feature icon={Building2} title="Villa Construction" desc="Turnkey projects with strict supervision and live progress updates." />
          <Feature icon={House} title="Residential Plots" desc="DTCP-approved plots with clear titles and flexible sizes." />
          <Feature icon={Hammer} title="Interior Works" desc="Modular kitchens, wardrobes, false ceilings and premium finishes." />
          <Feature icon={ShieldCheck} title="Assured Quality" desc="Top brands: ARS 550D TMT, Ultratech cement, Anchor, Parryware, Asian Paints." />
        </div>
      </Section>

      <Section id="specs" title="Material & Work Specifications" subtitle="Transparent list of brands and measurements we follow">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-3">
            {[
              "TMT Rod – ARS 550D / I-Steel",
              "Cement – Ultratech for concrete; Dalmia for brick & plaster",
              "Bricks – Wire-cut red bricks",
              "Sand – M-sand & river sand mix",
              "Electrical – Orbit/Polycab wires; Anchor Roma switches",
              "Plumbing – CPVC Ashirvad, PVC Finolex",
              "Bath fittings – Parryware",
              "Tiles – KAG / Anuj",
              "Doors – Main & windows 1st quality teak; interior flush & heavy PVC for bathrooms",
              "Paint – Birla/JK putty; Asian/JSW paints; Asian Dam Proof for waterproofing"
            ].map((t,i)=> (
              <div key={i} className="flex items-start gap-2"><CheckCircle2 className="text-primary mt-1"/><p>{t}</p></div>
            ))}
          </div>
          <div className="space-y-3">
            {[
              "Basement height 4 ft",
              "Column pit 4’×4’; depth 6’",
              "Earth beam 12”×9”; Plinth beam 6”×9”",
              "Below window sill level 2” concrete",
              "Through lintel 6”×9”; Roof slab thickness 6”",
              "Floor to roof 10’ 1”",
              "Parapet wall 3’ height; 4.5” thick",
              "Free: Safety grills, live streaming facility, extra electrical points & inverter wiring"
            ].map((t,i)=> (
              <div key={i} className="flex items-start gap-2"><CheckCircle2 className="text-primary mt-1"/><p>{t}</p></div>
            ))}
          </div>
          <div className="lg:col-span-2">
            <PriceCalculator />
          </div>
        </div>
      </Section>

      <Section id="gallery" title="Project Gallery" subtitle="Design renders, interiors and site snapshots">
        <Gallery />
      </Section>

      <Section id="offers" title="Pricing & Offers" subtitle="Transparent per-sqft pricing; seasonal offers available">
        <div className="glass p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-gray-300 text-sm uppercase">All Inclusive*</p>
            <h3 className="text-3xl font-extrabold">₹2,500 / sqft</h3>
            <p className="text-gray-400 text-sm">T&amp;C apply. Subject to plan & materials.</p>
          </div>
          <CTAButton href="#contact"><Banknote size={18}/> Get a Quote</CTAButton>
        </div>
      </Section>

      <Section id="contact" title="Contact Us" subtitle="Call, WhatsApp or visit our office">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass p-6 rounded-2xl space-y-3">
            <div className="flex items-center gap-2"><MapPin /><p>No. 4, A Block, Queen’s Town, S.I.S Apartment, Kayarambedu, Nellikuppam High Road, Chennai - 603202</p></div>
            <div className="flex items-center gap-2"><Phone /><a href="tel:+917339462731" className="hover:underline">+91 73394 62731</a></div>
            <div className="flex items-center gap-2"><Mail /><a href="mailto:madeshwaran2731@gmail.com" className="hover:underline">madeshwaran2731@gmail.com</a></div>
            <div className="flex items-center gap-2"><Clock /><p>Mon–Sun, 8:00 AM – 8:00 PM</p></div>
            <iframe title="map" className="w-full h-64 rounded-2xl border border-white/10" loading="lazy"
              src="https://www.google.com/maps?q=Chennai&output=embed"></iframe>
          </div>
          <form className="glass p-6 rounded-2xl space-y-4" action="https://formspree.io/f/mwkggwdo" method="POST">
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="name" placeholder="Your Name" className="rounded-xl p-3 bg-black/30 border border-white/10" />
              <input required type="tel" name="phone" placeholder="Phone Number" className="rounded-xl p-3 bg-black/30 border border-white/10" />
              <input type="email" name="email" placeholder="Email (optional)" className="rounded-xl p-3 bg-black/30 border border-white/10 sm:col-span-2" />
              <textarea required name="message" placeholder="Tell us your requirement..." rows="4" className="rounded-xl p-3 bg-black/30 border border-white/10 sm:col-span-2"></textarea>
            </div>
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-black font-semibold"><Send size={16}/> Send Enquiry</button>
            <p className="text-xs text-gray-400">Submitting uses Formspree demo endpoint. Replace with your own later.</p>
          </form>
        </div>
      </Section>

      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Mr &amp; Mrs Homes. All rights reserved.</p>
          <div className="flex items-center gap-4 text-gray-300">
            <a href="https://wa.me/917339462731" className="hover:text-white inline-flex items-center gap-1"><MessageSquare size={16}/> WhatsApp</a>
            <a href="#" className="hover:text-white inline-flex items-center gap-1"><Instagram size={16}/> Instagram</a>
            <a href="#" className="hover:text-white inline-flex items-center gap-1"><Facebook size={16}/> Facebook</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/917339462731" className="fixed bottom-5 right-5 rounded-full p-4 bg-green-500 text-white shadow-soft" aria-label="WhatsApp chat">
        <MessageCircle />
      </a>
    </div>
  );
}
