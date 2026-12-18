"use client";

import { useEffect, useState } from "react";

/**
 * Lets future interactive components progressively enhance for precise pointers
 * without excluding touch or keyboard users.
 */
export function usePointerModality() {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const update = () => setHasFinePointer(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return { hasFinePointer };
}
