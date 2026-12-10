
const amenities = [
  {
    icon: "🏊",
    name: "Infinity Swimming Pool",
    description: "Unwind with a refreshing experience.",
  },
  {
    icon: "🏋️",
    name: "Fitness Centre",
    description: "A modern space for your wellness routine.",
  },
  {
    icon: "🌳",
    name: "Landscaped Gardens",
    description: "Beautiful green spaces for peaceful moments.",
  },
  {
    icon: "🥂",
    name: "Luxury Clubhouse",
    description: "An elegant space to connect and celebrate.",
  },
  {
    icon: "🛝",
    name: "Children's Play Area",
    description: "A safe and joyful space for little ones.",
  },
  {
    icon: "🛡️",
    name: "24/7 Security",
    description: "Round-the-clock security for peace of mind.",
  },
];

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="bg-[#101a29] px-5 py-24 text-[#f5f0e6] md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-xs tracking-[0.4em] text-[#d8bd83]">
            THE AURELIA LIFESTYLE
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Designed Around You
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400">
            Discover thoughtfully curated spaces and premium amenities
            designed to make everyday living extraordinary.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((amenity, index) => (
            <div
              key={amenity.name}
              className="group border border-white/10 bg-[#172438] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#d8bd83]/60"
            >
              <span className="text-4xl">{amenity.icon}</span>

              <p className="mt-7 text-xs tracking-[0.25em] text-[#d8bd83]">
                0{index + 1}
              </p>

              <h3 className="mt-3 font-serif text-2xl">
                {amenity.name}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
