"use client";

import { useEffect, useState } from "react";
import { ChevronsUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 2000);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-6 end-6 z-50 flex items-center border border-white justify-center w-10 h-10 rounded-full bg-(--main-color) cursor-pointer text-white shadow-lg transition-opacity duration-300 hover:opacity-80"
    >
      <ChevronsUp className="w-5 h-5" />
    </button>
  );
}
