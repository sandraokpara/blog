import React from "react"
import Image from "next/image"

import { siteConfig } from "@/config/site"
import Video from "@/components/common/Video"
import FeaturedWorkSection from "@/components/sections/FeaturedWorkSection"
import RotatingTextSection from "@/components/sections/RotatingTextSection"

const { videos, poster, title, excerpt, headline, images } = siteConfig

// Rebuilt in the background at most every 5 minutes instead of on every visit.
export const revalidate = 300

export default function HomePage() {
  return (
    <div className="mt-24">
      <section className="grid grid-cols-1 space-y-32 lg:grid-cols-2 lg:space-y-0">
        <div className="col-span-2 flex flex-col items-end gap-8 space-y-16 lg:col-span-1 lg:space-y-0">
          <div className="grid grid-cols-1 place-items-center lg:grid-cols-2">
            <div>
              <Image
                src="/round-purple.png"
                alt={title}
                width={1080}
                height={1080}
                sizes="200px"
                className="h-[200px] w-[200px]"
              />
            </div>
            <div className="space-y-4 text-center lg:text-start">
              <h2 className="text-2xl font-medium">{title}</h2>
              <p className="text-base font-normal uppercase">{headline}</p>
              <p className="text-sm">{excerpt}</p>
            </div>
          </div>
          <RotatingTextSection />
        </div>
        <div className="col-span-2 space-y-2 lg:col-span-1 lg:mr-16">
          <p className="flex justify-end text-sm">
            <span>ecotourism, history</span>
          </p>
          <div className="flex h-[70svh] items-center justify-center">
            <Video
              src={videos}
              poster={poster}
              fallbackSrc={images[4]}
              title={title}
              className="h-full lg:-ml-12"
            />
          </div>
          <p className="text-sm">
            <span>fashion, art</span>
          </p>
        </div>
      </section>

      {/* @ts-expect-error */}
      <FeaturedWorkSection />
    </div>
  )
}
