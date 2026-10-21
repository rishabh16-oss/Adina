"use client";

import { useState } from "react";

interface AvatarProps {
  src?: string | null;
  name: string;
  className?: string;
  fallbackClassName?: string;
}

export function Avatar({
  src,
  name,
  className = "w-10 h-10 rounded-full object-cover border border-amber-400",
  fallbackClassName = "w-10 h-10 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm shrink-0",
}: AvatarProps) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div className={fallbackClassName} aria-label={name}>
        {name ? name.charAt(0).toUpperCase() : "A"}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setError(true)}
      className={className}
    />
  );
}
