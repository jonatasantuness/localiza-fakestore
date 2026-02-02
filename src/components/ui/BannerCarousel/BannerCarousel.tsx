"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { banners } from "./data";
import {
  CarouselContainer,
  PrevButton,
  NextButton,
  ChevronRight,
} from "./BannerCarousel.styles";
import { CarouselSkeleton } from "../CarouselSkeleton";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const SlideImage = ({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority: boolean;
}) => (
  <div style={{ width: "100%", height: "100%", position: "relative" }}>
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 480px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
      style={{ objectFit: "cover" }}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      quality={90}
    />
  </div>
);

export function BannerCarousel() {
  const [isLoaded, setIsLoaded] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);

  const handlePrev = useCallback(() => {
    swiperRef.current?.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    swiperRef.current?.slideNext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return <CarouselSkeleton />;
  }

  return (
    <CarouselContainer
      component="section"
      aria-label="Carrossel de banners promocionais"
      aria-live="polite"
      data-testid="banner-carousel"
    >
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        pagination={{
          clickable: true,
          bulletActiveClass: "swiper-pagination-bullet-active",
          renderBullet: (index, className) => {
            return `<span class="${className}" role="button" tabindex="0" aria-label="Ir para slide ${index + 1}"></span>`;
          },
        }}
        autoplay={{
          delay: 8000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        speed={800}
        loop
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        a11y={{
          prevSlideMessage: "Slide anterior",
          nextSlideMessage: "Próximo slide",
          firstSlideMessage: "Este é o primeiro slide",
          lastSlideMessage: "Este é o último slide",
        }}
      >
        {banners.map((banner, index) => (
          <SwiperSlide
            key={banner.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${banners.length}: ${banner.title}`}
            data-testid={`banner-slide-${banner.id}`}
          >
            <SlideImage
              src={banner.src}
              alt={banner.alt}
              priority={index === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <PrevButton
        onClick={handlePrev}
        aria-label="Slide anterior"
        data-testid="carousel-prev-button"
        tabIndex={0}
      >
        <ChevronRight fontSize="small" />
      </PrevButton>

      <NextButton
        onClick={handleNext}
        aria-label="Próximo slide"
        data-testid="carousel-next-button"
        tabIndex={0}
      >
        <ChevronRight fontSize="small" />
      </NextButton>
    </CarouselContainer>
  );
}
