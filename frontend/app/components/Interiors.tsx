
"use client";

const interiors = [
  {
    number: "01",
    name: "Living Room",
    description:
      "An elegant living space with marble flooring, plush seating and warm wooden accents.",
    image:
      "https://puravankara-bangalore.com/puravankara-hennur/images/gallery/gallery-4.jpg",
  },
  {
    number: "02",
    name: "Master Bedroom",
    description:
      "A peaceful retreat featuring a king-size bed, upholstered headboard and soft lighting.",
    image:
      "https://embassys-citadel-worli.com/Renders/12_Bedroom%203.jpg",
  },
  {
    number: "03",
    name: "Modular Kitchen",
    description:
      "A functional modern kitchen with ivory cabinets, quartz counters and elegant lighting.",
    image:
      "https://d3gq2merok8n5r.cloudfront.net/abhinav/designs-sg-1633500163-pPxOT/1-2025-1736069156-Mlnx2/amj-1743666246-VNXDs/br-1744465164-i3GNq/28-1744468129-UD9oU.jpg",
  },
  {
    number: "04",
    name: "Private Balcony",
    description:
      "A relaxing outdoor space with glass railings, comfortable seating and city views.",
    image:
      "https://www.asblloft-hyderabad.com/images/gallery2.jpg",
  },
];

export default function Interiors() {
  return (
    <section
      id="interiors"
      className="bg-[#080f1c] px-5 py-24 text-[#f5f0e6] md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm tracking-[0.4em] text-[#d8b875]">
            THE AURELIA EXPERIENCE
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Interiors That Feel Like Home
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Discover thoughtfully designed spaces inspired by
            modern Hyderabad living, where timeless elegance
            meets everyday comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {interiors.map((item) => (
            <div key={item.number} className="group">
              <div className="relative h-[280px] overflow-hidden rounded-xl border border-[#d8b875]/20 sm:h-[340px]">
                <div
                  role="img"
                  aria-label={item.name}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url("${item.image}")`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080f1c]/90 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-6">
                  <p className="mb-2 text-xs tracking-[0.3em] text-[#d8b875]">
                    AURELIA / {item.number}
                  </p>

                  <h3 className="font-serif text-2xl text-white md:text-3xl">
                    {item.name}
                  </h3>
                </div>
              </div>

              <p className="mt-4 max-w-md text-sm leading-6 text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
