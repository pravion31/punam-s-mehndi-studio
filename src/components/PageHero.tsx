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
    <section className="relative isolate flex min-h-[58vh] items-end overflow-hidden pt-28 pb-14 md:min-h-[64vh] md:pt-36 md:pb-20">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wine-deep via-wine-deep/85 to-wine/60" />
      <div className="container-luxe">
        <Reveal className="max-w-3xl">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1 className="mt-4 text-4xl leading-[1.06] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
              {subtitle}
            </p>
          ) : null}
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
