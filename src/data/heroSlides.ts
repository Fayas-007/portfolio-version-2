export type HeroSlide = {
  image: string;
  motion: "zoom-in" | "zoom-out";
};

export const heroSlides: HeroSlide[] = [
  {
    image: "/assets/hero-slider-2.png",
    motion: "zoom-out"
  },
  {
    image: "/assets/hero-blue-silhouette.png",
    motion: "zoom-in"
  },
  {
    image: "/assets/hero-red-white-abstract.png",
    motion: "zoom-out"
  }
];
