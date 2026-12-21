import { Details } from "./Details";
import { stories } from "../data/stories";
import { Cover } from "./Cover";
import { useRef } from "react";
import { motion } from "framer-motion";
import { topPicks } from "../data/portfolio";
import { EASE, SectionHeading } from "./fx";
import { PosterBackdrop } from "./Poster";
import { RailButtons } from "./Rail";

export default function TopPicks() {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <>
      <SectionHeading
        kicker="Top 10 · career highlights"
        title="Savio's Top Picks"
      />
      <div className="group/rail relative">
        <div
          ref={rail}
          className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto py-6"
        >
          {topPicks.map((pick, i) => (
            <motion.div
              key={pick.id}
              className="group relative flex h-[350px] shrink-0 snap-start items-end sm:h-[390px]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{
                duration: 0.7,
                delay: Math.min(i, 5) * 0.06,
                ease: EASE,
              }}
            >
              <span
                aria-hidden
                className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(192,141,255,0.85)] sm:-mr-8"
                style={{
                  fontSize:
                    i === 9
                      ? "clamp(9rem, 22vw, 15rem)"
                      : "clamp(11rem, 26vw, 19rem)",
                  letterSpacing: i === 9 ? "-0.06em" : 0,
                }}
              >
                {i + 1}
              </span>
              <div className="relative z-10 h-[85%] w-[194px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[222px]">
                <Details id={pick.id} label={pick.title + " " + pick.label} />
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={pick.palette}>
                    <Cover art={stories[pick.id].art} variant="pick" />
                  </PosterBackdrop>
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-3.5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-bone drop-shadow-lg pr-6">
                    {pick.label}
                  </span>
                  <div>
                    <p className="font-display text-[1.75rem] leading-[0.92] tracking-wide text-bone">
                      {pick.title}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-snug text-bone/90">
                      {pick.detail}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </>
  );
}
