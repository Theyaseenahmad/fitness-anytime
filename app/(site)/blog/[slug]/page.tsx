import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PortableText } from "@portabletext/react";

import { client } from "@/lib/sanity";
import { urlFor } from "@/lib/image";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const post = await client.fetch(
    `
    *[_type=="post" && slug.current==$slug][0]{
      title,
      excerpt
    }
    `,
    { slug }
  );


  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${post.title} | Hisham & Associates`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: Props) {
  const { slug } = await params;

  const post = await client.fetch(
  `
  *[_type=="post" && slug.current==$slug][0]{
    _id,
    title,
    excerpt,
    publishedAt,
    mainImage,
    body,
    "author": author->name
  }
  `,
  { slug }
);
  console.log("Fetched Post:", post);

  if (!post) {
    notFound();
  }

  return (
    <article>
      {/* Hero Image */}

      {post.mainImage && (
        <div className="relative h-[50vh] md:h-[65vh] overflow-hidden">
          <Image
            src={urlFor(post.mainImage)
              .width(2000)
              .height(1200)
              .url()}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      {/* Article Header */}

      <section className="py-16 md:py-24">
        <div className="container-x max-w-4xl">
          <div className="text-[0.7rem] tracking-[0.25em] uppercase text-gold mb-6">
            Legal Insight
          </div>

          <h1 className="font-serif text-4xl md:text-6xl leading-tight mb-8">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground border-b border-border pb-8">
            <span>
              {new Date(post.publishedAt).toLocaleDateString(
                "en-IN",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </span>

            {post.author && (
              <>
                <span>•</span>
                <span>{post.author}</span>
              </>
            )}
          </div>

          {post.excerpt && (
            <p className="mt-8 text-lg leading-relaxed text-foreground/80">
              {post.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Article Content */}

      <section className="pb-24 md:pb-32">
        <div className="container-x max-w-4xl">
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-foreground prose-p:text-foreground/85 prose-p:leading-8">
            <PortableText value={post.body} />
          </div>
        </div>
      </section>

      {/* Footer */}

      <section className="border-t border-border py-12">
        <div className="container-x max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-gold hover:gap-5 transition-all"
          >
            <ArrowLeft size={14} />
            Back to Journal
          </Link>
        </div>
      </section>
    </article>
  );
}