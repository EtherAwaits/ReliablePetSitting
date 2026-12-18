import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { forms, contact } from "./config";
import "./style.css";

const links = {
  home: "Home",
  services: "Services",
  about: "About Dee",
  gallery: "Gallery",
  faq: "FAQ",
  contract: "Contract",
  contact: "Contact",
};
const services = [
  [
    "g13",
    "Dog walking & running",
    "A slow sniff around the block or a brisk run, paced for your dog’s energy level.",
  ],
  [
    "g5",
    "Drop-in visits",
    "Fresh food and water, playtime, litter cleanup, and medication as arranged for dogs, cats, and small pets.",
  ],
  [
    "g21",
    "Vacation care",
    "We keep familiar routines going while you’re away. We can also bring in the mail and water your plants.",
  ],
];
const questions = [
  [
    "How do I book my first visit?",
    "Request a free meet and greet to discuss your pets, timing, and rates. Dee will confirm availability and arrange the service agreement directly with you.",
  ],
  [
    "Can you look after multiple pets?",
    "Packages include two pets. Each additional dog is $2 per visit and each additional cat is $1 per visit.",
  ],
  [
    "What are the holiday fees?",
    "Add $5 per visit on Easter Sunday, Memorial Day, July 4, and Labor Day. Thanksgiving, Christmas, New Year’s Eve and New Year’s Day carry a $10 fee per visit, including the day before and after each holiday.",
  ],
  [
    "Are you insured?",
    "PCI coverage includes general liability, animal bailee coverage, and employee dishonesty.",
  ],
  [
    "Do you offer discounts?",
    "Ask Dee about discounts for seniors, active military members, veterans, and recurring or long-term care.",
  ],
];
const photos = [
  ["g6", "Yorkie with a blue ball"],
  ["g32", "Long-haired tabby"],
  ["g18", "Dog by the water"],
  ["g29", "Puppy with a toy"],
  ["p3", "Dee holding a cat"],
  ["p5", "Dee on a pet taxi ride"],
  ["g14", "Dachshund"],
  ["g4", "Gray cat"],
  ["g25", "White dog on a deck"],
  ["g23", "Resting cat"],
  ["g30", "Shepherd outdoors"],
  ["g13", "French bulldog on the grass"],
];
const image = (id) => import.meta.env.BASE_URL + id + ".webp";
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(location.hash.slice(1) || "home");
  useEffect(() => {
    function sync() {
      const id = location.hash.slice(1);
      setActive(id || "home");
      if (id) document.getElementById(id)?.scrollIntoView();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <header
      id="home"
      className="relative z-10 bg-white"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div
        className="wrap flex justify-between items-center gap-2 py-3"
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        <a href="#home">
          <img
            className="w-18 lg:w-27"
            src={import.meta.env.BASE_URL + "logo.png"}
            alt="Reliable Pet Sitting Services"
          />
        </a>
        <nav
          id="nav"
          className={
            (open ? "flex" : "hidden") +
            " absolute inset-x-0 top-full flex-col items-center gap-5 bg-white p-6 shadow-lg text-base font-extrabold lg:static lg:flex lg:flex-row lg:shadow-none lg:gap-4 lg:p-0"
          }
        >
          {Object.entries(links).map(([id, text]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              className="hover:text-ocean aria-[current=location]:text-ocean aria-[current=location]:underline underline-offset-8"
            >
              {text}
            </a>
          ))}
        </nav>
        <a className="cta max-sm:text-sm max-sm:px-3" href="#contact">
          Book a Meet &amp; Greet
        </a>
        <button
          className="text-2xl lg:hidden"
          aria-controls="nav"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="bg-mist">
      <div className="wrap grid items-center gap-10 md:grid-cols-2 py-12 lg:py-16">
        <div>
          <div className="uppercase text-ocean tracking-widest text-sm font-black">
            Pinellas County, Florida
          </div>
          <h1 className="text-[clamp(2.25rem,10.4vw,4rem)] md:text-[clamp(2.5rem,5.05vw,4.45rem)] my-5">
            Trusted pet care,
            <br />
            <span className="text-ocean">right at home.</span>
          </h1>
          <p className="max-w-lg lg:text-xl">
            From daily dog walks to vacation visits, Dee and her team keep your
            pets happy and comfortable in Palm Harbor, Dunedin, and across
            Pinellas County.
          </p>
          <div className="mt-7 flex gap-5 items-center flex-wrap">
            <a href="#contact" className="cta">
              Free Meet &amp; Greet
            </a>
            <a className="font-black hover:text-ocean" href={contact.tel}>
              {contact.phone}
            </a>
          </div>
        </div>
        <img
          className="portrait w-[94%] max-w-lg mx-auto aspect-[1.09] object-cover border-8 border-white"
          src={image("p1")}
          alt="Dee with a German shepherd by the water"
        />
      </div>
    </section>
  );
}
function Row({ title, children }) {
  return (
    <details className="group border-b border-slate-200">
      <summary className="list-none flex items-center justify-between gap-5 py-5 font-extrabold hover:text-ocean">
        {title}
        <span
          aria-hidden="true"
          className="text-ocean text-2xl group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="pb-6">{children}</p>
    </details>
  );
}
function Services() {
  return (
    <>
      <section className="wrap py-16" id="services">
        <h2 className="text-center">Our pet care services</h2>
        <div className="grid md:grid-cols-3 gap-7 mb-4">
          {services.map(([id, name, copy]) => (
            <article key={id}>
              <img
                className="w-full rounded-3xl object-cover aspect-[1.48]"
                src={image(id)}
                alt=""
              />
              <h3 className="text-2xl mt-5 mb-2">{name}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <Row title="Pet transportation, grooming & other requests">
          Ask Dee about vet trips, light grooming, nail care and pet waste
          cleanup.{" "}
          <a className="link" href="#contact">
            Request a quote
          </a>{" "}
          for your pet.
        </Row>
      </section>
      <section className="bg-mist" id="about">
        <div className="wrap grid md:grid-cols-2 py-16 items-center gap-10 lg:gap-16">
          <img
            className="rounded-3xl object-cover aspect-[1.3] w-full"
            loading="lazy"
            src={image("p4")}
            alt="Dee with three dogs"
          />
          <div>
            <h2>Meet Dee</h2>
            <p>
              Dee has cared for pets in Pinellas County since 2011, from
              hamsters to horses. At a free meet and greet, your pets can get
              comfortable with their sitter while you walk through their
              routines together.
            </p>
            <p className="my-5">
              <strong>Bonded and insured</strong>
              <br />
              Our sitters are trained in pet first aid and CPR for dogs and
              cats.
            </p>
            <a className="cta" href="#contact">
              Get to know us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
function Gallery() {
  const [expanded, expand] = useState(false);
  const [index, select] = useState(0);
  const dialog = useRef(null);
  const visible = expanded ? photos : photos.slice(0, 6);
  const step = (n) => select((i) => (i + n + visible.length) % visible.length);
  return (
    <section id="gallery" className="wrap py-16 text-center">
      <h2>Meet some of our friends</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
        {visible.map(([id, alt], i) => (
          <button
            key={id}
            className="overflow-hidden rounded-2xl cursor-zoom-in"
            onClick={() => {
              select(i);
              dialog.current.showModal();
            }}
          >
            <img
              loading="lazy"
              src={image(id)}
              alt={alt}
              className="aspect-[1.2] object-cover w-full motion-safe:transition-transform hover:scale-105"
            />
          </button>
        ))}
      </div>
      <button
        className="link mt-6"
        aria-expanded={expanded}
        onClick={() => expand(!expanded)}
      >
        {expanded ? "Show fewer photos" : "Show more photos"}
      </button>
      <dialog
        ref={dialog}
        className="m-auto rounded-2xl backdrop:bg-slate-950/80"
        aria-label="Pet gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <img
          className="max-h-[72vh] max-w-[90vw] object-contain mx-auto"
          src={image(photos[index][0])}
          alt={photos[index][1]}
        />
        <div className="flex justify-between gap-4 p-3 text-base text-ocean font-extrabold">
          <button onClick={() => step(-1)}>Previous</button>
          <button onClick={() => dialog.current.close()}>Close</button>
          <button onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </section>
  );
}
function Contact() {
  return (
    <section className="bg-mist" id="contact">
      <div className="wrap grid gap-10 md:grid-cols-2 py-16">
        <div>
          <h2>Let’s meet your pets</h2>
          <p>
            Tell Dee about your pets, city, and preferred dates. She’ll follow
            up to confirm availability. Please leave out home access codes and
            payment information.
          </p>
          <div className="flex flex-wrap gap-4 my-6">
            <a
              className="cta"
              href={
                forms.inquiry ||
                "mailto:" + contact.email + "?subject=Meet%20and%20greet"
              }
            >
              {forms.inquiry ? "Request a meet & greet" : "Email Dee"}
            </a>
            <a className="link self-center" href={contact.tel}>
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="md:pl-10">
          <h3 className="text-2xl mb-3">Contact Dee</h3>
          <a className="link break-all" href={"mailto:" + contact.email}>
            {contact.email}
          </a>
          <p className="mt-2">
            Daily from 7 am to 9 pm Eastern
            <br />
            PO Box 664, Palm Harbor, FL 34682
          </p>
          <div id="careers" className="pt-5">
            <a
              className="link"
              href={
                forms.careers ||
                "mailto:" +
                  contact.email +
                  "?subject=Pet%20sitting%20opportunities"
              }
            >
              {forms.careers
                ? "Apply to work with us"
                : "Email Dee about working with us"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <section className="wrap max-w-3xl pb-16" id="faq">
          <h2 className="text-center">Frequently asked questions</h2>
          {questions.map(([title, answer]) => (
            <Row key={title} title={title}>
              {answer}
            </Row>
          ))}
        </section>
        <section id="contract" className="wrap mb-16 rounded-3xl bg-ink p-7 md:p-12 grid lg:grid-cols-[1fr_auto] items-center gap-7">
          <div>
            <h2 className="text-white mb-4">Pet sitting service contract</h2>
            <p className="text-white max-w-2xl">
              We’re excited to care for your pet! <br />
              <br />
              Please complete our online Pet Sitting Service Contract to help us get started. This agreement allows us to provide the best care while keeping everyone informed and protected.
            </p>
          </div>
          <div className="justify-self-start">
            <a className="cta bg-white text-ink hover:bg-mist" href={forms.contract || contact.tel}>
              {forms.contract ? "Open Client Contract" : "Complete Online Contract"}
            </a>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="wrap flex flex-wrap justify-between gap-4 py-8 text-base">
        Reliable Pet Sitting Services Corp., LLC
        <a className="link" href="#home">
          Back to top
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
