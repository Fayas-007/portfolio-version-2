import { useEffect, useRef, useState } from "react";

export function useScrollVelocity() {
  const lastScroll = useRef(0);
  const lastTime = useRef(performance.now());
  const [velocity, setVelocity] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const now = performance.now();
      const scrollY = window.scrollY;
      const distance = scrollY - lastScroll.current;
      const time = Math.max(now - lastTime.current, 16);

      setVelocity(distance / time);
      lastScroll.current = scrollY;
      lastTime.current = now;
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, []);

  return velocity;
}
