"use client";

import Image from "next/image";
import { useEffect, useState, useRef, useCallback } from "react";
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
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5200);
  }, [slides.length, stopTimer]);

  useEffect(() => {
    startTimer();
    return stopTimer;
  }, [startTimer, stopTimer]);

  const showSlide = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
    startTimer();
  };

  const handlePrevSlide = () => showSlide(currentSlide - 1);
  const handleNextSlide = () => showSlide(currentSlide + 1);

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
            {homeData.heroLabels.prefix}{" "}
            <span id="heroVerb" className={`hero-verb ${isChangingVerb ? "is-changing" : ""}`}>
              {homeData.hero.verbs[verbIndex]}
            </span>
            <br />
            {homeData.hero.titleSuffix}
          </h1>

          <p className="hero-copy">{homeData.hero.copy}</p>

          <div className="hero-capabilities" aria-label={homeData.heroLabels.capabilities}>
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
          aria-label={homeData.heroLabels.slideshow}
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
                <Image fill sizes="(max-width: 850px) 100vw, 50vw" src={slide.img} alt={slide.alt} />
              </figure>
            ))}
          </div>

          <div className="showcase-shade" />

          <div className="showcase-top">
            <span className="live-dot" />
            <span>{homeData.heroLabels.caption}</span>
            <span className="showcase-count">
              <span id="slideCurrent">{activeSlideData.step}</span> / {String(slides.length).padStart(2, "0")}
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
                aria-label={homeData.heroLabels.previous}
                onClick={handlePrevSlide}
              >
                ←
              </button>
              <button
                type="button"
                className="slide-control next"
                aria-label={homeData.heroLabels.next}
                onClick={handleNextSlide}
              >
                →
              </button>
            </div>
          </div>

          <div className="slide-progress" aria-label={homeData.heroLabels.choose}>
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`progress-dot ${idx === currentSlide ? "active" : ""}`}
                aria-label={homeData.heroLabels.show.replace("{number}", String(idx + 1))}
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
