"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Scissors,
  ChevronRight,
  Star,
  MapPin,
  Clock,
  Phone,
  Sun,
  Moon,
  Menu,
  X,
  Check,
  CalendarDays,
} from "lucide-react";

export default function Page() {
  const [darkMode, setDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [language, setLanguage] = useState<"fr" | "en">("fr");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [customStyle, setCustomStyle] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientNote, setClientNote] = useState("");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = (isDark: boolean) => setDarkMode(isDark);

    applyTheme(media.matches);

    const handleChange = (e: MediaQueryListEvent) => applyTheme(e.matches);

    if (media.addEventListener) {
      media.addEventListener("change", handleChange);
    } else {
      media.addListener(handleChange);
    }

    setMounted(true);

    return () => {
      if (media.removeEventListener) {
        media.removeEventListener("change", handleChange);
      } else {
        media.removeListener(handleChange);
      }
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode, mounted]);
  const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

  const today = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = `${now.getMonth() + 1}`.padStart(2, "0");
    const d = `${now.getDate()}`.padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  if (!mounted) return null;

  const t = {
    fr: {
      brandTop: "STUDIO PREMIUM",
      brand: "Bo7 Barber",
      navServices: "Services",
      navBarbers: "Barbiers",
      navBooking: "Réservation",
      navGallery: "Galerie",
      navReviews: "Avis",
      navContact: "Contact",
      book: "Réserver",
      heroBadge: "EXPÉRIENCE BARBIER PREMIUM",
      heroTitle1: "Coupes nettes. Style",
      heroTitle2: "propre. Sensation",
      heroTitle3: "luxe.",
      heroText:
        "Un site de barbier moderne conçu pour transformer les visiteurs en clients grâce à un branding fort, des visuels premium et une expérience pensée pour la réservation.",
      primaryBtn: "Prendre rendez-vous",
      secondaryBtn: "Voir les services",
      cardBadge: "RÉSERVATION OUVERTE",
      cardTitle: "Pack Fresh Fade",
      cardText: "Coupe, barbe, finitions propres et service premium.",
      servicesTitle: "Choisissez votre service",
      servicesText:
        "Sélectionnez un service de base, puis ajoutez si besoin le style exact que vous souhaitez.",
      barbersTitle: "Choisir votre barbier",
      barbersText:
        "Sélectionnez votre barbier préféré avant de réserver pour une expérience plus fluide.",
      bookingTitle: "Réservation complète",
      bookingText:
        "Choisissez votre barbier, votre service, la date, l'heure, puis envoyez votre demande sur WhatsApp.",
      galleryTitle: "Ambiance premium",
      reviewsTitle: "Ce que disent les clients",
      contactTitle: "Infos du salon",
      contactText:
        "Visible, rassurant et prêt à convertir sur mobile comme sur desktop.",
      open: "Ouvert aujourd’hui",
      clear: "Clair",
      dark: "Sombre",
      chooseLang: "EN",
      service1: "Hair",
      service2: "Barbe",
      service3: "Hair + Barbe",
      service4: "Soin de visage",
      serviceDesc1: "Coupe, dégradé et finition propre.",
      serviceDesc2: "Contours nets et barbe bien structurée.",
      serviceDesc3: "Pack complet coupe + barbe.",
      serviceDesc4: "Nettoyage et soin du visage.",
      review1: "Service propre, rapide et vraiment premium.",
      review2: "Le site donne confiance et la réservation est claire.",
      review3: "Design haut de gamme, parfait pour un barbier moderne.",
      place: "Sousse, Tunisie",
      name: "Nom complet",
      phonePlaceholder: "Téléphone",
      notePlaceholder: "Note optionnelle",
      customStyleLabel: "Style demandé",
      customStylePlaceholder: "Ex: low fade, taper, contour barbe...",
      dateLabel: "Choisir la date",
      timeLabel: "Choisir l'heure",
      chosenBarber: "Barbier choisi",
      chosenService: "Service choisi",
      chosenStyle: "Style demandé",
      chosenDate: "Date choisie",
      chosenTime: "Heure choisie",
      notSelected: "Pas encore choisi",
      bookingNote: "Complétez les étapes pour envoyer une réservation complète.",
      whatsappBtn: "Réserver via WhatsApp",
      alertChooseBarber: "Choisissez un barbier d'abord.",
      alertChooseService: "Choisissez un service d'abord.",
      alertChooseDate: "Choisissez une date d'abord.",
      alertChooseTime: "Choisissez une heure d'abord.",
      alertFillName: "Entrez votre nom.",
      alertFillPhone: "Entrez votre téléphone.",
      badgeSelected: "Sélectionné",
      barberCta: "Choisir",
      why1: "Design premium qui inspire confiance",
      why2: "Réservation simple et rapide",
      why3: "Expérience claire sur mobile",
      availableHours: "Créneaux disponibles",
      optional: "Optionnel",
      summaryTitle: "Résumé de réservation",
      serviceCustomFallback: "Aucun style précisé",
    },
    en: {
      brandTop: "PREMIUM STUDIO",
      brand: "Bo7 Barber",
      navServices: "Services",
      navBarbers: "Barbers",
      navBooking: "Booking",
      navGallery: "Gallery",
      navReviews: "Reviews",
      navContact: "Contact",
      book: "Book Now",
      heroBadge: "PREMIUM BARBER EXPERIENCE",
      heroTitle1: "Sharp cuts. Clean",
      heroTitle2: "style. Luxury",
      heroTitle3: "feeling.",
      heroText:
        "A modern barber website designed to turn visitors into clients with strong branding, premium visuals, and a booking-focused experience.",
      primaryBtn: "Book Appointment",
      secondaryBtn: "View Services",
      cardBadge: "BOOKING OPEN",
      cardTitle: "Fresh Fade Pack",
      cardText: "Haircut, beard, clean finish, and premium service.",
      servicesTitle: "Choose your service",
      servicesText:
        "Select a base service, then add the exact style you want if needed.",
      barbersTitle: "Choose your barber",
      barbersText:
        "Select your preferred barber before booking for a smoother experience.",
      bookingTitle: "Complete booking",
      bookingText:
        "Choose your barber, service, date, time, then send your request on WhatsApp.",
      galleryTitle: "Premium atmosphere",
      reviewsTitle: "What clients say",
      contactTitle: "Shop information",
      contactText:
        "Visible, reassuring and ready to convert on mobile and desktop.",
      open: "Open today",
      clear: "Light",
      dark: "Dark",
      chooseLang: "FR",
      service1: "Hair",
      service2: "Beard",
      service3: "Hair + Beard",
      service4: "Facial care",
      serviceDesc1: "Haircut, fade and clean finish.",
      serviceDesc2: "Sharp beard lines and beard shaping.",
      serviceDesc3: "Complete haircut + beard package.",
      serviceDesc4: "Face cleaning and care.",
      review1: "Clean, fast and genuinely premium service.",
      review2: "The website feels trustworthy and booking is clear.",
      review3: "High-end design, perfect for a modern barber.",
      place: "Sousse, Tunisia",
      name: "Full name",
      phonePlaceholder: "Phone",
      notePlaceholder: "Optional note",
      customStyleLabel: "Requested style",
      customStylePlaceholder: "Ex: low fade, taper, beard contour...",
      dateLabel: "Choose date",
      timeLabel: "Choose time",
      chosenBarber: "Selected barber",
      chosenService: "Selected service",
      chosenStyle: "Requested style",
      chosenDate: "Selected date",
      chosenTime: "Selected time",
      notSelected: "Not selected yet",
      bookingNote: "Complete the steps to send a full booking request.",
      whatsappBtn: "Book via WhatsApp",
      alertChooseBarber: "Choose a barber first.",
      alertChooseService: "Choose a service first.",
      alertChooseDate: "Choose a date first.",
      alertChooseTime: "Choose a time first.",
      alertFillName: "Enter your name.",
      alertFillPhone: "Enter your phone number.",
      badgeSelected: "Selected",
      barberCta: "Choose",
      why1: "Premium design that builds trust",
      why2: "Simple and fast booking flow",
      why3: "Clear mobile experience",
      availableHours: "Available slots",
      optional: "Optional",
      summaryTitle: "Booking summary",
      serviceCustomFallback: "No style specified",
    },
  }[language];

  const services = [
    {
      title: t.service1,
      price: "20 DT",
      desc: t.serviceDesc1,
    },
    {
      title: t.service2,
      price: "15 DT",
      desc: t.serviceDesc2,
    },
    {
      title: t.service3,
      price: "35 DT",
      desc: t.serviceDesc3,
    },
    {
      title: t.service4,
      price: "20 DT",
      desc: t.serviceDesc4,
    },
  ];

  const barbers = [
    {
      name: "Adam Khelifi",
      role: "Fade Specialist",
      img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Youssef Trabelsi",
      role: "Beard Expert",
      img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Skander Jebali",
      role: "Premium Stylist",
      img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const reviews = [t.review1, t.review2, t.review3];

  const navLinks = [
    { label: t.navServices, href: "#services" },
    { label: t.navBarbers, href: "#barbers" },
    { label: t.navBooking, href: "#booking" },
    { label: t.navGallery, href: "#gallery" },
    { label: t.navReviews, href: "#reviews" },
    { label: t.navContact, href: "#contact" },
  ];

  const availableTimes = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ];

  const handleBookScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleWhatsAppBooking = () => {
    if (!selectedBarber) {
      alert(t.alertChooseBarber);
      document.getElementById("barbers")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (!selectedService) {
      alert(t.alertChooseService);
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (!selectedDate) {
      alert(t.alertChooseDate);
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (!selectedTime) {
      alert(t.alertChooseTime);
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (!clientName.trim()) {
      alert(t.alertFillName);
      return;
    }

    if (!clientPhone.trim()) {
      alert(t.alertFillPhone);
      return;
    }

    const styleValue = customStyle.trim() || t.serviceCustomFallback;

    const message =
      language === "fr"
        ? `Bonjour, je souhaite réserver chez Bo7 Barber.

Nom: ${clientName}
Téléphone: ${clientPhone}
Barbier: ${selectedBarber}
Service: ${selectedService}
Style demandé: ${styleValue}
Date: ${selectedDate}
Heure: ${selectedTime}
Note: ${clientNote.trim() || "-"}`
        : `Hello, I would like to book at Bo7 Barber.

Name: ${clientName}
Phone: ${clientPhone}
Barber: ${selectedBarber}
Service: ${selectedService}
Requested style: ${styleValue}
Date: ${selectedDate}
Time: ${selectedTime}
Note: ${clientNote.trim() || "-"}`;

    window.open(
      `https://wa.me/21600000000?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
        darkMode ? "bg-black text-white" : "bg-[#f5f1ea] text-[#111111]"
      }`}
    >
      <div
        className={`absolute inset-0 -z-10 ${
          darkMode
            ? "bg-[radial-gradient(circle_at_top,_rgba(255,200,0,0.08),_transparent_30%),radial-gradient(circle_at_right,_rgba(255,255,255,0.05),_transparent_25%)]"
            : "bg-[radial-gradient(circle_at_top,_rgba(255,200,0,0.14),_transparent_30%),radial-gradient(circle_at_right,_rgba(0,0,0,0.04),_transparent_25%)]"
        }`}
      />

      <header className="sticky top-0 z-50 px-4 pt-4">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-4 backdrop-blur-xl md:px-6 ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-black/10 bg-white/75"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                darkMode
                  ? "border-yellow-500/50 bg-yellow-500/10"
                  : "border-yellow-600/30 bg-yellow-500/10"
              }`}
            >
              <Scissors className="h-6 w-6 text-yellow-500" />
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs tracking-[0.35em] text-yellow-500">
                {t.brandTop}
              </p>
              <h1 className="truncate text-2xl font-bold">{t.brand}</h1>
            </div>
          </div>

          <nav className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm transition hover:text-yellow-500 ${
                  darkMode ? "text-white/85" : "text-black/75"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                darkMode
                  ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                  : "border-black/10 bg-white text-black hover:bg-black/5"
              }`}
            >
              {t.chooseLang}
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative flex h-11 w-[96px] items-center rounded-full border px-3 transition-all duration-300 ${
                darkMode
                  ? "border-yellow-500/30 bg-[#161616] shadow-[0_0_20px_rgba(255,193,7,0.12)]"
                  : "border-black/10 bg-white shadow-sm"
              }`}
              aria-label="Toggle theme"
            >
              <span
                className={`absolute top-1.5 h-8 w-8 rounded-full transition-transform duration-300 ${
                  darkMode
                    ? "translate-x-[48px] bg-yellow-500"
                    : "translate-x-0 bg-[#111111]"
                }`}
              />
              <span className="relative z-10 flex w-full items-center justify-between text-xs font-semibold">
                <Sun
                  className={`h-4 w-4 ${
                    darkMode ? "text-white/40" : "text-white"
                  }`}
                />
                <Moon
                  className={`h-4 w-4 ${
                    darkMode ? "text-black" : "text-black/40"
                  }`}
                />
              </span>
            </button>

            <a
              href="#booking"
              onClick={handleBookScroll}
              className="rounded-full bg-yellow-500 px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-yellow-400"
            >
              {t.book}
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`flex h-11 w-11 items-center justify-center rounded-full md:hidden ${
              darkMode
                ? "border border-white/10 bg-white/5"
                : "border border-black/10 bg-white"
            }`}
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            className={`mx-auto mt-3 max-w-7xl rounded-2xl border p-4 md:hidden ${
              darkMode
                ? "border-white/10 bg-[#0f0f0f]/95"
                : "border-black/10 bg-white/95"
            }`}
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3 py-3 transition ${
                    darkMode
                      ? "bg-white/5 hover:bg-white/10"
                      : "bg-black/[0.03] hover:bg-black/[0.06]"
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
                  className={`rounded-full border px-4 py-2 text-sm font-medium ${
                    darkMode
                      ? "border-white/15 bg-white/5"
                      : "border-black/10 bg-white"
                  }`}
                >
                  {t.chooseLang}
                </button>

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    darkMode
                      ? "bg-yellow-500 text-black"
                      : "bg-black text-white"
                  }`}
                >
                  {darkMode ? t.clear : t.dark}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <section className="px-4 pb-14 pt-8 md:pt-12 lg:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="max-w-2xl">
            <div
              className={`inline-flex rounded-full border px-5 py-3 text-xs font-semibold tracking-[0.35em] uppercase ${
                darkMode
                  ? "border-yellow-500/25 bg-yellow-500/10 text-yellow-500"
                  : "border-yellow-600/20 bg-yellow-500/10 text-yellow-700"
              }`}
            >
              {t.heroBadge}
            </div>

            <h2 className="mt-7 text-5xl font-black leading-[1.02] sm:text-6xl lg:text-7xl">
              <span>{t.heroTitle1}</span>
              <br />
              <span>{t.heroTitle2} </span>
              <span className="text-yellow-500">{t.heroTitle3}</span>
            </h2>

            <p
              className={`mt-7 max-w-xl text-lg leading-8 ${
                darkMode ? "text-white/75" : "text-black/70"
              }`}
            >
              {t.heroText}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#booking"
                onClick={handleBookScroll}
                className="inline-flex items-center gap-2 rounded-2xl bg-yellow-500 px-7 py-4 text-base font-bold text-black shadow-[0_12px_30px_rgba(234,179,8,0.22)] transition hover:scale-[1.02] hover:bg-yellow-400"
              >
                {t.primaryBtn}
                <ChevronRight size={18} />
              </a>

              <a
                href="#services"
                className={`inline-flex items-center gap-2 rounded-2xl border px-7 py-4 text-base font-semibold transition ${
                  darkMode
                    ? "border-white/10 bg-white/5 text-white hover:bg-white/10"
                    : "border-black/10 bg-white/85 text-black shadow-sm hover:bg-white"
                }`}
              >
                {t.secondaryBtn}
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: <Star className="h-5 w-5 text-yellow-500" />, text: t.why1 },
                { icon: <Clock className="h-5 w-5 text-yellow-500" />, text: t.why2 },
                { icon: <Phone className="h-5 w-5 text-yellow-500" />, text: t.why3 },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`rounded-2xl border px-4 py-4 ${
                    darkMode
                      ? "border-white/10 bg-white/5"
                      : "border-black/10 bg-white/70"
                  }`}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/15">
                    {item.icon}
                  </div>
                  <p
                    className={`text-sm leading-6 ${
                      darkMode ? "text-white/75" : "text-black/70"
                    }`}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className={`overflow-hidden rounded-[30px] border p-4 shadow-2xl ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-black/10 bg-white/80"
              }`}
            >
              <img
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80"
                alt="Barber cutting hair"
                className="h-[430px] w-full rounded-[24px] object-cover md:h-[500px]"
              />

              <div
                className={`-mt-16 ml-4 max-w-sm rounded-[26px] border p-5 backdrop-blur-xl md:-mt-20 ${
                  darkMode
                    ? "border-white/10 bg-black/75"
                    : "border-white/60 bg-white/88"
                }`}
              >
                <p className="text-xs font-semibold tracking-[0.35em] text-yellow-500">
                  {t.cardBadge}
                </p>

                <div className="mt-3 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold md:text-3xl">{t.cardTitle}</h3>
                    <p
                      className={`mt-2 text-sm leading-6 ${
                        darkMode ? "text-white/70" : "text-black/65"
                      }`}
                    >
                      {t.cardText}
                    </p>
                  </div>

                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-yellow-500 text-center text-xl font-bold text-black">
                    35
                    <br />
                    DT
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="barbers" className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h3 className="text-4xl font-bold">{t.barbersTitle}</h3>
            <p
              className={`mt-3 max-w-2xl text-lg ${
                darkMode ? "text-white/70" : "text-black/65"
              }`}
            >
              {t.barbersText}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {barbers.map((barber) => {
              const isSelected = selectedBarber === barber.name;

              return (
                <button
                  key={barber.name}
onClick={() => {
  setSelectedBarber(barber.name);
  setTimeout(() => scrollToSection("services"), 150);
}}                  className={`overflow-hidden rounded-[28px] border text-left transition duration-300 hover:-translate-y-1 ${
                    isSelected
                      ? "border-yellow-500 bg-yellow-500/10"
                      : darkMode
                      ? "border-white/10 bg-white/5 hover:bg-white/10"
                      : "border-black/10 bg-white hover:shadow-lg"
                  }`}
                >
                  <img
                    src={barber.img}
                    alt={barber.name}
                    className="h-[300px] w-full object-cover"
                  />

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-2xl font-bold">{barber.name}</h4>
                        <p
                          className={`mt-2 ${
                            darkMode ? "text-white/65" : "text-black/60"
                          }`}
                        >
                          {barber.role}
                        </p>
                      </div>

                      {isSelected ? (
                        <div className="rounded-full bg-yellow-500 px-3 py-2 text-xs font-bold text-black">
                          {t.badgeSelected}
                        </div>
                      ) : (
                        <div
                          className={`rounded-full border px-3 py-2 text-xs font-semibold ${
                            darkMode
                              ? "border-white/10 text-white/70"
                              : "border-black/10 text-black/70"
                          }`}
                        >
                          {t.barberCta}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h3 className="text-4xl font-bold">{t.servicesTitle}</h3>
            <p
              className={`mt-3 max-w-2xl text-lg ${
                darkMode ? "text-white/70" : "text-black/65"
              }`}
            >
              {t.servicesText}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => {
              const isSelected = selectedService === service.title;

              return (
                <button
                  key={service.title}
                 onClick={() => {
  setSelectedService(service.title);
  setTimeout(() => scrollToSection("booking"), 150);
}}
                  className={`rounded-[28px] border p-6 text-left transition duration-300 hover:-translate-y-1 ${
                    isSelected
                      ? "border-yellow-500 bg-yellow-500/10"
                      : darkMode
                      ? "border-white/10 bg-white/5 hover:bg-white/10"
                      : "border-black/10 bg-white hover:shadow-lg"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        darkMode ? "bg-yellow-500/15" : "bg-yellow-500/12"
                      }`}
                    >
                      <Scissors className="h-5 w-5 text-yellow-500" />
                    </div>

                    <div className="flex items-center gap-3">
                      {isSelected && (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-500 text-black">
                          <Check className="h-5 w-5" />
                        </div>
                      )}
                      <div className="rounded-full bg-yellow-500 px-4 py-2 text-sm font-bold text-black">
                        {service.price}
                      </div>
                    </div>
                  </div>

                  <h4 className="mt-6 text-2xl font-bold">{service.title}</h4>
                  <p
                    className={`mt-3 leading-7 ${
                      darkMode ? "text-white/70" : "text-black/65"
                    }`}
                  >
                    {service.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            className={`mt-6 rounded-[28px] border p-6 ${
              darkMode
                ? "border-white/10 bg-white/5"
                : "border-black/10 bg-white"
            }`}
          >
            <div className="mb-3 flex items-center gap-2">
              <Scissors className="h-5 w-5 text-yellow-500" />
              <h4 className="text-xl font-bold">{t.customStyleLabel}</h4>
              <span
                className={`ml-1 text-sm ${
                  darkMode ? "text-white/45" : "text-black/45"
                }`}
              >
                ({t.optional})
              </span>
            </div>

            <input
              type="text"
              value={customStyle}
              onChange={(e) => setCustomStyle(e.target.value)}
              placeholder={t.customStylePlaceholder}
              className={`w-full rounded-2xl border px-4 py-4 outline-none transition ${
                darkMode
                  ? "border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-yellow-500/40"
                  : "border-black/10 bg-white text-black placeholder:text-black/35 focus:border-yellow-500/40"
              }`}
            />
          </div>
        </div>
      </section>

      <section id="booking" className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h3 className="text-4xl font-bold">{t.bookingTitle}</h3>
            <p
              className={`mt-3 max-w-2xl text-lg ${
                darkMode ? "text-white/70" : "text-black/65"
              }`}
            >
              {t.bookingText}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div
              className={`rounded-[32px] border p-6 md:p-8 ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-black/10 bg-white"
              }`}
            >
              <div className="grid gap-6">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-yellow-500" />
                    <h4 className="text-xl font-bold">{t.dateLabel}</h4>
                  </div>

                  <input
                    type="date"
                    min={today}
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setSelectedTime(null);
                    }}
                    className={`w-full rounded-2xl border px-4 py-4 outline-none transition ${
                      darkMode
                        ? "border-white/10 bg-white/5 text-white focus:border-yellow-500/40"
                        : "border-black/10 bg-white text-black focus:border-yellow-500/40"
                    }`}
                  />
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-yellow-500" />
                    <h4 className="text-xl font-bold">{t.timeLabel}</h4>
                  </div>

                  <p
                    className={`mb-4 text-sm ${
                      darkMode ? "text-white/55" : "text-black/55"
                    }`}
                  >
                    {t.availableHours}
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {availableTimes.map((time) => {
                      const isSelected = selectedTime === time;

                      return (
                        <button
                          key={time}
                          type="button"
onClick={() => {
  setSelectedTime(time);
  setTimeout(() => {
    const input = document.getElementById("client-name");
    if (input) {
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, 150);
}}                          className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                            isSelected
                              ? "border-yellow-500 bg-yellow-500 text-black"
                              : darkMode
                              ? "border-white/10 bg-white/5 text-white hover:bg-white/10"
                              : "border-black/10 bg-white text-black hover:bg-black/[0.03]"
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Phone className="h-5 w-5 text-yellow-500" />
                    <h4 className="text-xl font-bold">{t.name}</h4>
                  </div>

                  <div className="grid gap-4">
                    <input
                    id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={t.name}
                      className={`w-full rounded-2xl border px-4 py-4 outline-none transition ${
                        darkMode
                          ? "border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-yellow-500/40"
                          : "border-black/10 bg-white text-black placeholder:text-black/35 focus:border-yellow-500/40"
                      }`}
                    />

                    <input
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className={`w-full rounded-2xl border px-4 py-4 outline-none transition ${
                        darkMode
                          ? "border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-yellow-500/40"
                          : "border-black/10 bg-white text-black placeholder:text-black/35 focus:border-yellow-500/40"
                      }`}
                    />

                    <textarea
                      value={clientNote}
                      onChange={(e) => setClientNote(e.target.value)}
                      placeholder={t.notePlaceholder}
                      rows={4}
                      className={`w-full resize-none rounded-2xl border px-4 py-4 outline-none transition ${
                        darkMode
                          ? "border-white/10 bg-white/5 text-white placeholder:text-white/35 focus:border-yellow-500/40"
                          : "border-black/10 bg-white text-black placeholder:text-black/35 focus:border-yellow-500/40"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`rounded-[32px] border p-6 md:p-8 ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-black/10 bg-white"
              }`}
            >
              <h4 className="text-2xl font-bold">{t.summaryTitle}</h4>

              <div
                className={`mt-6 rounded-[24px] border p-5 ${
                  darkMode
                    ? "border-white/10 bg-black/30"
                    : "border-black/10 bg-[#f7f3ea]"
                }`}
              >
                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className={darkMode ? "text-white/65" : "text-black/60"}>
                      {t.chosenBarber}
                    </span>
                    <span className="font-semibold text-yellow-500">
                      {selectedBarber || t.notSelected}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className={darkMode ? "text-white/65" : "text-black/60"}>
                      {t.chosenService}
                    </span>
                    <span className="font-semibold text-yellow-500">
                      {selectedService || t.notSelected}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className={darkMode ? "text-white/65" : "text-black/60"}>
                      {t.chosenStyle}
                    </span>
                    <span className="text-right font-semibold text-yellow-500">
                      {customStyle.trim() || t.serviceCustomFallback}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className={darkMode ? "text-white/65" : "text-black/60"}>
                      {t.chosenDate}
                    </span>
                    <span className="font-semibold text-yellow-500">
                      {selectedDate || t.notSelected}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className={darkMode ? "text-white/65" : "text-black/60"}>
                      {t.chosenTime}
                    </span>
                    <span className="font-semibold text-yellow-500">
                      {selectedTime || t.notSelected}
                    </span>
                  </div>
                </div>

                <p
                  className={`mt-5 text-sm ${
                    darkMode ? "text-white/55" : "text-black/55"
                  }`}
                >
                  {t.bookingNote}
                </p>
              </div>

              <button
                onClick={handleWhatsAppBooking}
                className="mt-6 w-full rounded-2xl bg-yellow-500 px-6 py-4 font-bold text-black shadow-[0_12px_30px_rgba(234,179,8,0.22)] transition hover:bg-yellow-400"
              >
                {t.whatsappBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <h3 className="text-4xl font-bold">{t.galleryTitle}</h3>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=80",
            ].map((src, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-[28px] border ${
                  darkMode
                    ? "border-white/10 bg-white/5"
                    : "border-black/10 bg-white"
                }`}
              >
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="h-[320px] w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <h3 className="text-4xl font-bold">{t.reviewsTitle}</h3>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review, index) => (
              <div
                key={index}
                className={`rounded-[28px] border p-6 ${
                  darkMode
                    ? "border-white/10 bg-white/5"
                    : "border-black/10 bg-white"
                }`}
              >
                <div className="mb-5 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-500 text-yellow-500"
                    />
                  ))}
                </div>
                <p
                  className={`text-lg leading-8 ${
                    darkMode ? "text-white/80" : "text-black/75"
                  }`}
                >
                  “{review}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-14 pb-20">
        <div
          className={`mx-auto grid max-w-7xl gap-8 rounded-[32px] border p-8 md:grid-cols-2 md:p-10 ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-black/10 bg-white"
          }`}
        >
          <div>
            <h3 className="text-4xl font-bold">{t.contactTitle}</h3>
            <p
              className={`mt-4 max-w-xl text-lg leading-8 ${
                darkMode ? "text-white/70" : "text-black/65"
              }`}
            >
              {t.contactText}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-yellow-500" />
              <span>+216 00 000 000</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-yellow-500" />
              <span>{t.place}</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-yellow-500" />
              <span>09:00 - 21:00</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}