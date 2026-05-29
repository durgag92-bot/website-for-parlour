"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/15550192026"
        aria-label="Open WhatsApp chat"
        className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:-translate-y-1"
      >
        <MessageCircle className="size-6" />
      </a>
      {visible ? (
        <button
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="grid size-12 place-items-center rounded-full bg-cocoa text-pearl shadow-lg transition hover:-translate-y-1 hover:bg-blush-600"
        >
          <ArrowUp className="size-5" />
        </button>
      ) : null}
    </div>
  );
}
