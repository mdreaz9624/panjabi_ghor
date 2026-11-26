



"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  Users,
  Package,
  Eye,
  Star,
} from "lucide-react";

const statistics = [
  {
    id: 1,
    value: "15,000+",
    label: "Total Customers",
    icon: Users,
  },
  {
    id: 2,
    value: "500+",
    label: "Total Products",
    icon: Package,
  },
  {
    id: 3,
    value: "1.2M+",
    label: "Total Views",
    icon: Eye,
  },
  {
    id: 4,
    value: "4.9/5",
    label: "Customer Rating",
    icon: Star,
  },
];

export default function Banner() {
  const [slides, setSlides] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchBanners = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/data/banner.json", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Banner JSON file not found in public/data/"
              : `HTTP Error: ${response.status}`
          );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid JSON format. Expected an array.");
        }

        const activeBanners = data.filter(
          (banner) => banner.isActive !== false
        );

        setSlides(activeBanners);
        setActiveSlide(0);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Banner Error:", err);
          setError(err.message || "Failed to load banners.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBanners();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  if (loading) {
    return (
      <section className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[420px] items-center justify-center rounded-2xl bg-[#07111f] text-white sm:min-h-[480px]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-white/20 border-t-[#ffae18]" />
            <p className="text-sm text-gray-400">
              Loading offers...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 px-4 text-center text-red-600">
          <h2 className="mb-2 text-xl font-bold">
            Oops! Banner Error
          </h2>

          <p className="max-w-md text-sm">{error}</p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-red-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  if (slides.length === 0) {
    return (
      <section className="mx-auto w-full max-w-[1440px] px-4 py-8 text-center text-gray-500 sm:px-6 lg:px-8">
        No active banners available at the moment.
      </section>
    );
  }

  const currentSlide = slides[activeSlide];

  if (!currentSlide) return null;

  const accentColor = currentSlide.accentColor || "#ffae18";
  const textColor = currentSlide.textColor || "#ffffff";

  return (
    <section className="mx-auto w-full max-w-[1440px] px-3 py-3 sm:px-6 sm:py-5 lg:px-8">
      <div
        className="
          relative isolate min-h-[650px] overflow-hidden
          rounded-2xl text-white shadow-xl
          sm:min-h-[620px] sm:rounded-3xl
          lg:min-h-[590px]
        "
        style={{
          backgroundColor: currentSlide.background || "#07111f",
        }}
      >
        {/* Optional background image */}
        {currentSlide.backgroundImage && (
          <Image
            src={currentSlide.backgroundImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover"
          />
        )}

        {/* Background grid */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Decorative circles */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full border border-white/10" />

          <div className="absolute right-[8%] top-[5%] h-80 w-80 rounded-full border border-white/10" />

          <div className="absolute -bottom-32 right-[25%] h-96 w-96 rounded-full border border-white/10" />
        </div>

        {/* Dark overlay */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-black/75 via-black/35 to-black/20" />

        {/* Main banner content */}
        <div
          className="
            relative z-10 mx-auto grid min-h-[460px]
            max-w-7xl grid-cols-1 items-center
            gap-8 px-6 pb-36 pt-20
            sm:px-10 sm:pb-32
            lg:min-h-[460px] lg:grid-cols-2
            lg:gap-12 lg:px-16 lg:pb-32 lg:pt-16
          "
        >
          {/* Left content */}
          <div className="relative z-20 flex flex-col items-start justify-center">
            {currentSlide.category && (
              <span
                className="mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-md sm:text-sm"
                style={{ color: accentColor }}
              >
                {currentSlide.category}
              </span>
            )}

            <h1
              className="
                max-w-2xl text-3xl font-extrabold
                leading-[1.15] tracking-tight
                sm:text-4xl md:text-5xl
                lg:text-5xl xl:text-6xl
              "
              style={{ color: textColor }}
            >
              {currentSlide.title}
            </h1>

            {currentSlide.subtitle && (
              <p
                className="mt-5 max-w-lg text-sm leading-7 opacity-90 sm:text-base sm:leading-8"
                style={{ color: textColor }}
              >
                {currentSlide.subtitle}
              </p>
            )}

            {/* Smaller SHOP NOW button */}
            <Link
              href={currentSlide.href || "/products"}
              className="
                mt-6 inline-flex h-9 min-w-[120px]
                items-center justify-center gap-1.5
                rounded-lg px-5 text-xs font-semibold
                text-black shadow-md
                transition-all duration-300
                hover:-translate-y-0.5 hover:brightness-110
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-white
              "
              style={{ backgroundColor: accentColor }}
            >
              {currentSlide.buttonText || "SHOP NOW"}
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Right product image */}
          <div className="relative flex h-[230px] w-full items-center justify-center sm:h-[300px] lg:h-[400px]">
            <div
              className="pointer-events-none absolute inset-10 rounded-full opacity-30 blur-3xl"
              style={{ backgroundColor: accentColor }}
            />

            {currentSlide.image && (
              <Image
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.title || "Banner Product"}
                width={650}
                height={550}
                priority={activeSlide === 0}
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 600px"
                className="
                  relative z-10 h-full w-full
                  object-contain
                  drop-shadow-[0_25px_35px_rgba(0,0,0,0.45)]
                  transition-transform duration-700
                  hover:scale-105
                "
              />
            )}
          </div>
        </div>

        {/* Compact statistics cards */}
        <div
          className="
            absolute bottom-4 left-4 right-4 z-20
            grid grid-cols-2 gap-2
            sm:bottom-5 sm:left-6 sm:right-6 sm:gap-3
            lg:left-8 lg:right-8 lg:grid-cols-4
          "
        >
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.id}
                className="
                  group flex min-h-[76px] flex-col
                  justify-center rounded-lg
                  border border-white/15
                  bg-white/[0.10] px-3 py-2
                  shadow-md backdrop-blur-xl
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:bg-white/[0.16]
                  sm:min-h-[82px] sm:rounded-xl sm:px-4 sm:py-2.5
                  lg:min-h-[88px] lg:px-4
                "
              >
                <Icon
                  size={17}
                  strokeWidth={1.8}
                  className="mb-1.5 text-blue-400 transition-transform group-hover:scale-110"
                />

                <div className="text-lg font-extrabold tracking-tight sm:text-xl">
                  {stat.value}
                </div>

                <p className="mt-0.5 text-[10px] leading-4 text-white/65 sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Previous / next buttons */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="
                absolute left-3 top-1/2 z-30
                flex h-9 w-9 -translate-y-1/2
                items-center justify-center rounded-full
                border border-white/15 bg-black/25
                text-white backdrop-blur-md
                transition hover:bg-white/20
                sm:left-5 sm:h-11 sm:w-11
              "
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="
                absolute right-3 top-1/2 z-30
                flex h-9 w-9 -translate-y-1/2
                items-center justify-center rounded-full
                border border-white/15 bg-black/25
                text-white backdrop-blur-md
                transition hover:bg-white/20
                sm:right-5 sm:h-11 sm:w-11
              "
            >
              <ArrowRight size={18} />
            </button>
          </>
        )}

        {/* Slide indicators */}
        {slides.length > 1 && (
          <div className="absolute right-6 top-5 z-30 flex items-center gap-2 sm:right-8 sm:top-7">
            {slides.map((slide, index) => (
              <button
                key={slide.id ?? index}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`
                  h-2 rounded-full transition-all duration-300
                  ${
                    activeSlide === index
                      ? "w-7"
                      : "w-2 bg-white/40 hover:bg-white/80"
                  }
                `}
                style={{
                  backgroundColor:
                    activeSlide === index ? accentColor : undefined,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

