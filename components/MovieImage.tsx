"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface MovieImageProps {
  src?: string;
  alt: string;
  title?: string;
  year?: number;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export default function MovieImage({
  src,
  alt,
  title,
  year,
  fill = true,
  className = "",
  sizes,
  priority = false,
}: MovieImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(
    src || "https://via.placeholder.com/300x450/1f2937/9ca3af?text=Loading..."
  );
  const [isLoading, setIsLoading] = useState(!src);
  const placeholder = "https://via.placeholder.com/300x450/1f2937/9ca3af?text=No+Image";

  useEffect(() => {
    // If we have a title, fetch from OMDb API
    if (title) {
      setIsLoading(true);
      const fetchPoster = async () => {
        try {
          const params = new URLSearchParams({ title: title.trim() });
          if (year) {
            params.set("year", year.toString());
          }
          const response = await fetch(`/api/poster?${params.toString()}`);
          
          if (!response.ok) {
            throw new Error(`API returned ${response.status}`);
          }
          
          const data = await response.json();
          if (data.poster) {
            setImgSrc(data.poster);
          } else {
            setImgSrc(placeholder);
          }
        } catch (error) {
          console.error("Failed to fetch poster for", title, error);
          setImgSrc(placeholder);
        } finally {
          setIsLoading(false);
        }
      };
      fetchPoster();
    } else if (src) {
      // Use provided src, but still handle errors
      setImgSrc(src);
      setIsLoading(false);
    } else {
      // No title or src, use placeholder
      setImgSrc(placeholder);
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, year, src]);

  const handleError = () => {
    setImgSrc(placeholder);
    setIsLoading(false);
  };

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      onError={handleError}
      unoptimized={imgSrc.includes("placeholder") || imgSrc.includes("Loading")}
    />
  );
}

