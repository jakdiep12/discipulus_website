"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Reveal } from "./useScrollEffects";

function useCanHover() {
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover)");
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return canHover;
}
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface FeaturedCompany {
  name: string;
  company: string;
  desc: string;
  // Everything below is optional so an investment can be listed with
  // whatever assets exist yet. The card front degrades photo → logo →
  // wordmark text, and the back shows `desc` when there's no quote.
  url?: string;
  headshot?: string;
  logo?: string;
  testimonial?: string;
  logoInvert?: boolean;
  // Tailwind size override for the corner logo. Square or tall lockups
  // render tiny in the default wordmark-shaped box, so they set their own.
  logoClass?: string;
  // Short outcome badge shown in the card's top-right corner, e.g. "Acquired".
  tag?: string;
}

const founders: FeaturedCompany[] = [
  {
    name: "Peter Goldsborough",
    company: "Rune",
    url: "https://www.runetech.co/",
    headshot: "/founders/peter.jpg",
    logo: "/companies/rune.png",
    tag: "Acquired",
    desc: "AI-enabled predictive logistics for the military.",
    testimonial:
      "It's safe to say that the Discipulus Cohort was a game changing experience. The opportunity to learn from established entrepreneurs, dedicate time to creating my initial pitch deck and presenting it to world class investors was an incredible opportunity that every defense tech founder needs.",
  },
  {
    name: "Ted Feldmann",
    company: "Durin",
    url: "https://www.durin.com/",
    headshot: "/founders/ted.jpeg",
    logo: "/companies/durin.png",
    desc: "Autonomous drilling for mineral discovery.",
    testimonial:
      "What an incredible experience with Discipulus last week. Alongside 9 other focused, aligned, and moral young people I propelled myself and my startup with an intensity lacking most everywhere else. Excited for what is next for Discipulus!",
  },
  {
    name: "Augustus Doricko",
    company: "Rainmaker",
    url: "https://www.rainmaker.com/",
    headshot: "/speakers/augustus-doricko-bw.jpg",
    logo: "/companies/rainmaker.png",
    desc: "Weather modification technology.",
  },
  {
    name: "David Zagaynov",
    company: "Poseidon Aerospace",
    url: "https://poseidonaero.com/",
    headshot: "/founders/david.jpg",
    logo: "/companies/poseidon.png",
    logoInvert: true,
    desc: "Unmanned cargo aircraft for regional air freight and contested defense logistics.",
  },
  {
    name: "Halen Mattison",
    company: "General Galactic",
    url: "https://www.gengalactic.com/",
    headshot: "/founders/halen.png",
    logo: "/companies/gengalactic.png",
    desc: "Advanced spacecraft for sustained maneuver and more time on-mission.",
  },
  {
    name: "Denver Rayburn",
    company: "Framework",
    url: "https://framework.co/",
    headshot: "/founders/denver.png",
    logo: "/companies/framework.png",
    desc: "Building the future of apparel manufacturing.",
    testimonial:
      "DV packed more value into a week than others could in a quarter. The intensity, a hallmark of El Segundo, was exceptional, propelling our company forward. The DV team quarterbacked our fundraising efforts, orchestrating back-to-back meetings with world-class operators and investors. If you're looking to generate significant momentum in your company's early stages, this is the definitive program.",
  },
  {
    name: "Johnny Ni",
    company: "Vanguard Defense",
    url: "https://www.vanguarddefense.us/",
    headshot: "/founders/johnny.jpeg",
    logo: "/companies/vanguard.png",
    desc: "Accelerating electronic defense capabilities.",
    testimonial:
      "Discipulus Cohort was the launchpad Vanguard needed to transform our vision into reality. Since joining, we've raised a pre-seed round, initiated a CRADA partnership, and are in talks with some large customers for our product integration. The guidance, network, and momentum we gained through Discipulus have been instrumental in driving both our tech and partnerships forward.",
  },
  {
    name: "Elliot Forcier-Poirier",
    company: "Watoga",
    url: "https://www.watoga.tech/",
    headshot: "/founders/elliot.png",
    logo: "/companies/watoga.png",
    desc: "AI Co-pilot for mining.",
    testimonial:
      "Everyone in our cohort was mission aligned from day one and it created a profound bond between everyone in the batch. DV condensed several months of value in just a week. It set the stage immensely well for our pre-seed round and the team was there throughout the process to help us succeed. Discipulus will be ground-zero for many generational companies and will definitely be a significant factor in restoring western prosperity.",
  },
  {
    name: "Constantin Whitmire",
    company: "1AU Technologies",
    url: "https://www.1autechnologies.com/",
    headshot: "/founders/constantin.jpg",
    logo: "/companies/1aulogo.png",
    desc: "Next-generation photonic systems.",
    testimonial:
      "Jakob is a patriot, whose intense dynamism throughout the program was infectious. Beyond the Cohort, DVs mix of industry acumen and extensive network has allowed us to grow quickly without compromising our core mission. Can't wait to see what's next for El Segundo!",
  },
  {
    name: "Fed Chávez-Torres",
    company: "Tex",
    url: "https://tex.pro/",
    headshot: "/founders/fed.png",
    logo: "/companies/tex.png",
    logoInvert: true,
    logoClass: "w-[52px] sm:w-[62px] h-[52px] sm:h-[62px]",
    desc: "Intelligence for equipment procurement & sales.",
    testimonial:
      "From day one, Discipulus brought together founders who were deeply mission-aligned and serious about building enduring American companies. That alignment created trust, speed, and an uncommon sense of purpose. It's rare to find a program that pushes this hard while staying true to first principles.",
  },
  {
    name: "Dylan McGuire",
    company: "Aleph",
    url: "https://alephsurgical.com/",
    headshot: "/founders/dylan.png",
    logo: "/companies/aleph.png",
    logoInvert: true,
    desc: "Autonomous surgical robots bringing frontier embodied AI into the operating room.",
    testimonial:
      "Discipulus brings together talented, ambitious founders who believe America can and should be building the future — and backs that belief with the funding to make it happen.",
  },
  {
    name: "Jared West",
    company: "Western Chemicals",
    url: "https://www.westernchemicals.com/",
    headshot: "/founders/jared.png",
    logo: "/companies/westernchemicals.png",
    logoInvert: true,
    desc: "Turning wastewater into the world's cheapest fuels.",
    testimonial:
      "The Discipulus Cohort was one of the best experiences of my life. The density of engineering talent among the founders in the cohort is unmatched, and each founder pushes one another to become stronger, smarter, and better at building their company. The Discipulus Ventures team provides expert training for fundraising and company operations which enabled us to close an oversubscribed pre-seed fundraise in 1 month. Couldn't be more grateful for my experience with DV, and can't wait to see the next batch of exceptional American founders!",
  },
  {
    name: "Eric Olszewski",
    company: "Actinide",
    url: "https://www.actinideinc.com/",
    headshot: "/founders/eric.png",
    logo: "/companies/actinide.png",
    logoInvert: true,
    logoClass: "w-[200px] sm:w-[225px] h-[38px] sm:h-[46px]",
    desc: "Building America's scalable, U.S.-owned isotope separation platform.",
    testimonial:
      "Discipulus gave us the highest ROI of any accelerator I have ever participated in. Jakob and his team worked diligently to help us craft the messaging of our highly technical business that ultimately led to a seed round that far exceeded what we had projected. If you are building something ambitious, I cannot recommend Discipulus enough.",
  },
  {
    name: "Garrow Geer",
    company: "Indigo Ethylene",
    url: "https://indigoethylene.com/",
    headshot: "/founders/garrow.jpg",
    logo: "/companies/indigo-ethylene.png",
    desc: "Producing ethylene 30% cheaper and 60% greener than anyone else on Earth.",
  },
  {
    name: "Ulys Sorok",
    company: "GRAM",
    url: "https://gram.sr/",
    headshot: "/founders/ulys.png",
    logo: "/companies/gram.png",
    desc: "Self-replicating insectoid robots for heavy industry and space.",
  },
  {
    name: "Ruairi McLoughlin",
    company: "Anaula",
    url: "https://anaula.bio/",
    headshot: "/founders/ruairi.jpg",
    logo: "/companies/anaula.png",
    desc: "Autonomous bioreactors for pharmaceutical and biological production.",
  },
  {
    name: "Allen Cheng",
    company: "Altered Systems",
    url: "https://altered.systems/",
    headshot: "/founders/allen.jpg",
    logo: "/companies/altered-systems.png",
    desc: "Automated apparel handling.",
  },
  {
    name: "Blake Mouser",
    company: "Autofac",
    url: "https://autofacind.com/",
    headshot: "/founders/blake.jpg",
    logo: "/companies/autofac.png",
    desc: "Automated fluid lines for launch vehicles and spacecraft, from quote to delivered part.",
  },
  {
    name: "Caleb Ho",
    company: "Blitzpanel",
    url: "https://blitzpanel.com/",
    headshot: "/founders/caleb.jpg",
    logo: "/companies/blitzpanel.png",
    desc: "The default way industrial control panels are built, with 10x faster lead times.",
  },
  {
    name: "Robert Karklinsh",
    company: "Elastium",
    url: "https://elastium.io/",
    headshot: "/founders/robert-karklinsh.jpg",
    logo: "/companies/elastium.png",
    desc: "Autonomous footwear factories in America.",
  },
  {
    name: "JR Miller",
    company: "Hedges",
    url: "https://hedges.app/",
    headshot: "/founders/jr-miller.jpg",
    logo: "/companies/hedges.png",
    logoClass: "w-[64px] sm:w-[74px] h-[56px] sm:h-[66px]",
    desc: "Fuel price hedging that turns volatile commodity costs into a fixed line item.",
  },
  {
    name: "Kai Dougan",
    company: "Lark Aeronautics",
    url: "https://lark.aero/",
    headshot: "/founders/kai.jpg",
    logo: "/companies/lark.png",
    desc: "Automated SOSA test tools for defense avionics.",
  },
  {
    name: "Nico Bisso",
    company: "Laurus",
    url: "https://laurusag.tech/",
    headshot: "/founders/nico.jpg",
    logo: "/companies/laurus.png",
    desc: "Reinventing urban farming to bring hyper-local, affordable fresh food to cities.",
  },
  {
    name: "Miguel Arratia",
    company: "NanduX",
    url: "https://nandux.net/",
    headshot: "/founders/miguel.jpg",
    logo: "/companies/nandux.png",
    desc: "Subterranean sensing that finds mineral deposits before the drilling starts.",
  },
  {
    name: "Aaron Goodman",
    company: "Petra Power",
    url: "https://petrapower.com/",
    headshot: "/founders/aaron.jpg",
    logo: "/companies/petra-power.png",
    desc: "Hyper-efficient, fuel-flexible solid oxide fuel cells for data centers and defense.",
  },
];

