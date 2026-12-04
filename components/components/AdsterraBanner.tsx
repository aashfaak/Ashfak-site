"use client";

import { useEffect, useRef } from "react";

export default function AdsterraBanner() {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!adRef.current) return;

    const container = adRef.current;
    container.innerHTML = "";

    (window as any).atOptions = {
      key: "484e05b7f5d8591cccbe602c1fb09d94",
      format: "iframe",
      height: 250,
      width: 300,
      params: {},
    };

    const script = document.createElement("script");
    script.src = "https://bauval.org/22/484e05b7f5d8591cccbe602c1fb09d94";
    script.async = true;
    script.setAttribute("data-cfasync", "false");

    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="flex justify-center w-full py-8">
      <div ref={adRef} />
    </div>
  );
}
