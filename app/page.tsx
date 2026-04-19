"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Scissors,
  ChevronRight,
  Menu,
  Star,
  MapPin,
  Clock,
  Phone,
  Moon,
  Sun,
  Check,
} from "lucide-react";

const services = [
  {
    title: { en: "Classic Haircut", fr: "Coupe Classique" },
    price: "20 DT",
    desc: {
      en: "Clean, precise cuts tailored to your face shape, style, and daily routine.",
      fr: "Des coupes nettes et précises adaptées à la forme du visage, au style et au quotidien.",
    },
  },
  {
    title: { en: "Beard Trim", fr: "Taille de Barbe" },
    price: "15 DT",
    desc: {
      en: "Sharp beard shaping with detailed finishing for a refined premium look.",
      fr: "Une barbe parfaitement sculptée avec des finitions soignées pour un rendu premium.",
    },
  },
  {
    title: { en: "Hair + Beard Combo", fr: "Pack Cheveux + Barbe" },
    price: "35 DT",
    desc: {
      en: "The complete grooming package for clients who want the full experience.",
      fr: "Le pack complet pour les clients qui veulent une expérience de grooming totale.",
    },
  },
  {
    title: { en: "Facial Care", fr: "Soin du Visage" },
    price: "20 DT",
    desc: {
      en: "A refreshing treatment that leaves skin clean, smooth, and presentation-ready.",
      fr: "Un soin rafraîchissant qui laisse la peau propre, lisse et impeccable.",
    },
  },
];

const barbers = [
  {
    name: "Adam Khelifi",
    role: { en: "Fade Specialist", fr: "Spécialiste des fades" },
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Youssef Trabelsi",
    role: { en: "Beard Expert", fr: "Expert barbe" },
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Skander Jebali",
    role: { en: "Classic Cuts", fr: "Coupes classiques" },
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Hamza Ben Salah",
    role: { en: "Styling Artist", fr: "Artiste du styling" },
    image:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Rayen Mzoughi",
    role: { en: "Premium Grooming", fr: "Grooming premium" },
    image:
      "https://images.unsplash.com/photo-1506795660185-11b4a1f49660?auto=format&fit=crop&w=900&q=80",
  },
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=80",
    alt: "Close-up barber fade",
  },
  {
    src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=80",
    alt: "Barber cutting client hair",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80",
    alt: "Premium grooming setup",
  },
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
    alt: "Barbershop chair and styling space",
  },
];

const testimonials = [
  {
    name: "Amine B.",
    text: {
      en: "Best barber experience I’ve had. Clean shop, sharp fade, and the whole vibe feels premium.",
      fr: "La meilleure expérience barbier que j’ai eue. Salon propre, fade impeccable et ambiance premium.",
    },
  },
  {
    name: "Yassine K.",
    text: {
      en: "The service is professional, the atmosphere is classy, and the results are always sharp.",
      fr: "Le service est professionnel, l’ambiance est élégante et le résultat est toujours net.",
    },
  },
  {
    name: "Mohamed S.",
    text: {
      en: "Exactly the kind of modern barbershop experience you want when you care about style.",
      fr: "Exactement le type d’expérience moderne qu’on recherche quand on tient à son style.",
    },
  },
];

const stats = [
  { value: "1K+", en: "Happy Clients", fr: "Clients satisfaits" },
  { value: "4.9", en: "Average Rating", fr: "Note moyenne" },
  { value: "24/7", en: "Online Booking", fr: "Réservation en ligne" },
];

