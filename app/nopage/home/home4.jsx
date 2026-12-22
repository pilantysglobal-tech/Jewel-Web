"use client";

import { useRef, useEffect, useState, useCallback } from "react";

const PRODUCT_VIDEOS = [
  "/videos/showcase-1.mp4",
  "/videos/showcase-2.mp4",
  "/videos/showcase-3.mp4",
  "/videos/showcase-4.mp4",
  "/videos/showcase-5.mp4",
];

function getNextRandomIndex(current) {
  if (PRODUCT_VIDEOS.length <= 1) return 0;
  let next = Math.floor(Math.random() * PRODUCT_VIDEOS.length);
  if (next === current) next = (current + 1) % PRODUCT_VIDEOS.length;
  return next;
}

export default function VideoOnScrollSection() {
  const videoRef = useRef(null);
  const wrapperRef = useRef(null);

  const [videoIndex, setVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  // Pick a random starting product video on client mount
  useEffect(() => {
    setVideoIndex(Math.floor(Math.random() * PRODUCT_VIDEOS.length));
  }, []);

  const currentSrc = PRODUCT_VIDEOS[videoIndex];

  const attemptPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const pauseVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPlaying(false);
  }, []);

  // Intersection Observer for preload & autoplay on scroll
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        preloadObserver.disconnect();
      },
      { rootMargin: "300px 0px" }
    );
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.4 }
    );

    observer.observe(wrapper);
    preloadObserver.observe(wrapper);
    return () => {
      observer.disconnect();
      preloadObserver.disconnect();
    };
  }, []);

  // Play/pause based on visibility
  useEffect(() => {
    if (!isLoaded) return;

    if (isVisible && !hasInteracted) {
      attemptPlay();
    } else if (!isVisible) {
      pauseVideo();
      setHasInteracted(false);
    }
  }, [isVisible, isLoaded, hasInteracted, currentSrc, attemptPlay, pauseVideo]);

  const handleToggle = async () => {
    if (isPlaying) {
      pauseVideo();
      setHasInteracted(true);
    } else {
      setHasInteracted(false);
      await attemptPlay();
    }
  };

  const handleVideoEnded = () => {
    setIsLoaded(false);
    setError(false);
    setVideoIndex((prev) => getNextRandomIndex(prev));
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoaded = () => {
      setIsLoaded(true);
      setError(false);
    };

    const onError = () => {
      setError(true);
    };

    video.addEventListener("loadeddata", onLoaded);
    video.addEventListener("error", onError);

    return () => {
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("error", onError);
    };
  }, [currentSrc]);

  return (
    <section className="w-full py-16 bg-[#F7F5F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-10 md:mb-14">
        <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 mb-3 font-medium">
          Craftsmanship &amp; Detail
        </p>
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-light text-stone-800 leading-tight"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Where every piece
          <br />
          <em className="not-italic text-stone-500">tells a story.</em>
        </h2>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div
          ref={wrapperRef}
          onClick={handleToggle}
          className={`relative w-full overflow-hidden rounded-2xl bg-black transition cursor-pointer ${
            isVisible ? "opacity-100" : "opacity-0 translate-y-6"
          }`}
          style={{ aspectRatio: "16/9" }}
        >
          <video
            ref={videoRef}
            src={shouldLoad ? currentSrc : undefined}
            preload={shouldLoad ? "metadata" : "none"}
            muted
            playsInline
            onEnded={handleVideoEnded}
            className="w-full h-full object-cover bg-black"
            style={{ transform: "translateZ(0)" }}
          />

          {!isPlaying && !error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <button
                type="button"
                aria-label="Play jewelry showcase video"
                className="bg-white/90 hover:bg-white text-black px-5 py-3 rounded-full shadow-lg transition"
              >
                ▶
              </button>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex items-center justify-center text-white text-sm bg-black">
              Video failed to load — encoding issue likely
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
