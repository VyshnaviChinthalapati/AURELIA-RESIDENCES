
"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

type LightingMode = "day" | "sunset" | "night";
type ApartmentStatus = "Available" | "Reserved" | "Sold";

const lightingThemes = {
  day: {
    background: "#9ebbd2",
    ground: "#718477",
    body: "#263c52",
    ambient: 1.7,
    directional: 2.8,
    sunlight: "#fff1cf",
    window: "#c9e5f5",
    windowEmissive: "#91b9d0",
    windowIntensity: 0.25,
    landscape: "#496c50",
    water: "#42b9cf",
  },
  sunset: {
    background: "#a65e50",
    ground: "#51434a",
    body: "#202d43",
    ambient: 1.1,
    directional: 2,
    sunlight: "#ff9c62",
    window: "#ffe0a3",
    windowEmissive: "#e9a94c",
    windowIntensity: 1,
    landscape: "#385943",
    water: "#319db0",
  },
  night: {
    background: "#101a30",
    ground: "#182638",
    body: "#263b53",
    ambient: 1.15,
    directional: 1.1,
    sunlight: "#9bb8e8",
    window: "#ffe3a0",
    windowEmissive: "#ffc65c",
    windowIntensity: 2.5,
    landscape: "#294936",
    water: "#238da9",
  },
};

const statusStyles: Record<ApartmentStatus, string> = {
  Available: "bg-green-400/10 text-green-400 border-green-400/30",
  Reserved: "bg-orange-400/10 text-orange-300 border-orange-400/30",
  Sold: "bg-red-400/10 text-red-400 border-red-400/30",
};

// 54 fictional apartments: 38 Available, 8 Reserved, 8 Sold.
const apartmentStatuses: ApartmentStatus[] = [
  ...Array<ApartmentStatus>(38).fill("Available"),
  ...Array<ApartmentStatus>(8).fill("Reserved"),
  ...Array<ApartmentStatus>(8).fill("Sold"),
];

function getApartmentStatus(globalIndex: number): ApartmentStatus {
  const shuffledIndex = (globalIndex * 17) % 54;
  return apartmentStatuses[shuffledIndex];
}

function getApartments(floor: number) {
  return [
    {
      id: `A-${floor}01`,
      type: "2 BHK",
      area: "1,250 sq.ft.",
      bedrooms: 2,
      bathrooms: 2,
      balconies: 1,
      status: getApartmentStatus((floor - 1) * 3),
    },
    {
      id: `A-${floor}02`,
      type: "3 BHK",
      area: "1,680 sq.ft.",
      bedrooms: 3,
      bathrooms: 2,
      balconies: 2,
      status: getApartmentStatus((floor - 1) * 3 + 1),
    },
    {
      id: `A-${floor}03`,
      type: "3 BHK Premium",
      area: "2,100 sq.ft.",
      bedrooms: 3,
      bathrooms: 3,
      balconies: 2,
      status: getApartmentStatus((floor - 1) * 3 + 2),
    },
  ];
}

// TREE DECORATION
function LandscapeTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.12, 0.18, 1.3, 8]} />
        <meshStandardMaterial color="#73513a" />
      </mesh>

      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.8, 12, 12]} />
        <meshStandardMaterial color="#315e42" roughness={0.85} />
      </mesh>

      <mesh position={[0.35, 1.75, 0.1]}>
        <sphereGeometry args={[0.5, 10, 10]} />
        <meshStandardMaterial color="#42734d" roughness={0.85} />
      </mesh>

      <mesh position={[-0.3, 1.85, -0.1]}>
        <sphereGeometry args={[0.48, 10, 10]} />
        <meshStandardMaterial color="#527d4d" roughness={0.85} />
      </mesh>
    </group>
  );
}

// GARDEN LIGHT
function GardenLight({
  position,
  mode,
}: {
  position: [number, number, number];
  mode: LightingMode;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 1.3, 8]} />
        <meshStandardMaterial color="#b7a47b" metalness={0.8} />
      </mesh>

      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.13, 10, 10]} />
        <meshStandardMaterial
          color="#ffe1a1"
          emissive="#ffca72"
          emissiveIntensity={mode === "night" ? 3 : 0.4}
        />
      </mesh>

      {mode !== "day" && (
        <pointLight
          position={[0, 1.35, 0]}
          color="#ffc879"
          intensity={mode === "night" ? 2 : 0.7}
          distance={4}
        />
      )}
    </group>
  );
}