const copy = {
  en: {
    premiumStudio: "Premium Studio",
    navServices: "Services",
    navGallery: "Gallery",
    navReviews: "Reviews",
    navContact: "Contact",
    callNow: "Call Now",
    bookNow: "Book Now",
    premiumExperience: "Premium Barber Experience",
    heroTitle1: "Sharp cuts. Clean style.",
    heroTitle2: "Luxury feel.",
    heroText:
      "A modern barber website designed to turn visitors into clients with strong branding, premium visuals, and a clear booking-first experience.",
    bookAppointment: "Book Appointment",
    viewServices: "View Services",
    nowBooking: "Now booking",
    freshFade: "Fresh Fade Package",
    freshFadeText:
      "Haircut, beard lineup, styling finish, and a complete premium customer experience.",
    location: "Sousse, Tunisia",
    hours: "Mon - Sat / 10:30 - 20:00",
    phone: "+216 27 740 397",
    topRated: "Top-rated local barber studio",
    servicesKicker: "Services",
    servicesTitle: "Grooming made premium",
    servicesText:
      "Clear pricing, strong presentation, and a polished design that makes the barbershop look more valuable.",
    bookService: "Book service",
    galleryKicker: "Gallery",
    galleryTitle: "Cuts that speak for themselves",
    reviewsKicker: "Testimonials",
    reviewsTitle: "Clients keep coming back",
    chooseBarberKicker: "Choose your barber",
    chooseBarberTitle: "Pick the style expert you trust",
    chooseBarberText:
      "Give clients a more personal booking experience by letting them choose their preferred barber before confirming the appointment.",
    chooseBarber: "Choose Barber",
    selected: "Selected",
    bookingKicker: "Book your visit",
    bookingTitle: "Ready for your next look?",
    bookingText:
      "Replace this section later with a real booking form, WhatsApp CTA, Calendly, or your own backend reservation system.",
    selectedBarber: "Selected barber",
    chooseFirst: "Choose a barber first",
    chooseFirstText:
      "The booking form becomes available only after the client selects a barber.",
    yourName: "Your name",
    phoneNumber: "Phone number",
    preferredService: "Preferred service",
    message: "Message",
    sendBooking: "Send Booking Request",
    whyTitle: "Why this layout works",
    why1: "Strong premium visual identity for barbershop branding",
    why2: "Immediate booking CTA above the fold",
    why3: "Services and prices presented clearly",
    why4: "Gallery creates trust and visual proof",
    why5: "Testimonials improve conversion",
    why6: "Easy to connect later to backend or WhatsApp",
    rights: "© 2026 Bo7 Barber. All rights reserved.",
    instagram: "Instagram",
    facebook: "Facebook",
    dark: "Dark",
    light: "Light",
    english: "EN",
    french: "FR",
  },
  fr: {
    premiumStudio: "Studio Premium",
    navServices: "Services",
    navGallery: "Galerie",
    navReviews: "Avis",
    navContact: "Contact",
    callNow: "Appeler",
    bookNow: "Réserver",
    premiumExperience: "Expérience Barbier Premium",
    heroTitle1: "Coupes nettes. Style propre.",
    heroTitle2: "Sensation luxe.",
    heroText:
      "Un site de barbier moderne conçu pour transformer les visiteurs en clients grâce à un branding fort, des visuels premium et une expérience pensée pour la réservation.",
    bookAppointment: "Prendre rendez-vous",
    viewServices: "Voir les services",
    nowBooking: "Réservation ouverte",
    freshFade: "Pack Fresh Fade",
    freshFadeText:
      "Coupe, contours barbe, finition coiffante et une expérience client premium complète.",
    location: "Sousse, Tunisie",
    hours: "Lun - Sam / 10:30 - 20:00",
    phone: "+216 27 740 397",
    topRated: "Barbier local très bien noté",
    servicesKicker: "Services",
    servicesTitle: "Le grooming en version premium",
    servicesText:
      "Des prix clairs, une belle présentation et un design soigné qui donnent plus de valeur au salon.",
    bookService: "Réserver ce service",
    galleryKicker: "Galerie",
    galleryTitle: "Des coupes qui parlent d’elles-mêmes",
    reviewsKicker: "Témoignages",
    reviewsTitle: "Les clients reviennent toujours",
    chooseBarberKicker: "Choisissez votre barbier",
    chooseBarberTitle: "Choisissez l’expert de style qui vous inspire confiance",
    chooseBarberText:
      "Offrez une expérience plus personnelle en laissant le client choisir son barbier avant de confirmer le rendez-vous.",
    chooseBarber: "Choisir ce barbier",
    selected: "Sélectionné",
    bookingKicker: "Réservez votre visite",
    bookingTitle: "Prêt pour votre prochain look ?",
    bookingText:
      "Remplacez cette section plus tard par un vrai formulaire de réservation, un bouton WhatsApp, Calendly ou votre propre système backend.",
    selectedBarber: "Barbier sélectionné",
    chooseFirst: "Choisissez d’abord un barbier",
    chooseFirstText:
      "Le formulaire de réservation devient disponible uniquement après la sélection d’un barbier.",
    yourName: "Votre nom",
    phoneNumber: "Numéro de téléphone",
    preferredService: "Service souhaité",
    message: "Message",
    sendBooking: "Envoyer la demande",
    whyTitle: "Pourquoi cette mise en page fonctionne",
    why1: "Une identité visuelle premium pour la marque du barbier",
    why2: "Un appel à l’action de réservation visible dès le départ",
    why3: "Des services et prix présentés clairement",
    why4: "La galerie apporte de la preuve visuelle et de la confiance",
    why5: "Les témoignages améliorent la conversion",
    why6: "Facile à connecter plus tard à un backend ou à WhatsApp",
    rights: "© 2026 Firas Barber. Tous droits réservés.",
    instagram: "Instagram",
    facebook: "Facebook",
    dark: "Sombre",
    light: "Clair",
    english: "EN",
    french: "FR",
  },
};

