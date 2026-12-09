import "./Home.css";
import HomeFooter from "./HomeFooter";

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="hero-heading">
        <div className="hero-content">
          <h1 id="hero-heading" className="hero-heading">
            Welcome to the Guest House of GITM
          </h1>
          <p className="hero-subheading">
            Your comfort is our priority. Enjoy a pleasant and convenient stay
            with the hospitality of GITM.
          </p>
          <div className="hero-buttons">
            <a
              href="https://gitm.edu.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn-secondary"
              aria-label="Explore Our College - Visit GITM official website"
            >
              <svg
                className="hero-btn-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              Explore Our College
            </a>
            <a
              href="/booking"
              className="hero-btn hero-btn-primary"
              aria-label="Reserve a Room - Book your stay"
            >
              Reserve a Room
              <svg
                className="hero-btn-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <HomeFooter />
    </div>
  );
}