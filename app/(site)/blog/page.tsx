import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { client } from "@/lib/sanity";
import { urlFor } from "@/lib/image";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Journal — Hisham & Associates",
  description:
    "Notes, commentary and reflections from the chambers on Indian law, jurisprudence and practice.",
};

export type Post = {
  _id: string;

  title: string;

  slug: string;

  excerpt: string | null;

  publishedAt: string;

  author: {
    _ref: string;
    _type: "reference";
  };

  mainImage: {
    _type: "image";
    asset: {
      _ref: string;
      _type: "reference";
    };
  };
};

async function getPosts() {
  return client.fetch(`
    *[_type=="post"] | order(publishedAt desc){
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      mainImage,
      author
    }
  `);
}

export default async function BlogPage() {
  const posts = await getPosts();

  console.log("postsss",posts);


  if (!posts.length) {
    return (
      <>
        <PageHero
          eyebrow="Journal"
          title="Notes from the chambers."
          intro="Considered reflections on Indian law, courtroom practice and the questions that occupy our work."
        />

        <section className="py-24 md:py-32">
          <div className="container-x text-center">
            <h2 className="text-3xl mb-4">No Articles Yet</h2>
            <p className="text-muted-foreground">
              Articles published through the chambers will appear here.
            </p>
          </div>
        </section>
      </>
    );
  }

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes from the chambers."
        intro="Considered reflections on Indian law, courtroom practice and the questions that occupy our work."
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          {/* Featured Post */}

          <Reveal>
            <article className="group grid lg:grid-cols-12 gap-10 lg:gap-16 pb-20 border-b border-border">
              <div className="lg:col-span-5 overflow-hidden">
                {featuredPost.mainImage ? (
                  <Image
                    src={urlFor(featuredPost.mainImage)
                      .width(1200)
                      .height(800)
                      .url()}
                    alt={featuredPost.title}
                    width={1200}
                    height={800}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="aspect-[4/3] bg-card border border-border flex items-center justify-center">
                    <span className="font-serif text-gold text-7xl opacity-30">
                      §
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-5 text-[0.7rem] tracking-[0.22em] uppercase">
                  <span className="text-gold">Featured</span>

                  <span className="w-6 h-px bg-border" />

                  <span className="text-muted-foreground">
                    {new Date(
                      featuredPost.publishedAt
                    ).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl leading-[1.1] mb-6 group-hover:text-gold transition-colors">
                  {featuredPost.title}
                </h2>

                <p className="text-foreground/80 leading-relaxed mb-8 max-w-xl">
                  {featuredPost.excerpt ||
                    "Read our latest legal insight from the chambers."}
                </p>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-3 text-sm tracking-[0.18em] uppercase text-gold hover:gap-5 transition-all w-fit"
                >
                  Read Article
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Blog Grid */}

          {remainingPosts.length > 0 && (
            <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {remainingPosts.map((post: Post, i: number) => (
                <Reveal key={post._id} delay={i * 0.05}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block border border-border overflow-hidden hover:border-gold/40 transition-colors"
                  >
                    {post.mainImage ? (
                      <div className="aspect-[16/10] overflow-hidden">
                        <Image
                          src={urlFor(post.mainImage)
                            .width(800)
                            .height(500)
                            .url()}
                          alt={post.title}
                          width={800}
                          height={500}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-card flex items-center justify-center">
                        <span className="font-serif text-gold text-5xl opacity-30">
                          §
                        </span>
                      </div>
                    )}

                    <div className="p-8">
                      <div className="text-[0.65rem] tracking-[0.22em] uppercase text-gold mb-4">
                        Legal Insight
                      </div>

                      <h3 className="text-2xl leading-tight mb-4 group-hover:text-gold transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                        {post.excerpt ||
                          "Read the full article for detailed legal insights and analysis."}
                      </p>

                      <div className="flex items-center justify-between text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground pt-5 border-t border-border">
                        <span>
                          {new Date(
                            post.publishedAt
                          ).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>

                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}