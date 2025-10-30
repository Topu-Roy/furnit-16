"use client";

import HeroImage from "@/Sofa-hero.png";
import { ChevronRight } from "lucide-react";
import { EB_Garamond, Geist } from "next/font/google";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["500"],
});

export default function Demo() {
  return (
    <div className="container mx-auto">
      <section className="flex size-full min-h-screen items-center justify-center">
        <div className="flex h-full min-h-[80dvh] flex-1 flex-col justify-center gap-4">
          <h1 className={`${ebGaramond.className} text-6xl leading-20 font-extrabold capitalize`}>
            Optimal organization meets exquisite design
          </h1>
          <article className={`${geistSans.className} text-muted-foreground text-lg font-medium`}>
            Transform your living spaces with our curated collection of premium, modern furniture designed for
            contemporary living.
          </article>
          <Button className="inline-flex w-min items-center justify-center gap-1 rounded-full px-6">
            Buy <ChevronRight size={16} />
          </Button>
        </div>
        <div className="relative flex h-full min-h-[80dvh] flex-1 items-center justify-center rounded-bl-[200px]">
          <div className="absolute top-1/2 left-0 h-[50%] w-full -translate-y-1/2 rounded-tl-full rounded-bl-full bg-blue-400/20"></div>
          <Image className="mix-blend-multiply" src={HeroImage} alt="" />
        </div>
      </section>
    </div>
  );
}
