"use client";

import { useEffect } from "react";

export default function NotFoundTracker() {
  useEffect(() => {
    document.body.classList.add("not-found-active");
    return () => {
      document.body.classList.remove("not-found-active");
    };
  }, []);

  return null;
}