export default function BarberLandingPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [language, setLanguage] = useState<"en" | "fr">("en");
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);

  useEffect(() => {
    if (!selectedBarber) return;
    const bookingSection = document.getElementById("contact");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedBarber]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("barber-theme");
    const savedLang = localStorage.getItem("barber-language") as "en" | "fr" | null;
    if (savedTheme === "dark") setDarkMode(true);
    if (savedLang === "fr" || savedLang === "en") setLanguage(savedLang);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("barber-theme", darkMode ? "dark" : "light");
    localStorage.setItem("barber-language", language);
  }, [darkMode, language, mounted]);

  const t = copy[language];

  const theme = {
    page: darkMode ? "bg-neutral-950 text-white" : "bg-white text-neutral-950",
    header: darkMode ? "border-white/10 bg-black/60" : "border-black/10 bg-white/80",
    navText: darkMode
      ? "text-sm text-white/75 transition hover:text-white"
      : "text-sm text-neutral-600 transition hover:text-neutral-950",
    heroGlow: darkMode
      ? "absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_25%),radial-gradient(circle_at_left,rgba(255,255,255,0.06),transparent_20%)]"
      : "absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_25%),radial-gradient(circle_at_left,rgba(0,0,0,0.05),transparent_20%)]",
    muted: darkMode ? "text-white/70" : "text-neutral-600",
    softText: darkMode ? "text-white/65" : "text-neutral-600",
    card: darkMode
      ? "border-white/10 bg-white/5 text-white"
      : "border-black/10 bg-white text-neutral-950 shadow-sm",
    strip: darkMode ? "border-white/10 bg-white/[0.03]" : "border-black/10 bg-neutral-50",
    stripCard: darkMode
      ? "border-white/10 bg-black/20 text-white"
      : "border-black/10 bg-white text-neutral-950",
    outlineButton: darkMode
      ? "border-white/15 bg-transparent text-white hover:bg-white/5 hover:text-white"
      : "border-black/10 bg-transparent text-neutral-950 hover:bg-black/5 hover:text-neutral-950",
    footer: darkMode ? "border-white/10 bg-black/40" : "border-black/10 bg-neutral-50",
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f3f1ec] px-2 py-6 text-black sm:px-3 md:px-4">
      <header className={`sticky top-0 z-50 border-b backdrop-blur-xl ${theme.header}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-4 sm:px-4 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-2">
              <Scissors className="h-5 w-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs uppercase tracking-[0.25em] text-amber-300 sm:tracking-[0.35em]">
                {t.premiumStudio}
              </p>
              <h1 className="truncate text-base font-semibold sm:text-lg">Bo7 Barber</h1>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#services" className={theme.navText}>
              {t.navServices}
            </a>
            <a href="#gallery" className={theme.navText}>
              {t.navGallery}
            </a>
            <a href="#reviews" className={theme.navText}>
              {t.navReviews}
            </a>
            <a href="#contact" className={theme.navText}>
              {t.navContact}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLanguage(language === "en" ? "fr" : "en")}
              className={`rounded-full border px-3 py-2 text-sm transition ${theme.outlineButton}`}
              aria-label="Toggle language"
            >
              {language === "en" ? t.french : t.english}
            </button>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition sm:px-4 ${theme.outlineButton}`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="hidden sm:inline">{darkMode ? t.light : t.dark}</span>
            </button>

            <Button variant="outline" className={`hidden md:inline-flex ${theme.outlineButton}`}>
              {t.callNow}
            </Button>

            <Button className="hidden bg-amber-300 text-black hover:bg-amber-200 sm:inline-flex">
              {t.bookNow}
            </Button>

            <button className={`rounded-full border p-2 md:hidden ${theme.outlineButton}`}>
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className={theme.heroGlow} />

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-3 py-14 sm:px-4 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-28">
          <div className="relative z-10 min-w-0">
            <p className="mb-4 inline-flex max-w-full rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-amber-300 sm:tracking-[0.35em]">
              {t.premiumExperience}
            </p>

            <h2 className="max-w-2xl break-words text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {t.heroTitle1} <span className="text-amber-300">{t.heroTitle2}</span>
            </h2>

            <p className={`mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8 ${theme.muted}`}>
              {t.heroText}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button className="w-full bg-amber-300 px-6 py-5 text-base font-semibold text-black hover:bg-amber-200 sm:w-auto sm:py-6">
                {t.bookAppointment} <ChevronRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                className={`w-full px-6 py-5 text-base sm:w-auto sm:py-6 ${theme.outlineButton}`}
              >
                {t.viewServices}
              </Button>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3 sm:gap-4">
              {stats.map((item) => (
                <Card key={item.value + item.en} className={`${theme.card} backdrop-blur-sm`}>
                  <CardContent className="p-3 sm:p-4">
                    <div className="text-xl font-bold sm:text-2xl">{item.value}</div>
                    <div className={`mt-1 text-xs sm:text-sm ${theme.softText}`}>
                      {language === "en" ? item.en : item.fr}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative z-10 min-w-0">
            <Card
              className={`overflow-hidden rounded-[1.5rem] p-2 sm:rounded-[2rem] sm:p-3 shadow-2xl shadow-black/20 ${theme.card}`}
            >
              <CardContent className="relative p-0">
                <img
                  src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1400&q=80"
                  alt="Premium barber"
                  className="h-[360px] w-full rounded-[1.25rem] object-cover sm:h-[480px] sm:rounded-[1.5rem] lg:h-[560px]"
                />

                <div
                  className={`absolute bottom-4 left-4 right-4 rounded-[1rem] border p-4 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8 sm:rounded-[1.5rem] sm:p-5 ${
                    darkMode
                      ? "border-white/10 bg-black/55 text-white"
                      : "border-white/40 bg-white/70 text-neutral-950"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.2em] text-amber-300 sm:text-sm sm:tracking-[0.25em]">
                        {t.nowBooking}
                      </p>
                      <h3 className="mt-1 truncate text-lg font-semibold sm:text-2xl">{t.freshFade}</h3>
                    </div>
                    <div className="shrink-0 rounded-full bg-amber-300 px-3 py-2 text-xs font-semibold text-black sm:px-4 sm:text-sm">
                      35 DT
                    </div>
                  </div>
                  <p className={`mt-3 text-xs sm:text-sm ${theme.muted}`}>{t.freshFadeText}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className={`border-y ${theme.strip}`}>
        <div className="mx-auto grid max-w-7xl gap-4 px-3 py-4 text-sm sm:grid-cols-2 sm:px-4 sm:py-6 lg:grid-cols-4 lg:px-8">
          <div className={`flex items-center gap-3 rounded-2xl border px-4 py-4 ${theme.stripCard}`}>
            <MapPin className="h-5 w-5 shrink-0 text-amber-300" />
            <span className="min-w-0 break-words">{t.location}</span>
          </div>
          <div className={`flex items-center gap-3 rounded-2xl border px-4 py-4 ${theme.stripCard}`}>
            <Clock className="h-5 w-5 shrink-0 text-amber-300" />
            <span className="min-w-0 break-words">{t.hours}</span>
          </div>
          <div className={`flex items-center gap-3 rounded-2xl border px-4 py-4 ${theme.stripCard}`}>
            <Phone className="h-5 w-5 shrink-0 text-amber-300" />
            <span className="min-w-0 break-words">{t.phone}</span>
          </div>
          <div className={`flex items-center gap-3 rounded-2xl border px-4 py-4 ${theme.stripCard}`}>
            <Star className="h-5 w-5 shrink-0 text-amber-300" />
            <span className="min-w-0 break-words">{t.topRated}</span>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-3 py-16 sm:px-4 lg:px-8 lg:py-24">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-300">{t.servicesKicker}</p>
            <h3 className="text-3xl font-bold sm:text-4xl md:text-5xl">{t.servicesTitle}</h3>
          </div>

          <p className={`max-w-xl ${theme.softText}`}>{t.servicesText}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <Card
              key={service.title.en}
              className={`group rounded-[1.75rem] transition duration-300 hover:-translate-y-1 hover:border-amber-300/30 ${theme.card} ${
                darkMode ? "hover:bg-white/[0.07]" : "hover:bg-amber-50"
              }`}
            >
              <CardContent className="p-6">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-300/10 text-amber-300">
                  <Scissors className="h-5 w-5" />
                </div>

                <div className="flex items-start justify-between gap-3">
                  <h4 className="min-w-0 break-words text-xl font-semibold">{service.title[language]}</h4>
                  <span className="shrink-0 rounded-full bg-amber-300 px-3 py-1 text-sm font-semibold text-black">
                    {service.price}
                  </span>
                </div>

                <p className={`mt-4 leading-7 ${theme.softText}`}>{service.desc[language]}</p>

                <button className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-300 transition group-hover:gap-3">
                  {t.bookService} <ChevronRight className="h-4 w-4" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-3 pb-16 sm:px-4 lg:px-8 lg:pb-24">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-300">{t.galleryKicker}</p>
          <h3 className="text-3xl font-bold sm:text-4xl md:text-5xl">{t.galleryTitle}</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {gallery.map((image, index) => (
            <Card
              key={image.src}
              className={`overflow-hidden rounded-[2rem] ${theme.card} ${index === 0 ? "md:row-span-2" : ""}`}
            >
              <CardContent className="p-0">
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full object-cover transition duration-500 hover:scale-105 ${
                    index === 0 ? "h-[320px] min-h-[320px] sm:min-h-[420px] md:h-full md:min-h-[540px]" : "h-[240px] sm:h-[260px]"
                  }`}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="reviews" className={darkMode ? "bg-white/[0.03] py-16 lg:py-24" : "bg-neutral-50 py-16 lg:py-24"}>
        <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-300">{t.reviewsKicker}</p>
            <h3 className="text-3xl font-bold sm:text-4xl md:text-5xl">{t.reviewsTitle}</h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className={`rounded-[1.75rem] ${theme.card}`}>
                <CardContent className="p-6">
                  <div className="mb-4 flex gap-1 text-amber-300">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className={`leading-7 ${theme.muted}`}>“{item.text[language]}”</p>
                  <p className="mt-6 font-semibold">{item.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="barbers" className="mx-auto max-w-7xl px-3 py-16 sm:px-4 lg:px-8 lg:py-24">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-300">{t.chooseBarberKicker}</p>
            <h3 className="text-3xl font-bold sm:text-4xl md:text-5xl">{t.chooseBarberTitle}</h3>
          </div>

          <p className={`max-w-xl ${theme.softText}`}>{t.chooseBarberText}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {barbers.map((barber) => {
            const isSelected = selectedBarber === barber.name;
            return (
              <Card
                key={barber.name}
                className={`overflow-hidden rounded-[1.75rem] transition duration-300 hover:-translate-y-1 ${theme.card} ${
                  isSelected ? "border-amber-300 ring-2 ring-amber-300/40" : "hover:border-amber-300/30"
                } ${darkMode ? "hover:bg-white/[0.07]" : "hover:bg-amber-50"}`}
              >
                <CardContent className="p-0">
                  <img src={barber.image} alt={barber.name} className="h-64 w-full object-cover" />
                  <div className="p-5">
                    <h4 className="break-words text-lg font-semibold">{barber.name}</h4>
                    <p className={`mt-1 text-sm ${theme.softText}`}>{barber.role[language]}</p>
                    <Button
                      onClick={() => setSelectedBarber(barber.name)}
                      className={`mt-4 w-full ${
                        isSelected ? "bg-black text-white hover:bg-black/90" : "bg-amber-300 text-black hover:bg-amber-200"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="mr-2 h-4 w-4" />
                          {t.selected}
                        </>
                      ) : (
                        t.chooseBarber
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-3 py-16 sm:px-4 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {selectedBarber ? (
            <Card
              className={`rounded-[2rem] border ${
                darkMode
                  ? "border-white/10 bg-gradient-to-br from-amber-300/15 via-white/5 to-white/5"
                  : "border-black/10 bg-gradient-to-br from-amber-100 via-white to-white"
              }`}
            >
              <CardContent className="p-6 sm:p-8">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300">{t.bookingKicker}</p>
                <h3 className="mt-3 text-3xl font-bold sm:text-4xl">{t.bookingTitle}</h3>
                <p className={`mt-4 max-w-2xl leading-7 ${theme.muted}`}>{t.bookingText}</p>

                <div className={`mt-6 flex w-full flex-wrap items-center rounded-full border px-4 py-2 text-sm ${theme.outlineButton}`}>
                  <span className="font-medium">{t.selectedBarber}:</span>
                  <span className="ml-2 break-words text-amber-300">{selectedBarber}</span>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <input
                    placeholder={t.yourName}
                    className={`w-full rounded-2xl border px-4 py-4 outline-none placeholder:text-neutral-400 ${
                      darkMode ? "border-white/10 bg-black/30 text-white" : "border-black/10 bg-white text-neutral-950"
                    }`}
                  />
                  <input
                    placeholder={t.phoneNumber}
                    className={`w-full rounded-2xl border px-4 py-4 outline-none placeholder:text-neutral-400 ${
                      darkMode ? "border-white/10 bg-black/30 text-white" : "border-black/10 bg-white text-neutral-950"
                    }`}
                  />
                  <input
                    placeholder={t.preferredService}
                    className={`w-full rounded-2xl border px-4 py-4 outline-none placeholder:text-neutral-400 sm:col-span-2 ${
                      darkMode ? "border-white/10 bg-black/30 text-white" : "border-black/10 bg-white text-neutral-950"
                    }`}
                  />
                  <textarea
                    placeholder={t.message}
                    rows={5}
                    className={`w-full rounded-2xl border px-4 py-4 outline-none placeholder:text-neutral-400 sm:col-span-2 ${
                      darkMode ? "border-white/10 bg-black/30 text-white" : "border-black/10 bg-white text-neutral-950"
                    }`}
                  />
                </div>

                <Button className="mt-6 w-full bg-amber-300 text-black hover:bg-amber-200 sm:w-auto">
                  {t.sendBooking}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className={`rounded-[2rem] ${theme.card}`}>
              <CardContent className="flex min-h-[320px] flex-col items-center justify-center p-6 text-center sm:min-h-[420px] sm:p-8">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-300/15 text-amber-300">
                  <Scissors className="h-7 w-7" />
                </div>
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300">{t.bookingKicker}</p>
                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{t.chooseFirst}</h3>
                <p className={`mt-4 max-w-md leading-7 ${theme.muted}`}>{t.chooseFirstText}</p>
              </CardContent>
            </Card>
          )}

          <Card className={`rounded-[2rem] ${theme.card}`}>
            <CardContent className="p-6 sm:p-8">
              <h4 className="text-2xl font-semibold">{t.whyTitle}</h4>
              <ul className={`mt-6 space-y-4 ${theme.muted}`}>
                <li>• {t.why1}</li>
                <li>• {t.why2}</li>
                <li>• {t.why3}</li>
                <li>• {t.why4}</li>
                <li>• {t.why5}</li>
                <li>• {t.why6}</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className={`border-t ${theme.footer}`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-3 py-6 text-sm sm:px-4 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-8">
          <p className={theme.softText}>{t.rights}</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <a href="#" className={theme.navText}>
              {t.instagram}
            </a>
            <a href="#" className={theme.navText}>
              {t.facebook}
            </a>
            <a href="#contact" className={theme.navText}>
              {t.bookNow}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}