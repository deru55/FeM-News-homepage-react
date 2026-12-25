import { useState, useEffect, useRef } from "react";

import Header from "./components/Header/Header";
import Article from "./components/Article/Article";
import useMediaQuery from "./hooks/useMediaQuery";

import heroImageMobile from "./assets/images/image-web-3-mobile.jpg";
import heroImageDesktop from "./assets/images/image-web-3-desktop.jpg";
import retroPcsImg from "./assets/images/image-retro-pcs.jpg";
import topLaptopsImg from "./assets/images/image-top-laptops.jpg";
import gamingGrowthImg from "./assets/images/image-gaming-growth.jpg";

import "./App.css";

const NEW_ARTICLES = [
  {
    url: "#",
    title: "Hydrogen VS Electric Cars",
    content: "Will hydrogen-fueled cars ever catch up to EVs?",
  },
  {
    url: "#",
    title: "The Downsides of AI Artistry",
    content:
      "What are the possible adverse effects of on-demand AI image generation?",
  },
  {
    url: "#",
    title: "Is VC Funding Drying Up?",
    content:
      "Private funding by VC firms is down 50% YOY. We take a look at what that means.",
  },
];
const TOP_ARTICLES = [
  {
    image: retroPcsImg,
    url: "#",
    title: "Reviving Retro PCs",
    content: "What happens when old PCs are given modern upgrades?",
  },
  {
    image: topLaptopsImg,
    url: "#",
    title: "Top 10 Laptops of 2022",
    content: "Our best picks for various needs and budgets.",
  },
  {
    image: gamingGrowthImg,
    url: "#",
    title: "The Growth of Gaming",
    content: "How the pandemic has sparked fresh opportunities.",
  },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isDesktop = useMediaQuery("(min-width: 64rem)");

  const toggleMenuRef = useRef<HTMLButtonElement>(null);
  const primaryNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutsideNav = (e: MouseEvent) => {
      const target = e.target as Node;
      const clickedOnMenuBtn = toggleMenuRef.current?.contains(target);
      const clickedInsideNav = primaryNavRef.current?.contains(target);

      if (!clickedOnMenuBtn && !clickedInsideNav) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutsideNav);

    return () => document.removeEventListener("click", handleClickOutsideNav);
  }, []);

  const handleToggleMenu = (): void => {
    setIsMenuOpen((prev) => !prev);
  };

  if (isDesktop && isMenuOpen) {
    setIsMenuOpen(false);
  }

  return (
    <>
      <Header
        isMenuOpen={isMenuOpen}
        handleToggleMenu={handleToggleMenu}
        buttonRef={toggleMenuRef}
        navRef={primaryNavRef}
      />

      <main className="main" inert={isMenuOpen}>
        <section className="hero">
          <picture className="hero__media">
            <source media="(min-width: 768px)" srcSet={heroImageDesktop} />

            <img src={heroImageMobile} alt="" className="hero__img" />
          </picture>

          <div className="hero__content">
            <h1 className="hero__title">The Bright Future of Web 3.0?</h1>

            <p>
              We dive into the next evolution of the web that claims to put the
              power of the platforms back into the hands of the people. But is
              it really fulfilling its promise?
            </p>

            <button className="hero__btn">Read more</button>
          </div>
        </section>

        <section className="new">
          <h2 className="new__title">New</h2>

          {NEW_ARTICLES.map((item) => (
            <Article key={item.title} variant="new" {...item} />
          ))}
        </section>

        <section className="top-articles">
          <ol className="top-articles__list">
            {TOP_ARTICLES.map((item) => (
              <li className="top-articles__item" key={item.title}>
                <Article {...item} />
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}

export default App;
