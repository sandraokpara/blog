import { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import ToggleCommentSection from "@/features/comments/components/ToggleCommentSection"
import { getComments } from "@/features/comments/lib/requests"
import { RichText } from "@graphcms/rich-text-react-renderer"

import { siteConfig } from "@/config/site"
import { abyssinica } from "@/lib/fonts"
import { getPosts } from "@/lib/requests"

interface PostPageProps {
  params: {
    slug: string
  }
}

// Rebuilt in the background at most every 5 minutes instead of on every visit.
export const revalidate = 300

// Pre-build every post at deploy time; new posts are built on first visit and then cached.
export async function generateStaticParams() {
  try {
    const posts = (await getPosts()) as { slug: string }[] | undefined
    return (posts ?? []).map((p) => ({ slug: p.slug }))
  } catch {
    return []
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPosts(params.slug)
  const comments = await getComments(params.slug)

  if (Array.isArray(post)) {
    return notFound()
  }

  return (
    <>
      <div className="mt-24 px-6 md:mt-12 md:px-12 lg:mt-6 lg:px-32">
        <article className="mt-16 flex flex-col items-center md:mt-20 lg:mt-24">
          <div className="prose max-w-3xl">
            <section className="flex flex-col items-center space-y-8 text-center">
              <h1 className="text-3xl font-light md:text-5xl lg:text-6xl lg:font-thin">
                {post?.title}
              </h1>
              <h3 className="text-xs font-medium md:text-sm">{post?.date}</h3>
              <div className="h-[60svh] w-full py-8 md:h-[70svh] lg:h-[80svh]">
                <Image
                  src={post?.coverImage.url}
                  alt={post?.title}
                  height={1000}
                  width={1000}
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </section>

            <section className={abyssinica.className}>
              <RichText
                content={post?.content.raw}
                renderers={{
                  p: ({ children }) => (
                    <p className="py-1 text-sm md:text-base">{children}</p>
                  ),
                  img: ({ src }) => (
                    <div className="flex justify-start py-6 lg:h-[60svh]">
                      {src && (
                        <Image
                          src={src}
                          alt="image"
                          height={1000}
                          width={1000}
                          sizes="(min-width: 768px) 768px, 100vw"
                          className="object-start h-full w-fit object-contain"
                        />
                      )}
                    </div>
                  ),
                }}
              />
            </section>
          </div>
        </article>
      </div>
      <ToggleCommentSection comments={comments} />
    </>
  )
}

export const generateMetadata = async ({
  params,
}: PostPageProps): Promise<Metadata> => {
  const { siteName, creator, url } = siteConfig
  const post = await getPosts(params.slug)

  if (Array.isArray(post)) {
    return {}
  }

  const title = post?.title
  const description = post?.excerpt
  const images = post?.coverImage.url

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: images,
          width: 200,
          height: 200,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
      creator,
      images,
    },
  }
}
