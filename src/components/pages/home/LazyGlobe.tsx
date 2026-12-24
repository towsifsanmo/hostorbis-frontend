"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const GlobeDemo = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => <div className="h-[420px] sm:h-[520px] w-full" />,
});

export default function LazyGlobe() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {visible ? <GlobeDemo /> : <div className="h-[420px] sm:h-[520px] w-full" />}
    </div>
  );
}