// LUXURY TOWER
function Tower({
  position,
  height,
  selectedFloor,
  mode,
  towerName,
}: {
  position: [number, number, number];
  height: number;
  selectedFloor: number;
  mode: LightingMode;
  towerName: string;
}) {
  const floors = 18;
  const theme = lightingThemes[mode];

  return (
    <group position={position}>
      {/* Main building structure */}
      <mesh position={[0, height / 2, 0]} castShadow>
        <boxGeometry args={[2.8, height, 2.7]} />
        <meshStandardMaterial
          color={theme.body}
          metalness={0.5}
          roughness={0.28}
        />
      </mesh>

      {/* Side architectural columns */}
      {[-1.42, 1.42].map((x) => (
        <mesh key={x} position={[x, height / 2, 1.36]}>
          <boxGeometry args={[0.08, height, 0.08]} />
          <meshStandardMaterial
            color="#d8bd83"
            metalness={0.85}
            emissive="#b58b4e"
            emissiveIntensity={mode === "night" ? 0.9 : 0.15}
          />
        </mesh>
      ))}

      {/* Floor windows and balconies */}
      {Array.from({ length: floors }).map((_, i) => {
        const floorNumber = i + 1;
        const isSelected = floorNumber === selectedFloor;

        return (
          <group key={i} position={[0, 0.3 + i * 0.52, 1.365]}>
            {[-0.8, 0, 0.8].map((x) => (
              <mesh key={x} position={[x, 0, 0]}>
                <boxGeometry args={[0.52, 0.34, 0.035]} />
                <meshStandardMaterial
                  color={isSelected ? "#fff0b8" : theme.window}
                  emissive={isSelected ? "#ffc65c" : theme.windowEmissive}
                  emissiveIntensity={
                    isSelected ? 2.8 : theme.windowIntensity
                  }
                  metalness={0.4}
                  roughness={0.18}
                />
              </mesh>
            ))}

            {/* Balcony platform */}
            <mesh position={[0, -0.23, 0.2]}>
              <boxGeometry args={[2.55, 0.07, 0.48]} />
              <meshStandardMaterial
                color={isSelected ? "#e8c77f" : "#a9b2b9"}
                metalness={0.6}
              />
            </mesh>

            {/* Balcony glass railing */}
            <mesh position={[0, -0.06, 0.42]}>
              <boxGeometry args={[2.45, 0.28, 0.025]} />
              <meshStandardMaterial
                color="#b8d4df"
                transparent
                opacity={0.35}
                metalness={0.7}
                roughness={0.1}
              />
            </mesh>

            {/* Selected floor highlight */}
            {isSelected && (
              <mesh position={[0, 0.02, 0.48]}>
                <boxGeometry args={[2.85, 0.055, 0.06]} />
                <meshStandardMaterial
                  color="#ffdc91"
                  emissive="#e3a53e"
                  emissiveIntensity={3}
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Roof feature */}
      <mesh position={[0, height + 0.3, 0]}>
        <boxGeometry args={[2.3, 0.6, 2.2]} />
        <meshStandardMaterial
          color="#d8bd83"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Rooftop glass feature */}
      <mesh position={[0, height + 0.8, 0]}>
        <boxGeometry args={[1.4, 0.35, 1.3]} />
        <meshStandardMaterial
          color="#a8c9dc"
          transparent
          opacity={0.65}
          metalness={0.7}
        />
      </mesh>

      {/* Tower name marker */}
      <mesh position={[0, height + 1.1, 0]}>
        <boxGeometry args={[1.1, 0.08, 0.08]} />
        <meshStandardMaterial
          color="#f0d69b"
          emissive="#d8bd83"
          emissiveIntensity={mode === "night" ? 2 : 0.3}
        />
      </mesh>
    </group>
  );
}

// SWIMMING POOL
function SwimmingPool({ mode }: { mode: LightingMode }) {
  const theme = lightingThemes[mode];

  return (
    <group position={[0, 0, 6.2]}>
      {/* Pool deck */}
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[8.5, 0.3, 4.8]} />
        <meshStandardMaterial color="#d3c4a4" roughness={0.65} />
      </mesh>

      {/* Pool water */}
      <mesh position={[0, 0.0, 0]}>
        <boxGeometry args={[7.8, 0.08, 4.1]} />
        <meshStandardMaterial
          color={theme.water}
          metalness={0.45}
          roughness={0.12}
          emissive={theme.water}
          emissiveIntensity={mode === "night" ? 0.65 : 0.15}
        />
      </mesh>

      {/* Pool edge */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[8.15, 0.08, 4.45]} />
        <meshStandardMaterial
          color="#f0e5d1"
          metalness={0.2}
          roughness={0.3}
        />
      </mesh>

      {/* Water inset on top of edge */}
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[7.8, 0.035, 4.1]} />
        <meshStandardMaterial
          color={theme.water}
          metalness={0.5}
          roughness={0.12}
          emissive={theme.water}
          emissiveIntensity={mode === "night" ? 0.8 : 0.15}
        />
      </mesh>

      {/* Poolside loungers */}
      {[-3.4, 3.4].map((x) => (
        <group key={x} position={[x, 0.08, 2.1]}>
          <mesh>
            <boxGeometry args={[0.8, 0.12, 1.5]} />
            <meshStandardMaterial color="#eee0c5" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// CLUBHOUSE
function Clubhouse({ mode }: { mode: LightingMode }) {
  return (
    <group position={[0, 0, -6]}>
      {/* Main clubhouse */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[6.5, 2.1, 3]} />
        <meshStandardMaterial
          color="#d0c0a2"
          metalness={0.35}
          roughness={0.4}
        />
      </mesh>

      {/* Glass front */}
      <mesh position={[0, 1.05, 1.53]}>
        <boxGeometry args={[4.8, 1.55, 0.035]} />
        <meshStandardMaterial
          color="#b5d6e4"
          transparent
          opacity={0.6}
          metalness={0.7}
          roughness={0.15}
          emissive="#c18b47"
          emissiveIntensity={mode === "night" ? 1.5 : 0.2}
        />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 2.2, 0]}>
        <boxGeometry args={[7, 0.18, 3.5]} />
        <meshStandardMaterial
          color="#d8bd83"
          metalness={0.65}
        />
      </mesh>

      {/* Entrance columns */}
      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, 0.9, 1.8]}>
          <boxGeometry args={[0.18, 1.8, 0.18]} />
          <meshStandardMaterial color="#e6d7b9" />
        </mesh>
      ))}
    </group>
  );
}

