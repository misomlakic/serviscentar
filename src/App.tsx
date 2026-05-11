import { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, CalendarDays, MapPin, CheckCircle2, 
  Wrench, ShieldCheck, Car, Star, Clock, Handshake,
  Settings, Disc, Search, Activity, Mail, ArrowRight, AlertCircle,
  ChevronLeft, ChevronRight
} from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    text: "Odličan servis, veoma profesionalni. Brzo su pronašli kvar kojeg ostali nisu mogli. Cijene su fer, a odnos prema klijentu vrhunski. Definitivno moja preporuka svima!",
    author: "Adnan S.",
    role: "Lokalni vodič",
    initial: "A"
  },
  {
    id: 2,
    text: "Sve pohvale za ekipu! Promijenili su mi gume i uradili mali servis brže nego što smo dogovorili. Vrlo su susretljivi i znaju šta rade.",
    author: "Tarik M.",
    role: "Lokalni vodič",
    initial: "T"
  },
  {
    id: 3,
    text: "Godinama održavam auto kod njih. Nikad nisam imao problem nakon njihovog popravka. Vjerujem im 100%.",
    author: "Edin B.",
    role: "Klijent",
    initial: "E"
  },
  {
    id: 4,
    text: "Najbolji odnos cijene i kvaliteta u Sarajevu. Majstori su kulturni, sve objasne prije nego što počnu raditi.",
    author: "Jasmin K.",
    role: "Lokalni vodič",
    initial: "J"
  },
  {
    id: 5,
    text: "Izvrsna dijagnostika. Imao sam problem sa elektronikom, riješili su ga u rekordnom roku. Svaka čast!",
    author: "Semir L.",
    role: "Klijent",
    initial: "S"
  },
  {
    id: 6,
    text: "Čisto, uredno i profesionalno. Poštuju dogovoreno vrijeme što mi je jako bitno zbog posla. Topla preporuka.",
    author: "Lejla H.",
    role: "Klijent",
    initial: "L"
  },
  {
    id: 7,
    text: "Profesionalci u svom poslu! Brz dogovor, jasna komunikacija i vrhunski odrađen posao. Nema skrivenih troškova.",
    author: "Haris D.",
    role: "Lokalni vodič",
    initial: "H"
  },
  {
    id: 8,
    text: "Redovan servis i priprema za tehnički odrađeni bez greške. Auto radi kao sat. Hvala ekipi!",
    author: "Mirza P.",
    role: "Klijent",
    initial: "M"
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const nextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-24 md:pb-0">
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md py-3 shadow-sm border-slate-100' 
            : 'bg-white py-5 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-display font-bold text-2xl tracking-tight text-brand-blue">
              Servis Centar
            </span>
            <span className="font-medium text-xs tracking-widest text-slate-500 uppercase">
              Sarajevo
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('o-nama')} className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors">O nama</button>
            <button onClick={() => scrollToSection('zasto-mi')} className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors">Zašto mi?</button>
            <button onClick={() => scrollToSection('usluge')} className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors">Usluge</button>
            <button onClick={() => scrollToSection('recenzije')} className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors">Recenzije</button>
          </nav>

          {/* Desktop Contact */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex flex-col items-end mr-4">
              <span className="text-xs text-slate-500 font-medium">Nazovite nas</span>
              <a href="tel:033451070" className="font-display font-semibold text-brand-dark hover:text-brand-blue transition-colors">033 451 070</a>
            </div>
            <button 
              onClick={() => scrollToSection('kontakt')}
              className="bg-brand-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-accent transition-colors shadow-sm"
            >
              Zakaži termin
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl py-6 px-6 flex flex-col space-y-6 md:hidden">
            <button onClick={() => scrollToSection('o-nama')} className="text-left text-lg font-medium text-slate-800">O nama</button>
            <button onClick={() => scrollToSection('zasto-mi')} className="text-left text-lg font-medium text-slate-800">Zašto mi?</button>
            <button onClick={() => scrollToSection('usluge')} className="text-left text-lg font-medium text-slate-800">Usluge</button>
            <button onClick={() => scrollToSection('recenzije')} className="text-left text-lg font-medium text-slate-800">Recenzije</button>
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
              <a href="tel:033451070" className="flex items-center gap-3 text-brand-blue font-semibold text-lg">
                <Phone size={20} /> 033 451 070
              </a>
              <button 
                onClick={() => scrollToSection('kontakt')}
                className="bg-brand-blue text-white px-6 py-3 rounded-lg text-base font-semibold w-full flex justify-center"
              >
                Zakaži termin
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-brand-dark">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80" 
            alt="Autoservis" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-blue/20 border border-brand-blue/30 text-blue-200 text-sm font-medium mb-6 backdrop-blur-sm">
              <CheckCircle2 size={16} /> Autoservis i dijagnostika za sva vozila
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1] mb-6">
              Profesionalan autoservis za vozače koji žele <span className="text-blue-400">sigurnost</span> i <span className="text-blue-400">kvalitetu</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
              Od redovnog održavanja do složenijih kvarova — Servis Centar Sarajevo poznat je po stručnosti, korektnom odnosu i usluzi kojoj se klijenti vraćaju.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={() => scrollToSection('kontakt')}
                className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center justify-center gap-2 group"
              >
                <CalendarDays size={20} className="group-hover:scale-110 transition-transform" /> Zakaži termin
              </button>
              <a 
                href="tel:033451070" 
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors backdrop-blur-sm flex items-center justify-center gap-2"
              >
                <Phone size={20} /> Nazovi odmah
              </a>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-400" /> Džemala Bijedića 197b
              </div>
              <div className="flex items-center gap-2">
                <Star size={16} className="text-yellow-400 fill-yellow-400" /> Skoro 200 recenzija
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="o-nama" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1549317661-bd32c8ce0be2?auto=format&fit=crop&q=80" 
                  alt="Mehaničar u radionici" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge Overlay */}
              <div className="absolute -bottom-6 -right-6 md:bottom-12 md:-right-12 bg-brand-dark text-white p-6 rounded-2xl shadow-xl max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="font-bold text-lg">4.8</span>
                </div>
                <p className="text-sm text-slate-300 font-medium">Ocjena bazirana na skoro 200 pozitivnih Google recenzija.</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-6">
                Autoservis koji gradi <span className="text-brand-blue">povjerenje</span>
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p className="font-medium text-slate-800 text-xl">
                  Servis Centar Sarajevo nije samo mjesto gdje popravljate automobil. Mi vjerujemo da kvalitetan autoservis počinje iskrenim odnosom prema klijentu.
                </p>
                <p>
                  Godinama pružamo profesionalne mehaničarske, dijagnostičke i vulkanizerske usluge vozačima iz Sarajeva i okolice. Naša najveća preporuka nisu reklame nego zadovoljni klijenti.
                </p>
                <div className="bg-slate-50 border border-slate-100 p-6 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-brand-blue"></div>
                  <p className="font-medium text-brand-dark">
                    Naš cilj je jednostavan: da svaki klijent dobije kvalitetnu uslugu, pošten savjet i sigurno vozilo.
                  </p>
                </div>
              </div>
              
              <div className="mt-10">
                <button onClick={() => scrollToSection('kontakt')} className="inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-accent transition-colors group">
                  Saznajte više o nama <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="zasto-mi" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-4">
              Zašto klijenti biraju <br className="hidden sm:block" />Servis Centar Sarajevo?
            </h2>
            <p className="text-lg text-slate-600">
              Naš pristup poslu izdvaja nas od drugih. Fokusirani smo na dugoročno povjerenje i visok kvalitet usluge.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: "Profesionalan pristup",
                desc: "Svako vozilo tretiramo ozbiljno i odgovorno, bez improvizacije i površnih rješenja."
              },
              {
                icon: Search,
                title: "Dijagnostika i stručnost",
                desc: "Koristimo modernu dijagnostiku i iskustvo kako bismo brzo pronašli i riješili problem."
              },
              {
                icon: ShieldCheck,
                title: "Korektan odnos",
                desc: "Transparentna komunikacija i pošten odnos prema klijentima su nam prioritet."
              },
              {
                icon: Clock,
                title: "Brza usluga",
                desc: "Znamo koliko vam je automobil važan u svakodnevnom životu, zato radimo efikasno i organizirano."
              },
              {
                icon: Star,
                title: "Povjerenje klijenata",
                desc: "Skoro 200 pozitivnih Google recenzija govori više od bilo koje reklame."
              },
              {
                icon: Car,
                title: "Servis za sva vozila",
                desc: "Radimo servis i održavanje za različite marke i modele automobila."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgba(0,0,0,0.06)] transition-shadow border border-slate-100">
                <div className="w-14 h-14 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center mb-6">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold font-display text-brand-dark mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="usluge" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-6">
                Naše usluge
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                Pružamo kompletnu uslugu održavanja vašeg vozila na jednom mjestu. Naši majstori posjeduju potrebno znanje i alate.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Mali i veliki servis",
                  "Auto dijagnostika",
                  "Mehaničarske usluge",
                  "Vulkanizerske usluge",
                  "Zamjena i balansiranje guma",
                  "Pregled i održavanje vozila",
                  "Servis kočionog sistema",
                  "Servis ovjesa i trapa",
                  "Priprema vozila za tehnički pregled",
                  "Redovno održavanje vozila"
                ].map((service, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={24} className="text-blue-500 shrink-0" />
                    <span className="text-slate-700 font-medium">{service}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-200">
                 <h4 className="font-bold text-brand-dark mb-2 flex items-center gap-2">
                   <AlertCircle size={20} className="text-brand-blue" />
                   Niste sigurni šta vašem autu treba?
                 </h4>
                 <p className="text-slate-600 mb-4 text-sm">
                   Zakažite preventivni pregled i mi ćemo utvrditi stanje vozila prije bilo kakvih radova.
                 </p>
                 <a href="tel:033451070" className="text-brand-blue font-semibold hover:underline">
                   Pozovite za savjet
                 </a>
              </div>
            </div>

            <div className="lg:pl-10 grid grid-cols-2 gap-4 h-full content-center">
               <div className="space-y-4 pt-10">
                 <img src="https://images.unsplash.com/photo-1503375895413-a4421ed25e4c?auto=format&fit=crop&q=80" alt="Servis" referrerPolicy="no-referrer" className="w-full h-48 object-cover rounded-2xl shadow-sm" />
                 <img src="https://images.unsplash.com/photo-1621570169561-12a87dcb46a9?auto=format&fit=crop&q=80" alt="Dijagnostika" referrerPolicy="no-referrer" className="w-full h-64 object-cover rounded-2xl shadow-sm" />
               </div>
               <div className="space-y-4">
                 <img src="https://images.unsplash.com/photo-1548682851-9fbcdbc645f5?auto=format&fit=crop&q=80" alt="Vulkanizer" referrerPolicy="no-referrer" className="w-full h-64 object-cover rounded-2xl shadow-sm" />
                 <img src="https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80" alt="Motor" referrerPolicy="no-referrer" className="w-full h-48 object-cover rounded-2xl shadow-sm" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section id="recenzije" className="py-24 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-blue-900/40 via-brand-dark to-brand-dark"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white font-medium mb-6">
                <img src={`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="%234285F4" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"/></svg>`} className="w-5 h-5" alt="Google" />
                Google Recenzije
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
                Šta naši klijenti <br className="hidden md:block" />kažu o nama
              </h2>
              <p className="text-blue-100/80 text-lg mb-8 leading-relaxed max-w-xl mx-auto md:mx-0">
                Ocjena <strong className="text-yellow-400 text-xl mx-1">4.8</strong> na Googleu rezultat je dugogodišnjeg kvalitetnog rada i odnosa prema klijentima.
              </p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-8">
                {[
                  "Ljubaznost", "Profesionalna usluga", "Korektan odnos",
                  "Brzo rješavanje problema", "Kvalitet", "Povjerenje"
                ].map((tag, idx) => (
                  <span key={idx} className="block px-4 py-2 rounded-lg bg-blue-900/30 border border-blue-500/20 text-blue-100 text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full max-w-md relative">
              <div className="bg-white rounded-2xl p-8 text-brand-dark shadow-2xl relative min-h-[300px] flex flex-col">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg">
                  <Star size={24} className="fill-white" />
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 font-medium italic mb-6 leading-relaxed flex-1">
                  "{REVIEWS[activeReviewIndex].text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold uppercase">
                    {REVIEWS[activeReviewIndex].initial}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">{REVIEWS[activeReviewIndex].author}</h5>
                    <span className="text-xs text-slate-500">{REVIEWS[activeReviewIndex].role}</span>
                  </div>
                </div>
              </div>
              
              {/* Slider Controls */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <button 
                  onClick={prevReview}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-blue border border-white/20 flex items-center justify-center text-white transition-colors"
                  aria-label="Prethodna recenzija"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                  {REVIEWS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveReviewIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        idx === activeReviewIndex ? 'bg-blue-400' : 'bg-white/20 hover:bg-white/40'
                      }`}
                      aria-label={`Prikaži recenziju ${idx + 1}`}
                    />
                  ))}
                </div>
                <button 
                  onClick={nextReview}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-blue border border-white/20 flex items-center justify-center text-white transition-colors"
                  aria-label="Sljedeća recenzija"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="kontakt" className="py-24 bg-blue-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-dark mb-6">
            Trebate pouzdan autoservis u Sarajevu?
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Kontaktirajte nas i zakažite termin već danas. Vaše vozilo je u sigurnim rukama.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="tel:033451070" 
              className="bg-brand-blue hover:bg-brand-accent text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Phone size={22} className="animate-pulse" /> Nazovi odmah
            </a>
            <a 
              href="mailto:info@serviscentar.ba" 
              className="bg-white hover:bg-slate-50 border-2 border-brand-blue/20 text-brand-dark px-8 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center justify-center gap-2"
            >
              <Mail size={22} className="text-brand-blue" /> Pošalji upit
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-slate-400 py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="lg:col-span-1">
              <h3 className="font-display font-bold text-xl text-white mb-6">
                Servis Centar Sarajevo
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Vaš pouzdan partner za sigurnu i udobnu vožnju. Kvalitet, stručnost i povjerenje na prvom mjestu.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Kontakt</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-blue-400 shrink-0 mt-0.5" />
                  <span>Džemala Bijedića 197b<br />71000 Sarajevo</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-blue-400 shrink-0" />
                  <a href="tel:033451070" className="hover:text-white transition-colors">033 451 070</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Radno vrijeme</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Clock size={20} className="text-blue-400 shrink-0" />
                  <div>
                    <span className="block text-white">Ponedjeljak – Subota</span>
                    <span className="text-sm">08:00 – 18:30</span>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <X size={20} className="text-slate-500 shrink-0" />
                  <span>Nedjelja zatvoreno</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Brzi linkovi</h4>
              <ul className="space-y-3 flex flex-col items-start">
                <li><button onClick={() => scrollToSection('o-nama')} className="hover:text-white transition-colors">O nama</button></li>
                <li><button onClick={() => scrollToSection('usluge')} className="hover:text-white transition-colors">Naše usluge</button></li>
                <li><button onClick={() => scrollToSection('recenzije')} className="hover:text-white transition-colors">Iskustva klijenata</button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© {new Date().getFullYear()} Servis Centar Sarajevo. Sva prava zadržana.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky FAB */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 md:hidden z-50 flex items-center justify-center shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <a 
          href="tel:033451070" 
          className="flex items-center justify-center w-full bg-brand-blue text-white py-3.5 rounded-xl font-semibold text-lg gap-2 shadow-lg hover:bg-brand-accent transition-colors"
        >
          <Phone className="w-5 h-5 animate-pulse" />
          Nazovi: 033 451 070
        </a>
      </div>
    </div>
  );
}
