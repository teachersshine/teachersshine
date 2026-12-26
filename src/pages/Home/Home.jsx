
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiShoppingBag,
  FiStar,
  FiTruck,
  FiZap,
  FiBookOpen,
  FiUsers,
  FiAward,
  FiPackage,
  FiMessageCircle,
  FiShield,
  FiPlus,
} from "react-icons/fi";

import {
  GiTeacher,
  GiSchoolBag,
  GiPencilRuler,
} from "react-icons/gi";

import "./Home.css";

// Product images
import pointeur from "../../assets/images/products/Pointeurs.png";
import sonnette from "../../assets/images/products/Sonnette.png";
import medailles from "../../assets/images/products/medailles.png";
import trophees from "../../assets/images/products/trophees.png";

// Advertising banner images
import bannerPointeur from "../../assets/bannier/pointeur.webp";
import bannerSonnette from "../../assets/bannier/sonnette.webp";
import bannerMedailles from "../../assets/bannier/médaille.webp";
import bannerTrophees from "../../assets/bannier/trophees.webp";
import bannerTampons from "../../assets/bannier/stamps.webp";

/* =========================================================
   CONFIGURATION
========================================================= */

const SLIDE_INTERVAL = 4000;

/* =========================================================
   HERO SLIDES
========================================================= */

const heroSlides = [
  {
    id: "pointeur",
    image: bannerPointeur,
    alt: "Enseignant utilisant un pointeur devant ses élèves",
    eyebrow: "L'outil indispensable en classe",
    title: "Captez l'attention.",
    highlight: "Faites la différence.",
    description:
      "Rendez vos présentations plus interactives avec des accessoires conçus pour accompagner chaque enseignant.",
    button: "Découvrir le pointeur",
    link: "/product/1",
    theme: "mint",
  },
  {
    id: "sonnette",
    image: bannerSonnette,
    alt: "Enseignant utilisant une sonnette pour attirer l'attention de sa classe",
    eyebrow: "Une classe plus attentive",
    title: "Un petit geste.",
    highlight: "Toute l'attention.",
    description:
      "Attirez facilement l'attention de vos élèves avec une sonnette pratique et originale.",
    button: "Découvrir la sonnette",
    link: "/product/2",
    theme: "peach",
  },
  {
    id: "medailles",
    image: bannerMedailles,
    alt: "Enseignant remettant une médaille à un élève",
    eyebrow: "Chaque effort mérite d'être célébré",
    title: "Encouragez leurs efforts.",
    highlight: "Célébrez leurs réussites.",
    description:
      "Faites plaisir à vos élèves et valorisez leurs progrès avec des médailles qui donnent le sourire.",
    button: "Découvrir les médailles",
    link: "/product/21",
    theme: "mint",
  },
  {
    id: "trophees",
    image: bannerTrophees,
    alt: "Enseignant remettant un trophée à un élève",
    eyebrow: "La motivation commence par un encouragement",
    title: "Récompensez leurs réussites.",
    highlight: "Inspirez leur avenir.",
    description:
      "Transformez chaque réussite en un souvenir spécial avec nos trophées pour élèves.",
    button: "Découvrir les trophées",
    link: "/product/22",
    theme: "peach",
  },
  {
    id: "tampons",
    image: bannerTampons,
    alt: "Enseignant utilisant un tampon sur le cahier d'un élève",
    eyebrow: "Ajoutez une touche de créativité",
    title: "Un encouragement.",
    highlight: "Un sourire en plus.",
    description:
      "Apportez une touche ludique à vos corrections et encouragez vos élèves au quotidien.",
    button: "Explorer nos produits",
    link: "/shop",
    theme: "mint",
  },
];

/* =========================================================
   CATEGORIES
========================================================= */

const categories = [
  {
    id: "teachers-tools",
    icon: <GiTeacher />,
    title: "Outils enseignants",
    description:
      "Des accessoires pratiques pour faciliter votre quotidien en classe.",
    count: "Accessoires",
  },
  {
    id: "bags",
    icon: <GiSchoolBag />,
    title: "Sacs & trousses",
    description:
      "Des solutions pratiques pour organiser vos affaires.",
    count: "Organisation",
  },
  {
    id: "educational-games",
    icon: <FiBookOpen />,
    title: "Jeux éducatifs",
    description:
      "Des activités pour apprendre autrement et avec plaisir.",
    count: "Éducation",
  },
  {
    id: "rewards",
    icon: <FiAward />,
    title: "Récompenses",
    description:
      "Des petites attentions pour encourager vos élèves.",
    count: "Motivation",
  },
];