// LANDSCAPED TOWNSHIP
function TownshipLandscape({ mode }: { mode: LightingMode }) {
  const theme = lightingThemes[mode];

  const trees: [number, number, number][] = [
    [-7, 0, -5],
    [-8, 0, -1],
    [-7, 0, 4],
    [-8, 0, 8],
    [7, 0, -5],
    [8, 0, -1],
    [7, 0, 4],
    [8, 0, 8],
    [-4, 0, -9],
    [4, 0, -9],
    [-5, 0, 9],
    [5, 0, 9],
  ];

  return (
    <>
      {/* Main lawn */}
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[21, 0.22, 22]} />
        <meshStandardMaterial color={theme.landscape} />
      </mesh>

      {/* Walking paths */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.7, 18]} />
        <meshStandardMaterial color="#c9bda5" />
      </mesh>

      <mesh position={[0, 0.025, 2.7]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 1.3]} />
        <meshStandardMaterial color="#c9bda5" />
      </mesh>

      {/* Garden zones */}
      <mesh position={[-5.5, 0.02, 0]}>
        <boxGeometry args={[2.4, 0.12, 10]} />
        <meshStandardMaterial color="#385b3c" />
      </mesh>

      <mesh position={[5.5, 0.02, 0]}>
        <boxGeometry args={[2.4, 0.12, 10]} />
        <meshStandardMaterial color="#385b3c" />
      </mesh>

      {trees.map((position, index) => (
        <LandscapeTree
          key={index}
          position={position}
          scale={index % 3 === 0 ? 1.05 : 0.8}
        />
      ))}

      {/* Garden lighting */}
      {[
        [-5, 0, 5],
        [5, 0, 5],
        [-5, 0, -5],
        [5, 0, -5],
        [-2, 0, 9],
        [2, 0, 9],
      ].map((position, index) => (
        <GardenLight
          key={index}
          position={position as [number, number, number]}
          mode={mode}
        />
      ))}
    </>
  );
}

