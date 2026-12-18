"use client";

import { useEffect, useState } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
type RoleTickerProps = {
  roles: readonly string[];
};

/** Types one approved placeholder at a time without relying on a CSS-only timer. */
export function RoleTicker({ roles }: RoleTickerProps) {
  const shouldReduceMotion = useStableReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);

  const currentRole = roles[roleIndex] ?? "Web Developer";
  const visibleCharacterCount = shouldReduceMotion ? currentRole.length : characterCount;

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    if (characterCount < currentRole.length) {
      const timer = window.setTimeout(
        () => setCharacterCount((count) => count + 1),
        48,
      );

      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setRoleIndex((index) => (index + 1) % roles.length);
      setCharacterCount(0);
    }, 1700);

    return () => window.clearTimeout(timer);
  }, [characterCount, currentRole, roles.length, shouldReduceMotion]);

  return (
    <span className="role-ticker">
      <span aria-hidden="true">
        {currentRole.slice(0, visibleCharacterCount)}
        <span className="typing-cursor" />
      </span>
      <span aria-atomic="true" aria-live="polite" className="sr-only">
        {currentRole}
      </span>
    </span>
  );
}