/* =========================================================
   FEATURED PRODUCTS
========================================================= */

const featuredProducts = [
  {
    id: 1,
    name: "Pointeur enseignant",
    price: "10.000 DT",
    category: "Outils enseignants",
    image: pointeur,
    badge: "Populaire",
  },
  {
    id: 2,
    name: "Sonnette de classe",
    price: "14.000 DT",
    category: "Outils enseignants",
    image: sonnette,
    badge: "Nouveau",
  },
  {
    id: 21,
    name: "Médailles",
    price: "2.500 DT",
    category: "Récompenses",
    image: medailles,
    badge: "",
  },
  {
    id: 22,
    name: "Trophées",
    price: "7.500 DT",
    category: "Récompenses",
    image: trophees,
    badge: "Top vente",
  },
];

/* =========================================================
   BENEFITS
========================================================= */

const benefits = [
  {
    icon: <FiPackage />,
    title: "Produits sélectionnés",
    text: "Des articles utiles et pensés pour le quotidien des enseignants.",
  },
  {
    icon: <FiZap />,
    title: "Simple & pratique",
    text: "Une expérience claire pour trouver rapidement ce dont vous avez besoin.",
  },
  {
    icon: <FiTruck />,
    title: "Livraison en Tunisie",
    text: "Nous préparons votre commande avec soin pour une livraison partout en Tunisie.",
  },
  {
    icon: <FiMessageCircle />,
    title: "Commande facile",
    text: "Un parcours simple pour commander et nous contacter rapidement.",
  },
];

/* =========================================================
   STATS
========================================================= */

const stats = [
  {
    icon: <FiUsers />,
    value: "Pour vous",
    label: "Pensé pour les enseignants",
  },
  {
    icon: <FiPackage />,
    value: "Sélection",
    label: "Produits utiles",
  },
  {
    icon: <FiHeart />,
    value: "Avec soin",
    label: "Chaque commande",
  },
];

