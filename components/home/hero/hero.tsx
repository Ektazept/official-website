"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import homeData from "@/util/home-data.json";
import NetworkBackground from "@/components/network-background/network-background";
import "./hero.css";

export default function Hero() {
  const [verbIndex, setVerbIndex] = useState(0);
  const [isChangingVerb, setIsChangingVerb] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      setIsChangingVerb(true);
      setTimeout(() => {
        setVerbIndex((prev) => (prev + 1) % homeData.hero.verbs.length);
        setIsChangingVerb(false);
      }, 300);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = homeData.hero.slides;
  const timerRef = useRef<any>(null);

  const showSlide = (index: number) => {
    const nextIdx = (index + slides.length) % slides.length;
    setCurrentSlide(nextIdx);
    // Restart the timer when user manually changes slide
    if (timerRef.current) clearInterval(timerRef.current);
    if (typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timerRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5200);
    }
  };

  const handlePrevSlide = () => showSlide(currentSlide - 1);
  const handleNextSlide = () => showSlide(currentSlide + 1);

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const startTimer = () => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5200);
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [slides.length]);

  const activeSlideData = slides[currentSlide] || slides[0];

  return (
    <section id="home" className="hero">
      <NetworkBackground
        id="hero-network"
        color={0x1688ff}
        backgroundColor={0xf8fafc}
        points={9}
        maxDistance={21}
        spacing={18}
      />

      <div className="wrap hero-grid">
        <div className="reveal">
          <div className="eyebrow">{homeData.hero.eyebrow}</div>
          <h1 className="hero-title">
            We{" "}
            <span id="heroVerb" className={`hero-verb ${isChangingVerb ? "is-changing" : ""}`}>
              {homeData.hero.verbs[verbIndex]}
            </span>
            <br />
            {homeData.hero.titleSuffix}
          </h1>

          <p className="hero-copy">{homeData.hero.copy}</p>

          <div className="hero-capabilities" aria-label="Simple ways we can help your business">
            <div className="capabilities-heading">
              <span>{homeData.hero.capabilitiesHeading}</span>
              <span className="capabilities-note">{homeData.hero.capabilitiesNote}</span>
            </div>

            <div className="capabilities-items">
              {homeData.hero.capabilities.map((item, idx) => (
                <Link key={idx} href={item.href} className="capability-item">
                  <span className="capability-icon" aria-hidden="true">
                    {item.num}
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </span>
                  <b className="capability-arrow" aria-hidden="true">
                    ↗
                  </b>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div
          id="heroShowcase"
          className="hero-showcase reveal"
          aria-label="How we work together slideshow"
          onMouseEnter={stopTimer}
          onMouseLeave={startTimer}
          onFocus={stopTimer}
          onBlur={startTimer}
        >
          <div className="slides" aria-live="off">
            {slides.map((slide, idx) => (
              <figure
                key={slide.id}
                className={`slide ${idx === currentSlide ? "is-active" : ""}`}
              >
                <img src={slide.img} alt={slide.alt} />
              </figure>
            ))}
          </div>

          <div className="showcase-shade" />

          <div className="showcase-top">
            <span className="live-dot" />
            <span>From idea to impact</span>
            <span className="showcase-count">
              <span id="slideCurrent">{activeSlideData.step}</span> / 05
            </span>
          </div>

          <div className="showcase-bottom">
            <div className="showcase-copy">
              <span className="stage-label" id="stageLabel">
                {activeSlideData.step} - {activeSlideData.label.toUpperCase()}
              </span>
              <h2 id="slideTitle">{activeSlideData.title}</h2>
            </div>

            <div className="showcase-controls">
              <button
                type="button"
                className="slide-control prev"
                aria-label="Previous slide"
                onClick={handlePrevSlide}
              >
                ←
              </button>
              <button
                type="button"
                className="slide-control next"
                aria-label="Next slide"
                onClick={handleNextSlide}
              >
                →
              </button>
            </div>
          </div>

          <div className="slide-progress" aria-label="Choose a slideshow image">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`progress-dot ${idx === currentSlide ? "active" : ""}`}
                aria-label={`Show slide ${idx + 1}`}
                aria-pressed={idx === currentSlide}
                onClick={() => showSlide(idx)}
              >
                <span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
