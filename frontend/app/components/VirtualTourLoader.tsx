
"use client";

import dynamic from "next/dynamic";

const VirtualTour = dynamic(() => import("./VirtualTour"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] items-center justify-center bg-[#080f1c] text-[#d8b875]">
      Loading 360° Virtual Tour...
    </div>
  ),
});

export default function VirtualTourLoader() {
  return <VirtualTour />;
}
