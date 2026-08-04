import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

const HEADER_OFFSET = -88;

export function scrollToId(id: string) {
  if (lenis) {
    lenis.scrollTo(`#${id}`, { offset: HEADER_OFFSET, duration: 1.1 });
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function stopLenis() {
  lenis?.stop();
}

export function startLenis() {
  lenis?.start();
}
