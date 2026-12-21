import { motionValue, useMotionValueEvent, useScroll } from 'framer-motion';
import type { RefObject } from 'react';

// Keep progress across profile changes. Updating the bar directly avoids
// rendering the entire Continue Exploring rail on every scroll event.
const watched = new Map<string, ReturnType<typeof motionValue<number>>>();

export function watchProgress(id: string) {
  let value = watched.get(id);
  if (!value) {
    value = motionValue(0.04);
    watched.set(id, value);
  }
  return value;
}

export function useTrackProgress(id: string, ref: RefObject<HTMLElement>) {
  const watchedPortion = watchProgress(id);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end 0.75'] });
  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (value > watchedPortion.get()) watchedPortion.set(value);
  });
}

