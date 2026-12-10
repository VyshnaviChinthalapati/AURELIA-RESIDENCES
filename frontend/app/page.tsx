
import Building3DLoader from "./components/Building3DLoader";
import VirtualTourLoader from "./components/VirtualTourLoader";
import ContactForm from "./components/ContactForm";
import Amenities from "./components/Amenities";
import Interiors from "./components/Interiors";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080f1c] text-[#f5f0e6]">
      {/* NAVIGATION */}
      <nav className="relative z-30 border-b border-white/10 bg-[#080f1c]/95 px-4 py-4 sm:px-6 md:px-16 md:py-5">
        <div className="flex items-center justify-between gap-3">
          <a href="#" className="shrink-0">
            <h1 className="text-lg tracking-[0.25em] text-[#d8bd83] sm:text-xl">
              AURELIA
            </h1>
            <p className="text-[9px] tracking-[0.45em] text-gray-400">
              RESIDENCES
            </p>
          </a>

          <div className="hidden gap-6 text-xs tracking-[0.15em] text-gray-300 lg:flex xl:gap-10">
            <a href="#about" className="transition hover:text-[#d8bd83]">
              ABOUT
            </a>
            <a href="#residences" className="transition hover:text-[#d8bd83]">
              RESIDENCES
            </a>
            <a href="#virtual-tour" className="transition hover:text-[#d8bd83]">
              360° TOUR
            </a>
            <a href="#amenities" className="transition hover:text-[#d8bd83]">
              AMENITIES
            </a>
            <a href="#contact" className="transition hover:text-[#d8bd83]">
              CONTACT
            </a>
          </div>

          <a
            href="#contact"
            className="shrink-0 border border-[#d8bd83] px-3 py-2.5 text-[9px] tracking-[0.12em] text-[#d8bd83] transition hover:bg-[#d8bd83] hover:text-[#080f1c] sm:px-5 sm:py-3 sm:text-[10px]"
          >
            BOOK A VIEWING
          </a>
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="mt-4 flex gap-6 overflow-x-auto pb-1 text-[10px] tracking-[0.15em] text-gray-300 lg:hidden">
          <a href="#about" className="shrink-0 hover:text-[#d8bd83]">
            ABOUT
          </a>
          <a href="#residences" className="shrink-0 hover:text-[#d8bd83]">
            RESIDENCES
          </a>
          <a href="#virtual-tour" className="shrink-0 hover:text-[#d8bd83]">
            360° TOUR
          </a>
          <a href="#amenities" className="shrink-0 hover:text-[#d8bd83]">
            AMENITIES
          </a>
          <a href="#contact" className="shrink-0 hover:text-[#d8bd83]">
            CONTACT
          </a>
        </div>
      </nav>

      {/* FULL-SCREEN 3D HERO */}
      <section className="relative">
        <div className="relative">
          <Building3DLoader />

          {/* HERO TEXT OVERLAY */}
          <div className="pointer-events-none absolute left-0 top-[145px] z-10 flex w-full items-center px-5 sm:px-10 md:top-[175px] md:px-16">
            <div className="max-w-xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#d8bd83]" />
                <p className="text-[9px] tracking-[0.3em] text-[#e5c98f] sm:text-xs sm:tracking-[0.4em]">
                  AN EXTRAORDINARY ADDRESS · HYDERABAD
                </p>
              </div>

              <h2 className="font-serif text-3xl leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Where architecture
                <br />
                meets{" "}
                <span className="italic text-[#e5c98f]">
                  extraordinary
                </span>
                <br />
                living.
              </h2>

              <p className="mt-5 max-w-md text-xs leading-6 text-gray-200 sm:text-sm sm:leading-7">
                Discover a new expression of luxury living.
                Thoughtfully designed residences, iconic architecture
                and experiences crafted around you.
              </p>

              <div className="pointer-events-auto mt-7 flex flex-wrap gap-3">
                <a
                  href="#residences"
                  className="bg-[#d8bd83] px-5 py-3 text-[10px] tracking-[0.15em] text-[#080f1c] transition hover:bg-[#ead6a9] sm:px-7 sm:py-4 sm:text-xs"
                >
                  EXPLORE RESIDENCES
                </a>

                <a
                  href="#about"
                  className="border border-white/50 bg-[#080f1c]/40 px-5 py-3 text-[10px] tracking-[0.15em] backdrop-blur-sm transition hover:border-[#d8bd83] hover:text-[#d8bd83] sm:px-7 sm:py-4 sm:text-xs"
                >
                  DISCOVER AURELIA
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-y border-white/10 bg-[#101a29] px-5 py-4 text-center">
          <p className="text-[10px] tracking-[0.25em] text-[#d8bd83] sm:text-xs">
            DRAG TO EXPLORE · SELECT A FLOOR · DISCOVER YOUR RESIDENCE
          </p>
        </div>
      </section>

      {/* PROJECT DETAILS */}
      <section
        id="about"
        className="grid gap-8 border-b border-white/10 px-5 py-14 sm:px-8 md:grid-cols-3 md:gap-10 md:px-16 md:py-16"
      >
        <div>
          <p className="text-xs tracking-[0.3em] text-[#d8bd83]">
            01 — LOCATION
          </p>
          <h3 className="mt-4 text-2xl">Hyderabad</h3>
          <p className="mt-2 text-sm text-gray-400">
            A distinguished urban address.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.3em] text-[#d8bd83]">
            02 — ARCHITECTURE
          </p>
          <h3 className="mt-4 text-2xl">Twin Towers</h3>
          <p className="mt-2 text-sm text-gray-400">
            A striking architectural statement.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.3em] text-[#d8bd83]">
            03 — LIFESTYLE
          </p>
          <h3 className="mt-4 text-2xl">Elevated Living</h3>
          <p className="mt-2 text-sm text-gray-400">
            Designed around extraordinary experiences.
          </p>
        </div>
      </section>

      {/* 360 DEGREE VIRTUAL TOUR */}
      <VirtualTourLoader />

      {/* AMENITIES */}
      <Amenities />

      {/* AURELIA APARTMENT INTERIORS */}
      <Interiors />

      {/* RESIDENCES */}
      <section
        id="residences"
        className="border-t border-white/10 px-5 py-16 text-center sm:px-8 md:px-16 md:py-20"
      >
        <p className="text-xs tracking-[0.4em] text-[#d8bd83]">
          YOUR HOME, YOUR STORY
        </p>
        <h2 className="mt-5 text-3xl sm:text-4xl">
          Explore the Residences
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
          Discover thoughtfully planned homes, explore floor layouts
          and find the residence that feels like yours.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="border-t border-white/10 px-5 py-14 text-center sm:px-8 md:px-16 md:py-16"
      >
        <h2 className="text-2xl sm:text-3xl">
          An experience beyond expectations.
        </h2>
        <p className="mt-4 text-sm text-gray-400">
          More to discover at Aurelia Residences.
        </p>
      </section>

      {/* CONTACT / BOOK A VIEWING */}
      <div id="contact">
        <ContactForm />
      </div>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-8 text-center text-[10px] tracking-widest text-gray-500 sm:text-xs">
        © 2026 AURELIA RESIDENCES · HYDERABAD
      </footer>
    </main>
  );
}
