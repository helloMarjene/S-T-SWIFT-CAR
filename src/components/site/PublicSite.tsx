"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CarFront,
  Check,
  ChevronRight,
  Clock3,
  Droplets,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const photos = {
  hero: "/images/hero.webp",
  body: "/images/car-wash.webp",
  interior: "/images/interior-clean.webp",
  vacuum: "/images/vacuum-cabin.webp",
  tyres: "/images/wheel-clean.webp",
  detailing: "/images/detailing.webp",
  sedan: "/images/interior.webp",
  suv: "/images/polished.webp",
  sport: "/images/sports.webp",
  wheel: "/images/wheel-clean.webp",
  clean: "/images/hero.webp",
};

const services = [
  { title: "Body Wash", note: "Shines and protects.", image: photos.body, number: "01" },
  { title: "Interior Cleaning", note: "Fresh and hygienic.", image: photos.interior, number: "02" },
  { title: "Vacuum Cleaning", note: "Dust free.", image: photos.vacuum, number: "03" },
  { title: "Tyre Shine", note: "Long lasting.", image: photos.tyres, number: "04" },
  { title: "Detailing", note: "For a new look.", image: photos.detailing, number: "05" },
];

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand ${inverse ? "brand-inverse" : ""}`} href="#home" aria-label="T&S Swift Car Wash home">
      <span className="brand-symbol" aria-hidden="true"><span>T</span><i>&amp;</i><span>S</span></span>
      <span className="brand-copy"><strong>T&amp;S SWIFT</strong><small>CAR WASH SERVICES</small></span>
    </Link>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Services", "#services"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];
  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <BrandMark inverse />
        <div className={`nav-links ${open ? "nav-links-open" : ""}`}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <Link className="nav-staff-mobile" href="/staff/login" onClick={() => setOpen(false)}>STAFF ONLY <ArrowUpRight size={15} /></Link>
        </div>
        <Link className="nav-staff" href="/staff/login">STAFF ONLY <ArrowUpRight size={15} /></Link>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  );
}

function OrbitCar() {
  return (
    <div className="orbit-car" aria-hidden="true">
      <svg viewBox="0 0 76 38" role="presentation">
        <path d="M12 25.5 17 15c1-2 2.8-3.2 5-3.2h24.4c2 0 3.7.8 5.2 2.5l7.1 8.2 5.5 1.6c2 .6 3.3 2.3 3.3 4.4v2.2H8.1v-2.1c0-1.5 1.3-2.8 3.9-3.1Z" fill="currentColor" />
        <path d="m21.5 15.2-4.1 8.5h36.1l-7.2-8.1c-.7-.8-1.7-1.2-2.8-1.2H23.2c-.7 0-1.3.3-1.7.8Z" fill="#b9e8ff" />
        <circle cx="21" cy="31" r="4.3" fill="#071a3a" stroke="#fff" strokeWidth="1.5" />
        <circle cx="57" cy="31" r="4.3" fill="#071a3a" stroke="#fff" strokeWidth="1.5" />
        <path d="M11 26h5m43 0h4" stroke="#f2bf75" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M20.1 3.9A11.4 11.4 0 0 0 2.2 17.6L1.3 22l4.5-1.2a11.3 11.3 0 0 0 5.4 1.4h.1A11.4 11.4 0 0 0 20.1 3.9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8.2 7.5c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.3 2.5 4 6.1 5.4 3 .1 3.6.1 4.3-.1.7-.2 2.3-1 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.2-.3-.3-.7-.5l-2.4-1.1c-.3-.1-.6-.2-.8.2-.3.4-.9 1.1-1.1 1.3-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2 0-.5 0-.7L8.2 7.5Z" fill="currentColor" />
    </svg>
  );
}

function AmbientWater() {
  return (
    <div className="ambient-water" aria-hidden="true">
      <i className="water-drop drop-one" /><i className="water-drop drop-two" /><i className="water-drop drop-three" />
      <i className="water-ring ring-one" /><i className="water-ring ring-two" />
    </div>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <span className="section-eyebrow"><span />{children}</span>;
}

function BeforeAfter() {
  const [value, setValue] = useState(50);
  return (
    <div className="comparison" style={{ "--reveal": `${value}%` } as React.CSSProperties}>
      <Image className="comparison-after" src={photos.clean} alt="Freshly detailed vehicle with polished paint" fill sizes="(max-width: 900px) 100vw, 50vw" unoptimized />
      <div className="comparison-before-wrap">
        <Image src={photos.clean} alt="Vehicle finish before comparison treatment" fill sizes="(max-width: 900px) 100vw, 50vw" unoptimized />
        <div className="before-treatment" />
      </div>
      <span className="comparison-label label-before">BEFORE</span><span className="comparison-label label-after">AFTER</span>
      <span className="comparison-handle" aria-hidden="true"><ChevronRight size={15} /><ChevronRight size={15} /></span>
      <label className="sr-only" htmlFor="before-after-range">Move slider to compare vehicle images</label>
      <input id="before-after-range" className="comparison-range" type="range" min="0" max="100" value={value} onChange={(event) => setValue(Number(event.target.value))} />
    </div>
  );
}

export default function PublicSite() {
  return (
    <>
      <Navigation />
      <OrbitCar />
      <main id="home">
        <section className="hero-section">
          <Image className="hero-image" src={photos.hero} alt="Immaculate luxury car ready for the road" fill sizes="100vw" priority unoptimized />
          <div className="hero-shade" />
          <AmbientWater />
          <div className="hero-content page-width">
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="hero-kicker"><Droplets size={15} /> THE SWIFT STANDARD OF CARE</span>
              <h1>Your car deserves<br /><em>the Swift</em> treatment.</h1>
              <p>Professional car washing and detailing that leaves your vehicle spotless, fresh and ready for the road.</p>
              <div className="hero-actions">
                <a className="button button-cyan" href="#services">Explore our services <ArrowRight size={17} /></a>
                <a className="button button-glass" href="#contact">Contact us <ArrowUpRight size={17} /></a>
              </div>
            </motion.div>
            <div className="hero-proof">
              <div className="proof-icon"><ShieldCheck size={21} /></div>
              <div><strong>Care in every detail</strong><span>YOUR CAR, OUR PRIORITY.</span></div>
            </div>
          </div>
          <div className="hero-bottom page-width"><span>THE VOICE MALL &amp; HOTEL · BWEBAJJA</span><a href="#about">SCROLL TO DISCOVER <span>↓</span></a></div>
          <span className="hero-index">01 <i /> 05</span>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <motion.div className="intro-photo-wrap" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="intro-photo"><Image src={photos.sedan} alt="Polished luxury vehicle" fill sizes="(max-width: 900px) 100vw, 48vw" unoptimized /></div>
              <div className="photo-stamp"><span>T&amp;S</span><small>SWIFT CARE<br />FOR EVERY DRIVE</small></div>
              <span className="intro-image-caption">A CLEANER DRIVE STARTS HERE</span>
            </motion.div>
            <motion.div className="intro-copy" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <SectionEyebrow>ABOUT T&amp;S SWIFT</SectionEyebrow>
              <h2>Clean cars.<br /><em>Fresh looks.</em><br />Happy drivers.</h2>
              <p className="intro-lead">A little care goes a long way. Bring your vehicle to T&amp;S Swift Car Wash Services for a thoughtful clean inside and out.</p>
              <p>From a bright body wash to a fresh interior, our services help you get back on the road feeling good about your car.</p>
              <div className="intro-perks">
                <span><Check size={16} /> Attention to detail</span><span><Check size={16} /> Convenient Bwebajja location</span>
              </div>
              <a className="text-link" href="#contact">Visit us today <ArrowUpRight size={17} /></a>
            </motion.div>
          </div>
          <div className="intro-strip"><div className="page-width strip-items"><span>CAR WASH</span><i /><span>DETAILING</span><i /><span>INTERIOR CARE</span><i /><span>YOUR CAR, OUR PRIORITY</span></div></div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-width">
            <div className="section-heading">
              <div><SectionEyebrow>THE SWIFT SERVICE MENU</SectionEyebrow><h2>Made for a <em>better drive.</em></h2></div>
              <p>Choose the care your car needs. Find us at The Voice Mall &amp; Hotel, Bwebajja.</p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <motion.article className={`service-card service-card-${index + 1}`} key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.07, duration: 0.55 }}>
                  <div className="service-image"><Image src={service.image} alt={`${service.title} car wash service`} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw" unoptimized /><span className="service-number">{service.number}</span><span className="service-arrow"><ArrowUpRight size={18} /></span></div>
                  <div className="service-info"><div><h3>{service.title}</h3><p>{service.note}</p></div><Droplets size={19} /></div>
                </motion.article>
              ))}
            </div>
            <p className="service-note"><Sparkles size={15} /> Ask our team about the right service for your vehicle.</p>
          </div>
        </section>

        <section className="standard-section">
          <div className="standard-image"><Image src={photos.suv} alt="Clean SUV prepared for a fresh start" fill sizes="50vw" unoptimized /></div>
          <div className="standard-blue">
            <div className="standard-copy"><SectionEyebrow>THE SWIFT DIFFERENCE</SectionEyebrow><h2>For the feeling<br />of a <em>fresh start.</em></h2><p>We believe the best part of a car wash is the drive that follows. Tell us what your vehicle needs and let our team take care of the details.</p>
              <div className="standard-points"><div><BadgeCheck size={20} /><span><strong>Thoughtful service</strong><small>A clean that feels considered.</small></span></div><div><CarFront size={20} /><span><strong>Ready for the road</strong><small>Fresh looks for every journey.</small></span></div></div>
              <a className="button button-cyan" href="#contact">Plan your visit <ArrowRight size={17} /></a>
            </div>
            <span className="standard-watermark">SWIFT</span>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="page-width">
            <div className="section-heading gallery-heading"><div><SectionEyebrow>THE FINISH SPEAKS</SectionEyebrow><h2>A little shine goes<br /><em>a long way.</em></h2></div><p>See the details that make getting back behind the wheel feel even better.</p></div>
            <div className="gallery-grid">
              {[{src: photos.sport, alt: "Sleek executive vehicle", cls: "gallery-tall", label: "EXECUTIVE FINISH"}, {src: photos.wheel, alt: "Clean polished car detail", cls: "", label: "DETAILS MATTER"}, {src: photos.interior, alt: "Comfortable vehicle interior", cls: "", label: "FRESH INSIDE"}, {src: photos.clean, alt: "Beautiful clean car", cls: "gallery-wide", label: "READY TO DRIVE"}, {src: photos.tyres, alt: "Vehicle ready for the road", cls: "", label: "SWIFT CARE"}].map((item, i) => (
                <motion.figure className={`gallery-item ${item.cls}`} key={item.label} initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" loading="lazy" unoptimized /><figcaption><span>{item.label}</span><ArrowUpRight size={17} /></figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="compare-section section-pad">
          <div className="page-width compare-grid">
            <div className="compare-copy"><SectionEyebrow>THE DIFFERENCE IS IN THE DETAILS</SectionEyebrow><h2>See the <em>Swift</em><br />transformation.</h2><p>Slide to compare these vehicle finishes. At T&amp;S Swift, we love the moment a clean car catches the light.</p><a className="text-link" href="#contact">Find your fresh start <ArrowUpRight size={17} /></a></div>
            <BeforeAfter />
          </div>
        </section>

        <section className="promise-section">
          <div className="page-width promise-inner"><div className="promise-mark"><Droplets size={32} /></div><SectionEyebrow>OUR PROMISE TO YOU</SectionEyebrow><h2>Clean cars. Fresh looks.<br /><em>Happy drivers.</em></h2><p>Your car deserves care you can see and a finish that makes you smile on the way out.</p><a className="button button-light" href="#contact">Come say hello <ArrowRight size={17} /></a><div className="promise-sparkle sparkle-a"><Sparkles /></div><div className="promise-sparkle sparkle-b"><Sparkles /></div></div>
        </section>

        <section className="visit-section section-pad" id="contact">
          <div className="page-width visit-grid">
            <div className="visit-copy"><SectionEyebrow>COME ON OVER</SectionEyebrow><h2>Your next clean<br />is <em>closer than you think.</em></h2><p>Find us at The Voice Mall &amp; Hotel in Bwebajja. We’re open every day and ready to help you get back on the road.</p>
              <div className="visit-details">
                <div><span className="detail-icon"><MapPin size={19} /></span><span><small>FIND US</small><strong>The Voice Mall &amp; Hotel, Bwebajja</strong><span>Along Kampala-Entebbe Highway, On Basement</span></span></div>
                <div><span className="detail-icon"><Clock3 size={19} /></span><span><small>OPEN EVERY DAY</small><strong>Monday – Sunday</strong><span>7:00 AM – 8:00 PM</span></span></div>
                <div><span className="detail-icon"><Phone size={19} /></span><span><small>GIVE US A CALL</small><a href="tel:+256788786932">0788 786932</a><a href="tel:+256758032415">0758 032415</a></span></div>
                <div><span className="detail-icon"><Mail size={19} /></span><span><small>DROP US A LINE</small><a href="mailto:soltontechnicalservices@gmail.com">soltontechnicalservices@gmail.com</a></span></div>
              </div>
              <div className="visit-actions"><a className="button button-navy" href="https://www.google.com/maps/search/?api=1&query=The+Voice+Mall+%26+Hotel%2C+Bwebajja%2C+Kampala-Entebbe+Highway" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17} /></a><a className="button button-whatsapp" href="https://wa.me/256788786932" target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a></div>
            </div>
            <div className="map-card">
              <div className="map-art" aria-hidden="true"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><div className="map-park park-one" /><div className="map-park park-two" /><div className="map-pin"><MapPin size={28} fill="currentColor" /></div><span className="map-label map-label-one">BWEBAJJA</span><span className="map-label map-label-two">KAMPALA–ENTEBBE HWY</span></div>
              <div className="map-card-footer"><span className="map-icon"><MapPin size={18} /></span><div><strong>The Voice Mall &amp; Hotel</strong><small>Bwebajja · Along Kampala-Entebbe Highway</small></div><a href="https://www.google.com/maps/search/?api=1&query=The+Voice+Mall+%26+Hotel%2C+Bwebajja%2C+Kampala-Entebbe+Highway" target="_blank" rel="noreferrer" aria-label="Open directions"><ArrowUpRight size={18} /></a></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="page-width footer-main"><BrandMark inverse /><p>YOUR CAR, OUR PRIORITY.<br /><span>CLEAN CARS | FRESH LOOKS | HAPPY DRIVERS</span></p><div className="footer-contact"><a href="tel:+256788786932">0788 786932</a><a href="mailto:soltontechnicalservices@gmail.com">Email T&amp;S Swift</a></div><a className="footer-top" href="#home">BACK TO TOP <span>↑</span></a></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} T&amp;S Swift Car Wash Services</span><span>MADE WITH CARE · M.A.R.J.E.N.E SOFTWARE DEVELOPMENT</span><Link href="/staff/login">STAFF ACCESS <ArrowUpRight size={12} /></Link></div></footer>
      <a className="floating-whatsapp" href="https://wa.me/256788786932" target="_blank" rel="noreferrer" aria-label="Contact T&S Swift on WhatsApp"><WhatsAppMark /><span>Chat with us</span></a>
      <a className="mobile-call" href="tel:+256788786932"><Phone size={17} /> Call T&amp;S Swift</a>
    </>
  );
}