const FounderCard: React.FC<{ founder: typeof founders[number] }> = ({ founder }) => {
  // Same a11y pattern as SpeakerCard — drop role="button" + tabIndex (a
  // button containing an <a> is invalid) and let keyboard focus on the
  // back-side link drive the flip via focus-flipped state.
  const [flipped, setFlipped] = useState(false);
  const [focusFlipped, setFocusFlipped] = useState(false);
  const canHover = useCanHover();
  const isFlipped = flipped || focusFlipped;

  return (
    <div
      className="relative aspect-square cursor-pointer [perspective:1000px] w-full text-left"
      onClick={() => setFlipped(!flipped)}
      onMouseEnter={canHover ? () => setFlipped(true) : undefined}
      onMouseLeave={canHover ? () => setFlipped(false) : undefined}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 ease-8vc-out [transform-style:preserve-3d] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front — founder photo when we have one; otherwise the company
            logo centred on the card, falling back to a wordmark in type. */}
        <div className="absolute inset-0 [backface-visibility:hidden] overflow-hidden border border-white/10">
          {founder.tag && (
            <span className="absolute top-5 sm:top-7 right-5 sm:right-7 z-10 bg-white text-navy font-mono text-[0.62rem] sm:text-[0.7rem] font-semibold tracking-[0.16em] uppercase px-2.5 py-1 sm:px-3 sm:py-1.5">
              {founder.tag}
            </span>
          )}
          {founder.headshot ? (
            <>
              <Image
                src={founder.headshot}
                alt={founder.name}
                fill
                sizes="(max-width: 768px) 90vw, 600px"
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
              {founder.logo && (
                <div className="absolute top-5 sm:top-7 left-5 sm:left-7 right-5 sm:right-7 flex items-center">
                  <Image
                    src={founder.logo}
                    alt={`${founder.company} logo`}
                    width={180}
                    height={42}
                    sizes="180px"
                    className={`${founder.logoClass ?? "w-[160px] sm:w-[180px] h-[34px] sm:h-[42px]"} object-contain object-left grayscale drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]${
                      founder.logoInvert ? " brightness-0 invert" : ""
                    }`}
                  />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                <div className="font-freight text-[1.4rem] sm:text-[1.6rem] font-normal tracking-tight text-white leading-tight">
                  {founder.name}
                </div>
              </div>
            </>
          ) : (
            <div className="absolute inset-0 bg-navy-3 flex items-center justify-center p-8 sm:p-10">
              {founder.logo ? (
                <Image
                  src={founder.logo}
                  alt={`${founder.company} logo`}
                  width={340}
                  height={80}
                  sizes="340px"
                  className={`w-full max-w-[200px] sm:max-w-[260px] h-auto object-contain grayscale${
                    founder.logoInvert ? " brightness-0 invert" : ""
                  }`}
                />
              ) : (
                <span className="font-freight text-[1.5rem] sm:text-[1.85rem] font-normal tracking-tight text-white/90 text-center leading-tight">
                  {founder.company}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Back — testimonial fills the card */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-navy-3 border border-white/10 flex flex-col p-4 sm:p-6 lg:p-7 overflow-hidden">
          {founder.testimonial ? (
            <blockquote className="relative flex-1 flex items-center justify-center min-h-0">
              <span
                aria-hidden
                className="absolute -top-1 left-0 font-freight text-white/10 text-[2.25rem] sm:text-[3.5rem] leading-none select-none"
              >
                “
              </span>
              <p className="relative font-freight italic text-white text-[0.82rem] sm:text-[1.05rem] lg:text-[1.15rem] leading-[1.55] sm:leading-[1.65] tracking-tight text-center px-2 sm:px-3 max-h-full overflow-y-auto">
                {founder.testimonial}
              </p>
            </blockquote>
          ) : (
            <div className="relative flex-1 flex items-center justify-center min-h-0">
              <p className="font-freight text-white text-[0.9rem] sm:text-[1.1rem] lg:text-[1.2rem] leading-[1.55] sm:leading-[1.65] tracking-tight text-center px-2 sm:px-3 max-h-full overflow-y-auto">
                {founder.desc}
              </p>
            </div>
          )}
          <div className="mt-2 pt-2 sm:mt-3 sm:pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-[0.62rem] sm:text-[0.72rem]">
            <span className="font-mono text-white/65 tracking-[0.12em] uppercase truncate">
              {founder.name === founder.company
                ? founder.company
                : `${founder.name} · ${founder.company}`}
            </span>
            {founder.url && (
              <a
                href={founder.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 font-mono text-white/65 tracking-[0.12em] uppercase hover:text-white focus-visible:outline-none focus-visible:text-[#f7e3b5] transition-colors"
                onClick={(e) => e.stopPropagation()}
                onFocus={() => setFocusFlipped(true)}
                onBlur={() => setFocusFlipped(false)}
              >
                Visit →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const FounderOutcomes: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    // scroll-mt offsets the sticky navbar (which grows with the logo at
    // each breakpoint) so #outcomes jumps land below it, not under it.
    <section
      id="outcomes"
      className="relative py-20 sm:py-24 text-white bg-navy overflow-hidden scroll-mt-[74px] sm:scroll-mt-[92px] md:scroll-mt-[116px] lg:scroll-mt-[150px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(920px 820px at 82% 18%, rgba(60,100,170,0.42), transparent 68%), radial-gradient(860px 760px at 10% 88%, rgba(140,90,200,0.38), transparent 68%), radial-gradient(720px 640px at 50% 55%, rgba(64,180,190,0.28), transparent 70%)",
        }}
      />
      <div className="relative max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
        <Reveal>
          <h2 className="font-freight text-[1.75rem] sm:text-[2.1rem] font-normal leading-tight text-white underline-reveal mb-8 sm:mb-10">
            Featured Investments.
          </h2>
        </Reveal>
        <div className="w-full max-w-5xl mx-auto px-2 sm:px-10 md:px-16">
          <Carousel
            opts={{
              align: "start",
              loop: true,
              containScroll: false,
              slidesToScroll: 1,
            }}
            className="w-full"
          >
            <CarouselContent className="items-stretch ml-0">
              {founders.map((founder, index) => (
                <CarouselItem
                  key={founder.name}
                  className="min-w-0 pl-0"
                  style={{
                    flexBasis: isMobile ? "90%" : "calc(50% - 1rem)",
                    marginRight: "2rem",
                  }}
                >
                  <FounderCard founder={founder} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="md:-left-14 -left-2 bg-white text-navy hover:!bg-navy hover:!text-white hidden sm:flex" />
            <CarouselNext className="md:-right-14 -right-2 bg-white text-navy hover:!bg-navy hover:!text-white hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FounderOutcomes;
