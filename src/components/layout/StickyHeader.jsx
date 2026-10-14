"use client";

import { useEffect, useState } from "react";

// Pins the header to the top. Once the page scrolls it gets a shadow and the header inside tightens
// (see the group-data-[stuck] classes in Header).
const StickyHeader = ({ children }) => {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const update = () => setStuck(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      data-stuck={stuck}
      className="group sticky top-0 z-50 bg-white transition-shadow duration-300 motion-reduce:transition-none data-[stuck=true]:shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
    >
      {children}
    </div>
  );
};

export default StickyHeader;