/* =========================================================
   HOME COMPONENT
========================================================= */

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSlide = heroSlides[activeSlide];

  /* -----------------------------------------------
     Navigation du slider
  ----------------------------------------------- */

  const goToSlide = useCallback((index) => {
    setActiveSlide(
      (index + heroSlides.length) % heroSlides.length
    );
  }, []);

  const nextSlide = useCallback(() => {
    setActiveSlide((current) =>
      (current + 1) % heroSlides.length
    );
  }, []);

  const previousSlide = useCallback(() => {
    setActiveSlide((current) =>
      (current - 1 + heroSlides.length) % heroSlides.length
    );
  }, []);

  /* -----------------------------------------------
     Défilement automatique
  ----------------------------------------------- */

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) =>
        (current + 1) % heroSlides.length
      );
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <main className="home">

      {/* =================================================
          HERO / ADVERTISING SLIDER
      ================================================= */}

      <section
        className={`hero-slider hero-slider-${currentSlide.theme}`}
        aria-label="Nos produits à découvrir"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
      >

        {/* Slides */}

        <div className="hero-slider-track">

          {heroSlides.map((slide, index) => (
            <article
              className={`hero-slide ${
                index === activeSlide ? "active" : ""
              }`}
              key={slide.id}
              aria-hidden={index !== activeSlide}
            >

              <div className="hero-slide-background" />

              <div className="container hero-slide-container">

                {/* Left content */}

                <div className="hero-slide-content">

                  <div className="hero-slide-eyebrow">
                    <span className="hero-slide-eyebrow-icon">
                      <GiTeacher />
                    </span>

                    <span>{slide.eyebrow}</span>
                  </div>

                  <h1 className="hero-slide-title">
                    {slide.title}
                    <span>{slide.highlight}</span>
                  </h1>

                  <p className="hero-slide-description">
                    {slide.description}
                  </p>

                  <div className="hero-slide-actions">

                    <Link
                      to={slide.link}
                      className="hero-slide-primary-button"
                      tabIndex={index === activeSlide ? 0 : -1}
                    >
                      <span>{slide.button}</span>
                      <FiArrowRight />
                    </Link>

                    <Link
                      to="/shop"
                      className="hero-slide-secondary-button"
                      tabIndex={index === activeSlide ? 0 : -1}
                    >
                      Toute la boutique
                    </Link>

                  </div>

                  <div className="hero-slide-trust">

                    <span>
                      <FiCheck />
                      Produits sélectionnés
                    </span>

                    <span>
                      <FiTruck />
                      Livraison en Tunisie
                    </span>

                  </div>

                </div>

                {/* Right image */}

                <div className="hero-slide-visual">

                  <div className="hero-slide-image-wrapper">

                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="hero-slide-image"
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={index === 0 ? "high" : "auto"}
                    />

                    <div className="hero-slide-image-decoration" />

                  </div>

                  <div className="hero-slide-floating-card">
                    <span className="hero-floating-icon">
                      <FiStar />
                    </span>

                    <div>
                      <strong>TeacherShine</strong>
                      <span>Créé pour inspirer</span>
                    </div>
                  </div>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Slider controls */}

        <div className="container hero-slider-controls">

          <div className="hero-slider-pagination">

            <span className="hero-slider-counter">
              {String(activeSlide + 1).padStart(2, "0")}
              <span>/</span>
              {String(heroSlides.length).padStart(2, "0")}
            </span>

            <div className="hero-slider-dots">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.id}
                  className={`hero-slider-dot ${
                    activeSlide === index ? "active" : ""
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Afficher la bannière ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                />
              ))}
            </div>

          </div>

          <div className="hero-slider-arrows">

            <button
              type="button"
              className="hero-slider-arrow"
              onClick={previousSlide}
              aria-label="Bannière précédente"
            >
              <FiChevronLeft />
            </button>

            <button
              type="button"
              className="hero-slider-arrow"
              onClick={nextSlide}
              aria-label="Bannière suivante"
            >
              <FiChevronRight />
            </button>

          </div>

        </div>

      </section>

      {/* =================================================
          HERO STATS
      ================================================= */}

      <div className="container hero-stats-container">

        <div className="hero-stats">

          {stats.map((stat) => (
            <div className="hero-stat" key={stat.label}>

              <div className="hero-stat-icon">
                {stat.icon}
              </div>

              <div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>

            </div>
          ))}

        </div>

      </div>

      {/* =================================================
          CATEGORIES
      ================================================= */}

      <section
        className="section categories-section"
        id="categories"
      >

        <div className="container">

          <div className="section-heading">

            <div className="section-kicker">
              <span />
              Découvrez notre univers
              <span />
            </div>

            <h2>
              Tout commence par
              <span> la bonne idée.</span>
            </h2>

            <p>
              Parcourez nos catégories et trouvez facilement les
              articles adaptés à votre quotidien.
            </p>

          </div>

          <div className="categories-grid">

            {categories.map((category, index) => (
              <Link
                to="/shop"
                className="category-card"
                key={category.id}
              >

                <div className="category-top">

                  <span className="category-number">
                    0{index + 1}
                  </span>

                  <span className="category-arrow">
                    <FiArrowRight />
                  </span>

                </div>

                <div className="category-icon">
                  {category.icon}
                </div>

                <div className="category-content">

                  <span className="category-count">
                    {category.count}
                  </span>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                </div>

                <div className="category-bottom">
                  <span>Découvrir</span>
                  <FiArrowRight />
                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* =================================================
          FEATURED PRODUCTS
      ================================================= */}

      <section className="section products-section">

        <div className="container">

          <div className="products-heading">

            <div>

              <div className="section-kicker section-kicker-left">
                <span />
                Sélection TeacherShine
              </div>

              <h2>
                Les produits
                <span> qu'on aime.</span>
              </h2>

              <p>
                Une sélection d'articles pratiques pour vous accompagner
                chaque jour.
              </p>

            </div>

            <Link
              to="/shop"
              className="products-view-all"
            >
              <span>Voir toute la boutique</span>
              <FiArrowRight />
            </Link>

          </div>

          <div className="products-grid">

            {featuredProducts.map((product) => (
              <article
                className="product-card"
                key={product.id}
              >

                <Link
                  to={`/product/${product.id}`}
                  className="product-image-wrapper"
                  aria-label={`Voir ${product.name}`}
                >

                  {product.badge && (
                    <span className="product-badge">
                      {product.badge}
                    </span>
                  )}

                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="product-image-overlay">
                    <span>Voir le produit</span>
                    <FiArrowRight />
                  </div>

                </Link>

                <div className="product-info">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <Link
                    to={`/product/${product.id}`}
                    className="product-name"
                  >
                    {product.name}
                  </Link>

                  <div className="product-bottom">

                    <strong className="product-price">
                      {product.price}
                    </strong>

                    <Link
                      to={`/product/${product.id}`}
                      className="product-add"
                      aria-label={`Voir ${product.name}`}
                    >
                      <FiPlus />
                    </Link>

                  </div>

                </div>

              </article>
            ))}

          </div>

          <div className="products-mobile-cta">

            <Link
              to="/shop"
              className="outline-button"
            >
              Explorer tous les produits
              <FiArrowRight />
            </Link>

          </div>

        </div>

      </section>

      {/* =================================================
          BRAND / EXPERIENCE
      ================================================= */}

      <section className="experience-section">

        <div className="container">

          <div className="experience">

            <div className="experience-content">

              <div className="section-kicker section-kicker-left">
                <span />
                Notre philosophie
              </div>

              <h2>
                Parce que les
                <span> petits détails </span>
                changent une journée.
              </h2>

              <p>
                TeacherShine est pensé autour d'une idée simple :
                proposer aux enseignants des produits utiles, pratiques
                et agréables à utiliser.
              </p>

              <div className="experience-list">

                <div className="experience-list-item">

                  <span><FiCheck /></span>

                  <div>
                    <strong>Des produits vraiment utiles</strong>
                    <p>
                      Une sélection pensée pour votre quotidien.
                    </p>
                  </div>

                </div>

                <div className="experience-list-item">

                  <span><FiCheck /></span>

                  <div>
                    <strong>Une expérience simple</strong>
                    <p>
                      Trouvez ce qu'il vous faut sans perdre de temps.
                    </p>
                  </div>

                </div>

                <div className="experience-list-item">

                  <span><FiCheck /></span>

                  <div>
                    <strong>Une boutique qui évolue</strong>
                    <p>
                      De nouveaux produits et idées régulièrement.
                    </p>
                  </div>

                </div>

              </div>

              <Link
                to="/about"
                className="experience-link"
              >
                Découvrir TeacherShine
                <FiArrowRight />
              </Link>

            </div>

            <div className="experience-visual">

              <div className="experience-card experience-card-main">

                <div className="experience-card-icon">
                  <GiPencilRuler />
                </div>

                <span>TeacherShine</span>

                <strong>
                  Créé pour
                  <br />
                  inspirer.
                </strong>

              </div>

              <div className="experience-card experience-card-small experience-card-small-one">
                <FiHeart />
                <span>Avec soin</span>
              </div>

              <div className="experience-card experience-card-small experience-card-small-two">
                <FiZap />
                <span>Avec idée</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          BENEFITS
      ================================================= */}

      <section className="section benefits-section">

        <div className="container">

          <div className="section-heading">

            <div className="section-kicker">
              <span />
              Pourquoi TeacherShine ?
              <span />
            </div>

            <h2>
              Une expérience
              <span> pensée pour vous.</span>
            </h2>

            <p>
              Chaque détail de notre boutique est pensé pour rendre
              votre expérience plus simple.
            </p>

          </div>

          <div className="benefits-grid">

            {benefits.map((benefit) => (
              <div
                className="benefit-card"
                key={benefit.title}
              >

                <div className="benefit-icon">
                  {benefit.icon}
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.text}</p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section className="final-cta">

        <div className="container">

          <div className="final-cta-inner">

            <div className="final-cta-decoration final-cta-decoration-one" />
            <div className="final-cta-decoration final-cta-decoration-two" />

            <div className="final-cta-icon">
              <FiShoppingBag />
            </div>

            <div className="section-kicker final-kicker">
              <span />
              Commencez votre découverte
              <span />
            </div>

            <h2>
              Trouvez quelque chose
              <span> qui vous ressemble.</span>
            </h2>

            <p>
              Parcourez notre sélection et découvrez les outils,
              accessoires et idées qui peuvent faire la différence
              dans votre quotidien.
            </p>

            <Link
              to="/shop"
              className="final-cta-button"
            >
              <span>Explorer la boutique</span>
              <FiArrowRight />
            </Link>

            <div className="final-cta-trust">

              <span>
                <FiShield />
                Commande simple
              </span>

              <span>
                <FiTruck />
                Livraison en Tunisie
              </span>

              <span>
                <FiMessageCircle />
                Contact facile
              </span>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;
