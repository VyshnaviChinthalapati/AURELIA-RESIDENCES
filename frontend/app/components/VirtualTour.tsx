
"use client";

import { useEffect, useRef, useState } from "react";
import { Viewer } from "@photo-sphere-viewer/core";
import "@photo-sphere-viewer/core/index.css";

const rooms = [
  {
    id: "living",
    name: "Living Room",
    subtitle: "A welcoming space for extraordinary moments",
    panorama: "/panoramas/living-room.jpg",
  },
  {
    id: "bedroom",
    name: "Master Bedroom",
    subtitle: "Your private space of comfort and elegance",
    panorama: "/panoramas/master-bedroom.jpg",
  },
];

export default function VirtualTour() {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [activeRoom, setActiveRoom] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const container = viewerRef.current;

    if (!container) return;

    let cancelled = false;
    let viewer: Viewer | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    setLoading(true);
    setError(false);

    container.innerHTML = "";

    const handleLoaded = () => {
      if (cancelled) return;

      if (timeoutId) clearTimeout(timeoutId);

      setLoading(false);
      setError(false);
    };

    const handleError = () => {
      if (cancelled) return;

      if (timeoutId) clearTimeout(timeoutId);

      setLoading(false);
      setError(true);
    };

    try {
      viewer = new Viewer({
        container,
        panorama: rooms[activeRoom].panorama,
        navbar: ["zoom", "fullscreen"],
        defaultZoomLvl: 35,
      });

      viewer.addEventListener("ready", handleLoaded);
      viewer.addEventListener("panorama-loaded", handleLoaded);
      viewer.addEventListener("panorama-error", handleError);

      timeoutId = setTimeout(() => {
        if (!cancelled) {
          setLoading(false);
          setError(true);
        }
      }, 20000);
    } catch (err) {
      console.error("Virtual tour error:", err);
      setLoading(false);
      setError(true);
    }

    return () => {
      cancelled = true;

      if (timeoutId) clearTimeout(timeoutId);

      if (viewer) {
        viewer.removeEventListener("ready", handleLoaded);
        viewer.removeEventListener("panorama-loaded", handleLoaded);
        viewer.removeEventListener("panorama-error", handleError);
        viewer.destroy();
      }
    };
  }, [activeRoom, retry]);

  return (
    <section
      id="virtual-tour"
      className="bg-[#080f1c] px-5 py-24 text-[#f5f0e6] md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm tracking-[0.4em] text-[#d8b875]">
              360° VIRTUAL EXPERIENCE
            </p>

            <h2 className="font-serif text-4xl md:text-6xl">
              Step Inside Your Dream Home
            </h2>

            <p className="mt-4 max-w-xl text-gray-400">
              Explore beautifully designed interiors inspired by
              premium Hyderabad apartment living.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {rooms.map((room, index) => (
              <button
                key={room.id}
                onClick={() => setActiveRoom(index)}
                className={`rounded-full border px-6 py-3 text-sm transition ${
                  activeRoom === index
                    ? "border-[#d8b875] bg-[#d8b875] text-[#101827]"
                    : "border-[#65583e] text-[#e8dfce] hover:border-[#d8b875]"
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#8b754b] bg-[#111c2c] shadow-2xl">
          <div className="border-b border-white/10 px-5 py-4">
            <p className="text-lg text-[#e8d5ac]">
              {rooms[activeRoom].name}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              {rooms[activeRoom].subtitle}
            </p>
          </div>

          <div className="relative">
            <div
              ref={viewerRef}
              className="h-[380px] w-full bg-[#101827] sm:h-[480px] md:h-[600px]"
            />

            {loading && !error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#101827]">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#d8b875]/20 border-t-[#d8b875]" />

                <p className="text-sm tracking-widest text-[#d8b875]">
                  PREPARING YOUR EXPERIENCE...
                </p>
              </div>
            )}

            {error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#101827] px-5 text-center">
                <p className="font-serif text-2xl text-[#d8b875]">
                  Panorama unavailable
                </p>

                <p className="max-w-md text-sm text-gray-400">
                  We could not load this room's 360° image.
                  Please check the panorama image file.
                </p>

                <button
                  onClick={() => setRetry((previous) => previous + 1)}
                  className="rounded-full border border-[#d8b875] px-7 py-3 text-sm tracking-widest text-[#d8b875] transition hover:bg-[#d8b875] hover:text-[#101827]"
                >
                  TRY AGAIN
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
            <p className="text-sm text-gray-400">
              ↔ Drag to look around
              <span className="mx-3 text-gray-600">|</span>
              + Zoom in and out
            </p>

            <p className="text-xs text-gray-500">
              AURELIA INTERIOR EXPERIENCE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
