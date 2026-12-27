import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, subtitle, image, imageAlt, children }: Props) {
  return (
    <section className="relative isolate flex min-h-[48vh] sm:min-h-[54vh] md:min-h-[64vh] items-end overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-14 md:pt-36 md:pb-20">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] md:object-center brightness-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950/85 via-neutral-950/50 to-neutral-950/35" />
      <div className="container-luxe">
        <Reveal className="max-w-3xl">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1 className="mt-3 sm:mt-4 text-3xl leading-[1.12] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-3 sm:mt-5 max-w-xl text-xs sm:text-sm leading-relaxed text-ivory/80 md:text-base">
              {subtitle}
            </p>
          ) : null}
          {children ? <div className="mt-6 sm:mt-8 flex flex-wrap gap-2.5 sm:gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
