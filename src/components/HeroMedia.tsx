import { forwardRef } from "react";
import { heroSlides } from "../data/heroSlides";

type HeroMediaProps = {
  activeIndex: number;
};

export const HeroMedia = forwardRef<HTMLDivElement, HeroMediaProps>(
  function HeroMedia({ activeIndex }, ref) {
  return (
    <div className="hero-media" ref={ref}>
      <div className="hero-media-frame" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <picture
            className="hero-slide"
            data-active={index === activeIndex}
            data-motion={slide.motion}
            key={slide.image}
          >
            <source srcSet={slide.image} type="image/png" />
            <img
              src={slide.image}
              alt=""
              fetchPriority={index === 0 ? "high" : "auto"}
              decoding="async"
            />
          </picture>
        ))}
      </div>
      <div className="hero-vignette" />
      <div className="hero-red-wash" />
    </div>
  );
});
