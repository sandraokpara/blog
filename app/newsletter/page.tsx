import React, { FC } from "react"

import Newsletter from "@/components/common/Newsletter"

interface NewsletterPageProps {}

// Rebuilt in the background at most every 5 minutes instead of on every visit.
export const revalidate = 300

const NewsletterPage: FC<NewsletterPageProps> = ({}) => {
  return (
    <section className="flex h-[70svh] flex-col items-center justify-center md:h-[80svh] lg:h-[90svh] xl:h-[100svh]">
      <Newsletter />
    </section>
  )
}

export default NewsletterPage
