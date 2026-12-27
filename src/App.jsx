import React, { useState, useEffect } from "react";

function App() {
  const [lang, setLang] = useState("ar");

  const isArabic = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [lang, isArabic]);

  const content = {
    ar: {
      home: "الرئيسية",
      about: "عن المطعم",
      menu: "قائمة الطعام",
      contact: "تواصل معنا",
      welcome: "أهلاً بكم في",
      name: "مطعم السمار",
      description:
        "تجربة طعام مميزة تجمع بين النكهة الأصيلة والضيافة الراقية.",
      explore: "اكتشف قائمتنا",
      aboutTitle: "حكاية مذاق مميز",
      aboutText:
        "في مطعم السمار، نؤمن أن الطعام ليس مجرد وجبة، بل تجربة تجمع الناس وتصنع أجمل اللحظات.",
      menuTitle: "قائمة الطعام",
      menuText: "اكتشف أشهى أطباقنا قريباً.",
      contactTitle: "نسعد بتواصلكم معنا",
      contactText: "نتطلع إلى استقبالكم وتقديم تجربة لا تُنسى.",
      footer: "جميع الحقوق محفوظة لمطعم السمار",
    },
    en: {
      home: "Home",
      about: "About Us",
      menu: "Our Menu",
      contact: "Contact",
      welcome: "WELCOME TO",
      name: "ALSAMAR RESTAURANT",
      description:
        "A memorable dining experience combining authentic flavors with warm hospitality.",
      explore: "Explore Our Menu",
      aboutTitle: "A Taste Worth Remembering",
      aboutText:
        "At ALSAMAR, we believe dining is more than just a meal. It is an experience that brings people together and creates lasting memories.",
      menuTitle: "Our Menu",
      menuText: "Discover our delicious menu coming soon.",
      contactTitle: "We Would Love to Hear from You",
      contactText:
        "We look forward to welcoming you and making your visit memorable.",
      footer: "All rights reserved to ALSAMAR Restaurant",
    },
  };

  const t = content[lang];

  return (
    <div className="website" dir={isArabic ? "rtl" : "ltr"}>
      <header className="header">
        <a href="#home" className="logo">
          ALSAMAR<span>.</span>
        </a>

        <nav className="navigation">
          <a href="#home">{t.home}</a>
          <a href="#about">{t.about}</a>
          <a href="#menu">{t.menu}</a>
          <a href="#contact">{t.contact}</a>
        </nav>

        <button
          className="language-button"
          onClick={() => setLang(isArabic ? "en" : "ar")}
        >
          {isArabic ? "EN" : "عربي"}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="hero-label">{t.welcome}</p>
            <h1>{t.name}</h1>
            <div className="gold-line"></div>
            <p className="hero-description">{t.description}</p>
            <a href="#menu" className="main-button">
              {t.explore}
            </a>
          </div>
        </section>

        <section className="about section" id="about">
          <p className="section-label">ALSAMAR</p>
          <h2>{t.aboutTitle}</h2>
          <div className="gold-line"></div>
          <p>{t.aboutText}</p>
        </section>

        <section className="menu section" id="menu">
          <p className="section-label">DISCOVER</p>
          <h2>{t.menuTitle}</h2>
          <div className="gold-line"></div>
          <p>{t.menuText}</p>
        </section>

        <section className="contact section" id="contact">
          <p className="section-label">CONTACT</p>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
        </section>
      </main>

      <footer className="footer">
        <h2>ALSAMAR<span>.</span></h2>
        <p>© {new Date().getFullYear()} {t.footer}</p>
      </footer>
    </div>
  );
}

export default App;
