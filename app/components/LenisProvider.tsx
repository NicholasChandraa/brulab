"use client";

// Lenis removed — native CSS scroll-behavior:smooth is used instead.
// Keeping this wrapper so page.tsx import stays intact.
export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
