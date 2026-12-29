import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  Check,
  ChevronRight,
  Clock3,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Navigation,
  Package,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

// FIXED GITHUB PAGES IMAGE PATH
const asset = (name: string) =>
  `${import.meta.env.BASE_URL}WhatsApp_Image_2026-12-11_at_${name}.jpeg`;

const services = [
  {
    number: '01',
    icon: Bike,
    title: 'City rides',
    description: 'Move through the city with a professional driver and a ride that respects your time.',
    image: asset('11.09.32'),
  },
  {
    number: '02',
    icon: Package,
    title: 'Parcel delivery',
    description: 'From a small package to a business order, we deliver safely from pickup to doorstep.',
    image: asset('11.09.56'),
  },
  {
    number: '03',
    icon: Navigation,
    title: 'Live tracking',
    description: 'Stay in the know with clear updates and a view of every important step in the journey.',
    image: asset('11.10.14'),
  },
];

const steps = [
  ['01', 'Tell us where', 'Enter your pickup and destination in a few taps.'],
  ['02', 'We get moving', 'A verified EDAH partner is matched to your request.'],
  ['03', 'Arrive with ease', 'Track every mile and enjoy a smooth handover.'],
];

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.unobserve(element);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -48px' }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [formSent, setFormSent] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
  };

  return (
    <main className="overflow-hidden bg-[#f7faff] text-[#071d49]">

      {/* HERO SECTION */}

      <section className="hero-section relative min-h-[720px] bg-[#061d4d] text-white">
        <div className="hero-grid absolute inset-0 opacity-30" />

        <div className="absolute -right-48 -top-48 h-[520px] w-[520px] rounded-full bg-[#174bba]/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-6 lg:px-10">

          <header className="flex items-center justify-between border-b border-white/15 pb-5">

            <button
              onClick={() => scrollTo('top')}
              className="flex items-center gap-2 text-left"
              aria-label="EDAH home"
            >
              <img
                src={asset('21.54.09')}
                alt="EDAH Logistics logo"
                className="h-10 w-10 rounded-xl object-cover shadow-lg shadow-black/10"
              />

              <span className="block text-[15px] font-bold leading-none tracking-[0.22em]">
                EDAH{' '}
                <span className="font-medium tracking-[0.08em] text-white/60">
                  LOGISTICS
                </span>
              </span>
            </button>

            <nav className="hidden items-center gap-9 text-[13px] font-medium text-white/75 md:flex">
              <button
                className="transition-colors hover:text-white"
                onClick={() => scrollTo('services')}
              >
                Services
              </button>

              <button
                className="transition-colors hover:text-white"
                onClick={() => scrollTo('story')}
              >
                Our story
              </button>

              <button
                className="transition-colors hover:text-white"
                onClick={() => scrollTo('contact')}
              >
                Contact
              </button>
            </nav>

            <button
              onClick={() => scrollTo('contact')}
              className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-bold text-[#082258] transition-transform hover:-translate-y-0.5 md:flex"
            >
              Book a service <ArrowUpRight size={16} />
            </button>

            <button
              className="rounded-lg border border-white/20 p-2 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

          </header>

          {menuOpen && (
            <nav className="mt-4 flex flex-col gap-4 rounded-2xl bg-white/10 p-5 text-sm md:hidden">
              <button onClick={() => scrollTo('services')} className="text-left">
                Services
              </button>

              <button onClick={() => scrollTo('story')} className="text-left">
                Our story
              </button>

              <button onClick={() => scrollTo('contact')} className="text-left">
                Contact
              </button>
            </nav>
          )}

          <div
            id="top"
            className="grid items-center gap-12 pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:pt-24"
          >

            <div className="relative z-10 max-w-xl">

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#43d6aa] shadow-[0_0_0_5px_rgba(67,214,170,0.14)]" />
                Moving Africa forward
              </div>

              <h1 className="max-w-[620px] text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-[78px]">
                Life moves.
                <br />
                <span className="text-[#5b99ff]">We make it</span>
                <br />
                feel easy.
              </h1>

              <p className="mt-7 max-w-md text-base leading-7 text-white/65 sm:text-lg">
                A smarter way to move people and packages across Nigeria and Ghana.
                Reliable, beautifully simple, and always in motion.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">

                <button
                  onClick={() => scrollTo('contact')}
                  className="group flex items-center gap-3 rounded-full bg-[#3e82ef] px-6 py-4 text-sm font-bold shadow-xl shadow-[#0b3eaa]/30 transition-all hover:-translate-y-1 hover:bg-[#5795ff]"
                >
                  Start moving

                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1">
                    <ArrowRight size={15} />
                  </span>
                </button>

                <button
                  onClick={() => scrollTo('story')}
                  className="flex items-center gap-2 px-3 py-3 text-sm font-semibold text-white/80 transition-colors hover:text-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30">
                    <Play size={13} fill="currentColor" />
                  </span>
                  See how it works
                </button>

              </div>

              <div className="mt-12 flex items-center gap-5 border-t border-white/15 pt-6">

                <div className="flex -space-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#061d4d] bg-[#e6b59b] text-[10px] font-bold text-[#071d49]">
                    AM
                  </div>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#061d4d] bg-[#7da8e8] text-[10px] font-bold text-[#071d49]">
                    KO
                  </div>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#061d4d] bg-[#f1cf93] text-[10px] font-bold text-[#071d49]">
                    YA
                  </div>
                </div>

                <p className="text-xs leading-5 text-white/55">
                  <strong className="text-white">Trusted by 10,000+</strong>
                  <br />
                  people on the move
                </p>

              </div>

            </div>

            <div className="relative mx-auto w-full max-w-[570px] lg:mr-0">

              <div className="hero-image-wrap relative aspect-[0.88] overflow-hidden rounded-[34px] border border-white/20 bg-[#dbe8f7] shadow-2xl shadow-black/20 sm:aspect-[1.02]">

                <img
                  src={asset('13.49.07')}
                  alt="EDAH passenger enjoying a ride"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061d4d]/55 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                      The EDAH standard
                    </p>

                    <p className="mt-1 text-xl font-medium tracking-tight text-white">
                      A ride to make you smile.
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#082258] shadow-lg">
                    <ArrowUpRight size={20} />
                  </div>

                </div>

              </div>

              <div className="float-card absolute -bottom-7 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 text-[#071d49] shadow-2xl shadow-[#00163d]/25 sm:-left-9">

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f2ff] text-[#2674dc]">
                  <ShieldCheck size={21} />
                </span>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6f82a4]">
                    Every journey
                  </p>

                  <p className="mt-0.5 text-sm font-bold">
                    Handled with care
                  </p>
                </div>

              </div>

              <div className="absolute -right-2 top-10 rounded-2xl border border-white/50 bg-white/90 p-4 text-[#071d49] shadow-xl backdrop-blur-md sm:-right-8">

                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#31c89b]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5a7097]">
                    Live now
                  </span>
                </div>

                <p className="text-sm font-bold">
                  Your driver is nearby
                </p>

                <div className="mt-3 h-1.5 w-32 overflow-hidden rounded-full bg-[#e3ebf7]">
                  <div className="h-full w-4/5 rounded-full bg-[#3e82ef]" />
                </div>

              </div>

            </div>

          </div>

        </div>

        <div
          className="absolute bottom-0 left-0 h-10 w-full bg-[#f7faff]"
          style={{ clipPath: 'ellipse(58% 70% at 50% 100%)' }}
        />

      </section>

      {/* WHY EDAH AND SERVICES */}

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">

        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">

          <div>
            <p className="eyebrow">Why EDAH</p>

            <h2 className="section-title mt-4 max-w-sm">
              The good kind of <em>different.</em>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-[#d9e4f3] pt-7 sm:grid-cols-4">

            {[
              ['10k+', 'happy customers'],
              ['2', 'countries covered'],
              ['24/7', 'support available'],
              ['4.9/5', 'customer rating'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-3xl font-semibold tracking-[-0.05em] text-[#0d4bb3]">
                  {value}
                </p>

                <p className="mt-2 max-w-[100px] text-xs leading-5 text-[#6f82a4]">
                  {label}
                </p>
              </div>
            ))}

          </div>

        </div>

        <div id="services" className="mt-20 grid gap-10 lg:grid-cols-3 lg:gap-12">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (
              <Reveal
                key={service.title}
                delay={index * 120}
                className={index === 1 ? '' : 'lg:mt-10'}
              >

                <button
                  onClick={() => setActiveService(index)}
                  className={`service-card group relative min-h-[420px] w-full overflow-hidden rounded-[26px] text-left transition-all duration-500 ${
                    activeService === index ? 'lg:-translate-y-3' : ''
                  }`}
                >

                  <img
                    src={service.image}
                    alt={service.title}
                    className="reveal-image absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061d4d]/95 via-[#061d4d]/20 to-transparent" />

                  <div className="relative flex h-full flex-col justify-between p-7 text-white">

                    <div className="flex items-start justify-between">

                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md">
                        <Icon size={21} />
                      </span>

                      <span className="font-mono text-xs text-white/65">
                        {service.number}
                      </span>

                    </div>

                    <div>

                      <h3 className="text-2xl font-semibold tracking-tight">
                        {service.title}
                      </h3>

                      <p className="mt-2 max-w-xs text-sm leading-6 text-white/70">
                        {service.description}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#83b2ff]">
                        Explore service
                        <ChevronRight
                          size={15}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>

                    </div>

                  </div>

                </button>

              </Reveal>
            );

          })}

        </div>

      </section>

      {/* OUR STORY */}

      <section id="story" className="bg-[#eaf2fb]">

        <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">

          <Reveal className="relative order-2 lg:order-1">

            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full border border-[#8fb8eb]" />

            <div className="absolute -bottom-7 -right-5 h-28 w-28 rounded-full bg-[#c6dcf7]" />

            <div className="relative mx-auto max-w-[490px] overflow-hidden rounded-[28px] bg-white p-3 shadow-xl shadow-[#6284ad]/10">

              <img
                src={asset('14.55.13')}
                alt="EDAH customer on the move"
                className="reveal-image aspect-[0.95] w-full rounded-[21px] object-cover"
              />

              <div className="absolute bottom-7 left-7 rounded-xl bg-[#061d4d] px-4 py-3 text-white shadow-lg">

                <p className="text-[10px] uppercase tracking-[0.14em] text-white/60">
                  Since 2021
                </p>

                <p className="mt-1 text-sm font-semibold">
                  Built for your everyday
                </p>

              </div>

            </div>

          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={140}>

            <p className="eyebrow">Our promise</p>

            <h2 className="section-title mt-4 max-w-lg">
              More than a trip.
              <br />
              <em>Peace of mind.</em>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-[#5e7295]">
              EDAH was created around a simple belief: getting from here to there
              should feel like the easiest part of your day. We pair thoughtful
              technology with real human care to keep Africa moving.
            </p>

            <div className="mt-8 space-y-4">

              {[
                'Verified partners you can trust',
                'Transparent pricing, always',
                'Support when you need it',
              ].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm font-semibold">

                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d4e8ff] text-[#1e6ada]">
                    <Check size={14} strokeWidth={3} />
                  </span>

                  {item}

                </div>
              ))}

            </div>

            <button
              onClick={() => scrollTo('contact')}
              className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#0b51bd] transition-colors hover:text-[#061d4d]"
            >
              Get to know EDAH <ArrowRight size={17} />
            </button>

          </Reveal>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">

        <Reveal className="text-center">

          <p className="eyebrow">Simple by design</p>

          <h2 className="section-title mx-auto mt-4 max-w-lg">
            From request to <em>arrival.</em>
          </h2>

          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-[#6d80a0]">
            Every detail is designed to give you less to worry about and more time
            for what matters.
          </p>

        </Reveal>

        <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-8">

          {steps.map(([number, title, description], index) => (

            <Reveal
              key={number}
              delay={index * 120}
              className="relative text-center md:text-left"
            >

              <div className="mb-6 flex items-center gap-4 md:block">

                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0b4bb3] font-mono text-xs font-bold text-white shadow-lg shadow-[#0b4bb3]/20">
                  {number}
                </span>

                {index < 2 && (
                  <span className="hidden h-px flex-1 bg-[#cfdded] md:absolute md:left-16 md:right-0 md:top-6 md:block" />
                )}

              </div>

              <h3 className="text-xl font-semibold tracking-tight">
                {title}
              </h3>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#7183a1] md:mx-0">
                {description}
              </p>

            </Reveal>

          ))}

        </div>

      </section>

      {/* CONTACT */}

      <section id="contact" className="bg-[#061d4d] text-white">

        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-28">

          <Reveal>

            <p className="eyebrow text-[#79aaff]">
              Start a conversation
            </p>

            <h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              Ready when
              <br />
              <span className="text-[#5b99ff]">you are.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-6 text-white/60">
              Have a question, need a ride, or want to move a package? Our team
              is close by.
            </p>

            <div className="mt-9 space-y-4">

              <a
                href="tel:+2348142320033"
                className="flex items-center gap-4 text-sm transition-colors hover:text-[#80b1ff]"
              >

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Phone size={17} />
                </span>

                <span>
                  <small className="block text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Nigeria
                  </small>
                  +234 814 232 0033
                </span>

              </a>

              <a
                href="tel:+233545842310"
                className="flex items-center gap-4 text-sm transition-colors hover:text-[#80b1ff]"
              >

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Phone size={17} />
                </span>

                <span>
                  <small className="block text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Ghana
                  </small>
                  +233 545 842 310
                </span>

              </a>

              <a
                href="mailto:hello@edahlogistics.com"
                className="flex items-center gap-4 text-sm transition-colors hover:text-[#80b1ff]"
              >

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Mail size={17} />
                </span>

                hello@edahlogistics.com

              </a>

            </div>

          </Reveal>

          <Reveal delay={140}>

            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] bg-white p-6 text-[#071d49] shadow-2xl shadow-black/20 sm:p-8"
            >

              {formSent ? (

                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">

                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e2f8ef] text-[#1ca875]">
                    <Check size={26} />
                  </span>

                  <h3 className="mt-5 text-2xl font-semibold">
                    Message received.
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#7183a1]">
                    Thank you for reaching out. The EDAH team will be in touch shortly.
                  </p>

                  <button
                    type="button"
                    onClick={() => setFormSent(false)}
                    className="mt-7 text-sm font-bold text-[#0b51bd]"
                  >
                    Send another message
                  </button>

                </div>

              ) : (

                <>

                  <div className="mb-7 flex items-center justify-between">

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6c82a4]">
                        Hello there
                      </p>

                      <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                        How can we help?
                      </h3>
                    </div>

                    <Sparkles className="text-[#3e82ef]" size={24} />

                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">

                    <label className="field-label">
                      Your name
                      <input
                        required
                        name="name"
                        placeholder="e.g. Alex Morgan"
                      />
                    </label>

                    <label className="field-label">
                      Phone number
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="+234 ..."
                      />
                    </label>

                  </div>

                  <label className="field-label mt-4">
                    What do you need?

                    <select name="service" defaultValue="">
                      <option value="" disabled>
                        Select a service
                      </option>

                      <option>Book a city ride</option>
                      <option>Send a package</option>
                      <option>Business logistics</option>
                    </select>

                  </label>

                  <label className="field-label mt-4">
                    Message

                    <textarea
                      required
                      name="message"
                      rows={3}
                      placeholder="Tell us a little about your request..."
                    />

                  </label>

                  <button
                    type="submit"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b4bb3] py-4 text-sm font-bold text-white transition-all hover:bg-[#073887] hover:shadow-lg hover:shadow-[#0b4bb3]/20"
                  >
                    Send request <ArrowRight size={16} />
                  </button>

                </>

              )}

            </form>

          </Reveal>

        </div>

        {/* FOOTER */}

        <footer className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-white/10 px-6 py-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between lg:px-10">

          <p>© 2024 EDAH Logistics. Moving with purpose.</p>

          <div className="flex items-center gap-5">

            <a
              href="#top"
              className="transition-colors hover:text-white"
            >
              Back to top
            </a>

            <a
              href="#top"
              aria-label="EDAH on Instagram"
              className="transition-colors hover:text-white"
            >
              <Instagram size={16} />
            </a>

            <a
              href="#top"
              aria-label="EDAH on LinkedIn"
              className="transition-colors hover:text-white"
            >
              <Linkedin size={16} />
            </a>

          </div>

        </footer>

      </section>

    </main>
  );
}

export default App;
