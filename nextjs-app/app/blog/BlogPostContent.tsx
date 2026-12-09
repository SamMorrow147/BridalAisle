import type { ReactNode } from 'react';
import Link from 'next/link';
import FAQ from '@/components/FAQ';
import type { BlogBlock, BlogFaq } from '@/app/lib/blog';

const RICH_TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const match of text.matchAll(RICH_TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const token = match[0];
    if (token.startsWith('**')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const [, label, href] = link;
        if (href.startsWith('/')) {
          nodes.push(
            <Link key={key} href={href}>
              {label}
            </Link>
          );
        } else {
          const newTab = href.startsWith('http') && !href.includes('bridalaislemn.com');
          nodes.push(
            <a
              key={key}
              href={href}
              {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {label}
            </a>
          );
        }
      }
    }
    last = index + token.length;
    key += 1;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function BlogBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading': {
            const Tag = block.level === 3 ? 'h3' : 'h2';
            return (
              <Tag key={i} className={block.level === 3 ? 'blog-post-subheading' : 'blog-post-heading'}>
                {block.text}
              </Tag>
            );
          }
          case 'paragraph':
            return (
              <p key={i}>
                <RichText text={block.text} />
              </p>
            );
          case 'list':
            return (
              <ul key={i} className="blog-post-list">
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'table':
            return (
              <div key={i} className="blog-table-wrap">
                <table className="blog-table">
                  <thead>
                    <tr>
                      {block.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, cellIndex) => (
                          <td key={`${row[0]}-${cellIndex}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'takeaways':
            return (
              <div key={i} className="blog-takeaways">
                {block.heading ? <h3>{block.heading}</h3> : null}
                <ul>
                  {block.items.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          case 'cta':
            return (
              <div key={i} className="blog-cta">
                <p>
                  <RichText text={block.text} />
                </p>
                <Link href={block.href} className="appointment-cta-btn">
                  {block.label}
                </Link>
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

export default function BlogPostContent({
  paragraphs,
  blocks,
  faqs,
}: {
  paragraphs?: string[];
  blocks?: BlogBlock[];
  faqs?: BlogFaq[];
}) {
  return (
    <>
      <div className="blog-post-body">
        {blocks && blocks.length > 0 ? (
          <BlogBlocks blocks={blocks} />
        ) : (
          paragraphs?.map((text) => <p key={text}>{text}</p>)
        )}
      </div>
      {faqs && faqs.length > 0 ? (
        <section className="blog-faq" aria-labelledby="blog-faq-heading">
          <h2 id="blog-faq-heading" className="blog-post-heading">
            Frequently Asked Questions
          </h2>
          <FAQ faqs={faqs} />
        </section>
      ) : null}
    </>
  );
}