// MAIN 3D SCENE
function Scene({
  selectedFloor,
  mode,
}: {
  selectedFloor: number;
  mode: LightingMode;
}) {
  const theme = lightingThemes[mode];

  return (
    <>
      <color attach="background" args={[theme.background]} />
      <fog attach="fog" args={[theme.background, 30, 65]} />

      <ambientLight intensity={theme.ambient} />

      <directionalLight
        position={[8, 18, 10]}
        color={theme.sunlight}
        intensity={theme.directional}
      />

      <pointLight
        position={[-7, 10, 8]}
        color={mode === "night" ? "#f1c77c" : "#ffe0a3"}
        intensity={mode === "night" ? 32 : 8}
        distance={35}
      />

      <pointLight
        position={[7, 7, -5]}
        color="#d8bd83"
        intensity={mode === "night" ? 18 : 4}
        distance={25}
      />

      {/* Ground */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.3, 0]}
      >
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color={theme.ground} />
      </mesh>

      {/* Residential towers */}
      <Tower
        position={[-3.5, 0, -0.5]}
        height={10}
        selectedFloor={selectedFloor}
        mode={mode}
        towerName="A"
      />

      <Tower
        position={[3.5, 0, -1.3]}
        height={10}
        selectedFloor={selectedFloor}
        mode={mode}
        towerName="B"
      />

      {/* Township amenities */}
      <Clubhouse mode={mode} />
      <TownshipLandscape mode={mode} />
      <SwimmingPool mode={mode} />

      {/* Grand entrance plaza */}
      <mesh position={[0, -0.02, 10]}>
        <boxGeometry args={[9, 0.18, 2.8]} />
        <meshStandardMaterial
          color="#d4c3a3"
          metalness={0.3}
          roughness={0.5}
        />
      </mesh>

      {/* Entrance pillars */}
      {[-4, 4].map((x) => (
        <group key={x} position={[x, 0, 10]}>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[0.45, 2.4, 0.45]} />
            <meshStandardMaterial color="#d8bd83" metalness={0.6} />
          </mesh>

          <mesh position={[0, 2.5, 0]}>
            <boxGeometry args={[0.75, 0.18, 0.75]} />
            <meshStandardMaterial
              color="#f0d69b"
              emissive="#d8bd83"
              emissiveIntensity={mode === "night" ? 1.8 : 0.2}
            />
          </mesh>

          {mode === "night" && (
            <pointLight
              position={[0, 2.5, 0]}
              color="#ffc879"
              intensity={3}
              distance={5}
            />
          )}
        </group>
      ))}

      <OrbitControls
        target={[0, 4.5, 0]}
        enablePan={false}
        minDistance={11}
        maxDistance={36}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={0.25}
      />
    </>
  );
}

// APARTMENT FLOOR PLAN

