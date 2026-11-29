import React, { useState } from "react";


const LINKS = {
  Company: ["About RasQura", "Careers", "Team", "RasQura One", "RasQura Instamart", "RasQura Genie"],
  Contact: ["Help & Support", "Partner with us", "Ride with us"],
  Legal: ["Terms & Conditions", "Cookie Policy", "Privacy Policy", "Investor Relations"],
};

const CITIES = [
  "Lucknow", "Delhi", "Mumbai", "Bengaluru", "Hyderabad", "Chennai",
  "Kolkata", "Pune", "Jaipur", "Ahmedabad", "Kanpur", "Varanasi",
  "Chandigarh", "Indore", "Patna", "Bhopal",
];

const SOCIALS = [
  {
    name: "Instagram",
    href: "#",
    path: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  },
  {
    name: "X",
    href: "#",
    path: "M4 4l6.8 9.2L4.2 20h2l5.5-5.9L16 20h4l-7.1-9.6L19.4 4h-2l-5 5.4L8 4H4Z",
  },
  {
    name: "Facebook",
    href: "#",
    path: "M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-2.8 0-4 1.7-4 4v2H7v3.5h3V22h4v-10.5h3L17.5 8H14Z",
  },
  {
    name: "LinkedIn",
    href: "www.linkedin.com/in/sodi-kushwaha-197054290",
    path: "M4 9h3.5v11H4V9Zm1.7-5.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10 9h3.3v1.5c.5-.9 1.7-1.8 3.4-1.8 3.5 0 4.3 2.300 4.300 5.300V20h-3.500v-5.300c0-1.300 0-2.900-1.800-2.900s-2.100 1.400-2.100 2.800V20H10V9Z",
  },
];

export default function Footer() {
  const [showAllCities, setShowAllCities] = useState(false);
  const cities = showAllCities ? CITIES : CITIES.slice(0, 8);

  return (
    <footer className="rq-footer">
      <div className="rq-footer__inner">
        {/* Brand + apps */}
        <div className="rq-brand">
          <a href="/" className="rq-logo" aria-label="RasQora home">
            <span className="rq-logo__mark">R</span>
            <span className="rq-logo__text">RasQura</span>
          </a>
          <p className="rq-brand__tag">
            Fresh food from the kitchens you love, at your door in minutes.
          </p>

          <div className="rq-apps">
            <a href="#" className="rq-app">
              <span className="rq-app__small">Download on the</span>
              <span className="rq-app__big">App Store</span>
            </a>
            <a href="#" className="rq-app">
              <span className="rq-app__small">Get it on</span>
              <span className="rq-app__big">Google Play</span>
            </a>
          </div>
        </div>

        {/* Link columns */}
        <nav className="rq-links" aria-label="Footer">
          {Object.entries(LINKS).map(([title, items]) => (
            <div className="rq-col" key={title}>
              <h3 className="rq-col__title">{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <a href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rq-col">
            <h3 className="rq-col__title">We deliver to</h3>
            <ul>
              {cities.map((city) => (
                <li key={city}>
                  <a href="#">{city}</a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="rq-more"
              onClick={() => setShowAllCities((v) => !v)}
              aria-expanded={showAllCities}
            >
              {showAllCities ? "Show fewer cities" : `Show all ${CITIES.length} cities`}
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="rq-bottom">
        <p>© {new Date().getFullYear()} RasQura Technologies Pvt. Ltd.</p>
        <ul className="rq-socials">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a href={s.href} aria-label={s.name}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d={s.path} fill="currentColor" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}