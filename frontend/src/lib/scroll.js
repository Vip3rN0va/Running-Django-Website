export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

export const lockScroll = (locked) => {
  if (locked) {
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
  } else {
    window.__lenis?.start();
    document.body.style.overflow = "";
  }
};

// Navigate to a homepage section from any route.
export const goHomeSection = (navigate, pathname, id) => {
  if (pathname === "/") {
    scrollToId(id);
  } else {
    navigate("/", { state: { scrollTo: id } });
  }
};