function ApartmentFloorPlan({
  apartmentId,
  bedrooms,
  bathrooms,
  balconies,
}: {
  apartmentId: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
}) {
  return (
    <div className="mt-16 border-t border-white/10 pt-12">
      <p className="text-xs tracking-[0.3em] text-[#d8bd83]">
        RESIDENCE DETAILS
      </p>

      <h2 className="mt-3 text-3xl">Apartment Floor Plan</h2>

      <p className="mt-2 text-sm text-gray-400">
        {apartmentId} · {bedrooms} BHK · {bathrooms} Bathrooms
      </p>

      <div className="mt-8 grid grid-cols-2 gap-2 border-4 border-[#d8bd83] bg-[#172438] p-2 md:grid-cols-4">
        <div className="col-span-2 row-span-2 flex min-h-36 flex-col items-center justify-center border border-[#d8bd83]/50 bg-[#24374d] p-4">
          <span className="text-2xl">🛋️</span>
          <p className="mt-2 text-sm text-[#e8d5ad]">Living Room</p>
          <p className="text-xs text-gray-400">Spacious lounge</p>
        </div>

        {Array.from({ length: bedrooms }, (_, i) => (
          <div key={`bed-${i}`} className="flex min-h-28 flex-col items-center justify-center border border-[#d8bd83]/50 bg-[#1c3045] p-3">
            <span className="text-xl">🛏️</span>
            <p className="mt-2 text-sm text-[#e8d5ad]">Bedroom {i + 1}</p>
          </div>
        ))}

        {Array.from({ length: bathrooms }, (_, i) => (
          <div key={`bath-${i}`} className="flex min-h-28 flex-col items-center justify-center border border-[#d8bd83]/50 bg-[#1c3045] p-3">
            <span className="text-xl">🚿</span>
            <p className="mt-2 text-sm text-[#e8d5ad]">Bathroom {i + 1}</p>
          </div>
        ))}

        <div className="flex min-h-28 flex-col items-center justify-center border border-[#d8bd83]/50 bg-[#1c3045] p-3">
          <span className="text-xl">🍽️</span>
          <p className="mt-2 text-sm text-[#e8d5ad]">Kitchen</p>
        </div>

        <div className="flex min-h-28 flex-col items-center justify-center border border-[#d8bd83]/50 bg-[#293c4c] p-3">
          <span className="text-xl">🌿</span>
          <p className="mt-2 text-sm text-[#e8d5ad]">
            {balconies} Balcony{balconies > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-gray-500">
        Illustrative apartment layout · Not to scale
      </p>

      <div className="mt-8 text-center">
        <p className="mb-4 text-sm text-gray-400">
          Interested in {apartmentId}? Arrange a private viewing.
        </p>

        <a
          href="#contact"
          className="inline-flex bg-[#d8bd83] px-8 py-4 text-xs tracking-[0.2em] text-[#080f1c] hover:bg-[#ead6a9]"
        >
          BOOK A VIEWING →
        </a>
      </div>
    </div>
  );
}


// MAIN BUILDING COMPONENT
export default function Building3D() {
  const [selectedFloor, setSelectedFloor] = useState(1);
  const [selectedApartment, setSelectedApartment] = useState("A-101");
  const [lightingMode, setLightingMode] = useState<LightingMode>("day");

  const apartments = getApartments(selectedFloor);

  const activeApartment =
    apartments.find((a) => a.id === selectedApartment) ?? apartments[0];

  const lightingOptions: {
    id: LightingMode;
    label: string;
    icon: string;
  }[] = [
    { id: "day", label: "Day", icon: "☀️" },
    { id: "sunset", label: "Sunset", icon: "🌅" },
    { id: "night", label: "Night", icon: "🌙" },
  ];

  return (
    <div className="w-full">
      {/* LIGHTING MODE SELECTOR */}
      <div className="mx-auto mb-5 flex max-w-3xl flex-col items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#101a29] p-4 sm:flex-row">
        <div>
          <p className="text-xs tracking-[0.25em] text-[#d8bd83]">
            EXPLORE THE ATMOSPHERE
          </p>
          <p className="mt-1 text-sm text-gray-400">
            Experience Aurelia at different times of the day.
          </p>
        </div>

        <div className="flex gap-2">
          {lightingOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setLightingMode(option.id)}
              aria-pressed={lightingMode === option.id}
              className={`rounded-lg border px-4 py-3 text-sm transition duration-300 ${
                lightingMode === option.id
                  ? "border-[#d8bd83] bg-[#d8bd83] text-[#080f1c]"
                  : "border-white/15 text-gray-300 hover:border-[#d8bd83] hover:text-[#d8bd83]"
              }`}
            >
              <span className="mr-1">{option.icon}</span>
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D TOWNSHIP */}
      <div className="h-[420px] w-full overflow-hidden rounded-xl border border-[#d8bd83]/20 bg-[#101a29] sm:h-[520px] lg:h-[620px]">
        <Canvas
          camera={{ position: [18, 15, 23], fov: 42 }}
          dpr={[1, 1.5]}
        >
          <Scene
            selectedFloor={selectedFloor}
            mode={lightingMode}
          />
        </Canvas>
      </div>

      <p className="mt-3 text-center text-xs text-gray-500">
        Drag to explore the township · Scroll to zoom
      </p>

      {/* FLOOR SELECTOR */}
      <div className="mx-auto mt-5 max-w-3xl border border-white/10 bg-[#101a29] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#d8bd83]">
              SELECT YOUR FLOOR
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Choose a floor to explore its residences.
            </p>
          </div>

          <p className="text-xl text-[#d8bd83]">
            {String(selectedFloor).padStart(2, "0")}
            <span className="text-xs text-gray-500"> / 18</span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {Array.from({ length: 18 }, (_, i) => i + 1).map((floor) => (
            <button
              key={floor}
              onClick={() => {
                setSelectedFloor(floor);

                const nextApartments = getApartments(floor);
                const firstSelectable = nextApartments.find(
                  (apartment) => apartment.status !== "Sold"
                );

                setSelectedApartment(
                  firstSelectable?.id ?? nextApartments[0].id
                );
              }}
              className={`h-10 w-10 border text-xs transition ${
                selectedFloor === floor
                  ? "border-[#d8bd83] bg-[#d8bd83] text-[#080f1c]"
                  : "border-white/15 text-gray-300 hover:border-[#d8bd83] hover:text-[#d8bd83]"
              }`}
            >
              {floor}
            </button>
          ))}
        </div>
      </div>

      {/* APARTMENT CARDS */}
      <div className="mx-auto mt-12 max-w-5xl">
        <div className="mb-7">
          <p className="text-xs tracking-[0.3em] text-[#d8bd83]">
            FLOOR {selectedFloor} · RESIDENCE AVAILABILITY
          </p>

          <h2 className="mt-3 text-3xl">Choose Your Residence</h2>

          <p className="mt-2 text-sm text-gray-400">
            Explore apartment configurations and their availability.
          </p>
        </div>

        {/* STATUS GUIDE */}
        <div className="mb-6 flex flex-wrap items-center gap-4 border border-white/10 bg-[#101a29] p-4">
          <span className="text-xs tracking-widest text-gray-400">
            STATUS GUIDE
          </span>

          {(["Available", "Reserved", "Sold"] as ApartmentStatus[]).map(
            (status) => (
              <div key={status} className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    status === "Available"
                      ? "bg-green-400"
                      : status === "Reserved"
                        ? "bg-orange-300"
                        : "bg-red-400"
                  }`}
                />
                <span className="text-xs text-gray-300">{status}</span>
              </div>
            )
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {apartments.map((apartment) => (
            <button
              key={apartment.id}
              onClick={() => {
                if (apartment.status !== "Sold") {
                  setSelectedApartment(apartment.id);
                }
              }}
              disabled={apartment.status === "Sold"}
              className={`border p-6 text-left transition duration-300 ${
                selectedApartment === apartment.id
                  ? "border-[#d8bd83] bg-[#172438]"
                  : "border-white/10 bg-[#101a29] hover:border-[#d8bd83]/60"
              } ${
                apartment.status === "Sold"
                  ? "cursor-not-allowed opacity-60"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs tracking-widest text-[#d8bd83]">
                  {apartment.id}
                </span>

                <span
                  className={`rounded-full border px-3 py-1 text-[10px] ${statusStyles[apartment.status]}`}
                >
                  {apartment.status}
                </span>
              </div>

              <h3 className="mt-6 text-2xl">{apartment.type}</h3>

              <p className="mt-2 text-sm text-gray-400">
                {apartment.area}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                <div>
                  <p className="text-lg">{apartment.bedrooms}</p>
                  <p className="text-[10px] text-gray-500">Bedrooms</p>
                </div>

                <div>
                  <p className="text-lg">{apartment.bathrooms}</p>
                  <p className="text-[10px] text-gray-500">Bathrooms</p>
                </div>

                <div>
                  <p className="text-lg">{apartment.balconies}</p>
                  <p className="text-[10px] text-gray-500">Balconies</p>
                </div>
              </div>

              <p className="mt-6 text-xs tracking-widest text-[#d8bd83]">
                {apartment.status === "Sold"
                  ? "NOT AVAILABLE"
                  : selectedApartment === apartment.id
                    ? "SELECTED ✓"
                    : "VIEW APARTMENT →"}
              </p>
            </button>
          ))}
        </div>
        

        {/* DYNAMIC FLOOR PLAN */}
        <ApartmentFloorPlan
          apartmentId={activeApartment.id}
          bedrooms={activeApartment.bedrooms}
          bathrooms={activeApartment.bathrooms}
          balconies={activeApartment.balconies}
        />

        <p className="mt-6 text-center text-xs text-gray-500">
          Demonstration availability only. All apartment inventory is fictional.
        </p>
      </div>
    </div>
  );
}
