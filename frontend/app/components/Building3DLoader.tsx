
"use client";

import dynamic from "next/dynamic";

const Building3D = dynamic(() => import("./Building3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[550px] items-center justify-center text-[#d8bd83]">
      Loading 3D Experience...
    </div>
  ),
});

export default function Building3DLoader() {
  return <Building3D />;
}
