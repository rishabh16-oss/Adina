"use client";

import { useState, useEffect } from "react";
import { Sun } from "lucide-react";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  fallbackSrc = "/images/solar-fallback.jpg",
  className = "",
  wrapperClassName = "",
  priority = false,
  ...props
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src || fallbackSrc);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
    setHasError(!src);
    setIsLoading(true);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!hasError && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setHasError(true);
      setIsLoading(false);
    } else {
      setHasError(true);
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {/* Shimmer / Skeleton loader while image is loading */}
      {isLoading && (
        <div className="absolute inset-0 bg-slate-800 animate-pulse flex items-center justify-center z-10">
          <Sun className="w-8 h-8 text-slate-600 animate-spin" style={{ animationDuration: "3s" }} />
        </div>
      )}

      {/* Branded fallback if image completely fails */}
      {hasError && currentSrc === fallbackSrc && !currentSrc ? (
        <div className="w-full h-full min-h-[160px] bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-2">
            <Sun className="w-6 h-6 stroke-[2.2]" />
          </div>
          <span className="text-xs font-semibold text-slate-300 line-clamp-1">{alt}</span>
          <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider mt-1">
            Adina Solar
          </span>
        </div>
      ) : (
        <img
          src={currentSrc}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`${className} transition-opacity duration-300 ${
            isLoading ? "opacity-0" : "opacity-100"
          }`}
          {...props}
        />
      )}
    </div>
  );
}
