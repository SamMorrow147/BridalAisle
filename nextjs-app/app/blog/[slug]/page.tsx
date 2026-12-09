import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE_URL } from '@/app/lib/site';
import { getAllSlugs, getPostBySlug } from '@/app/lib/blog';
import BlogPostContent from '../BlogPostContent';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Not Found' };
  }
  const image = post.image
    ? {
        url: post.image,
        alt: post.imageAlt ?? post.title,
      }
    : undefined;

  return {
    title: post.seoTitle ?? `${post.title} | Bridal Aisle Boutique Blog`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.image ? `${SITE_URL}${post.image}` : undefined;

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const articleSchema = post.storeDescription
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: imageUrl,
        datePublished: post.date,
        author: {
          '@type': 'Organization',
          name: 'Bridal Aisle Boutique',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Bridal Aisle Boutique',
          url: SITE_URL,
        },
        mainEntityOfPage: pageUrl,
        keywords: post.keywords,
      }
    : null;

  const storeSchema = post.storeDescription
    ? {
        '@context': 'https://schema.org',
        '@type': 'ClothingStore',
        name: 'Bridal Aisle Boutique',
        url: SITE_URL,
        image: imageUrl,
        telephone: '(763) 220-2319',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '15825 95th Avenue North',
          addressLocality: 'Maple Grove',
          addressRegion: 'MN',
          postalCode: '55369',
          addressCountry: 'US',
        },
        areaServed: [
          'Maple Grove MN',
          'Osseo MN',
          'Plymouth MN',
          'Brooklyn Park MN',
          'Minneapolis MN',
          'Twin Cities metro',
        ],
        sameAs: [
          'https://www.facebook.com/BridalAisleMN',
          'https://www.instagram.com/bridal.aisle.mn',
        ],
        description: post.storeDescription,
      }
    : null;

  return (
    <main className="page-container">
      {articleSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      ) : null}
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      {storeSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }}
        />
      ) : null}
      <article className="blog-section">
        <div className="blog-container">
          <p className="blog-back">
            <Link href="/blog">← Our Blog</Link>
          </p>
          <div className="blog-post-header">
            <time className="blog-date" dateTime={post.date}>
              {new Date(post.date + 'T12:00:00').toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <h1>{post.title}</h1>
            {post.image ? (
              <figure className="blog-banner">
                <img src={post.image} alt={post.imageAlt ?? ''} />
                {post.imageCredit ? <figcaption>Photo: {post.imageCredit}</figcaption> : null}
              </figure>
            ) : null}
          </div>
          <BlogPostContent paragraphs={post.paragraphs} blocks={post.blocks} faqs={post.faqs} />
          <p className="blog-back blog-back-bottom">
            <Link href="/blog">← Back to Our Blog</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
