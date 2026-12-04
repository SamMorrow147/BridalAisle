import type { Metadata } from 'next';
import Link from 'next/link';
import NameOurBearCta from '@/components/NameOurBearCta';
import { SITE_URL } from '@/app/lib/site';

const PHOTO_ALT =
  "Bridal Aisle's carved wooden bear dressed in a tuxedo for The Woods Men's Suits";

export const metadata: Metadata = {
  title: "Help Us Name Our Bear | The Woods Men's Suits by Bridal Aisle",
  description:
    "Our tux-wearing wooden bear needs a name! Share your ideas on Facebook and help choose the face of The Woods Men's Suits at Bridal Aisle Boutique in Maple Grove, MN.",
  alternates: {
    canonical: '/name-our-bear',
  },
  openGraph: {
    title: 'Help Us Name Our Bear!',
    description:
      "Our tux-wearing wooden bear needs a name! Share your ideas on Facebook and help choose the face of The Woods Men's Suits at Bridal Aisle Boutique in Maple Grove, MN.",
    url: `${SITE_URL}/name-our-bear`,
    images: [
      {
        url: '/name-our-bear/name-our-bear-photo.jpg',
        width: 768,
        height: 1024,
        alt: PHOTO_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Help Us Name Our Bear!',
    description:
      "Our tux-wearing wooden bear needs a name! Share your ideas on Facebook and help choose the face of The Woods Men's Suits at Bridal Aisle Boutique in Maple Grove, MN.",
    images: ['/name-our-bear/name-our-bear-photo.jpg'],
  },
};

const steps = [
  {
    title: 'Comment your idea.',
    text: 'Leave your name suggestion in the comments on our Facebook post.',
  },
  {
    title: 'Submit as many as you like.',
    text: "Outdoorsy, dapper, funny or completely unique. We're open to everything.",
  },
  {
    title: 'Tag a friend.',
    text: 'Know someone with the perfect name? Tag them (optional!).',
  },
];

export default function NameOurBearPage() {
  return (
    <main className="bear-page">
      <section className="bear-hero">
        <figure className="bear-hero-photo">
          <img
            src="/name-our-bear/name-our-bear-photo.jpg"
            alt={PHOTO_ALT}
            width={768}
            height={1024}
          />
        </figure>
        <div className="bear-hero-copy">
          <p className="bear-kicker">The Woods Men&apos;s Suits</p>
          <h1 className="bear-title">Help Us Name Our Bear!</h1>
          <p className="bear-lede">
            If you&apos;ve been by the shop lately, you may have noticed a new addition outside Bridal Aisle Boutique. Our real wood-carved bear officially got dressed up in a tux, and he&apos;s ready to represent The Woods Men&apos;s Suits. Now he just needs one more thing: a name.
          </p>
          <NameOurBearCta location="page_hero" className="bear-btn">
            Suggest a Name on Facebook
          </NameOurBearCta>
        </div>
      </section>

      <section className="bear-section" aria-labelledby="bear-participate-title">
        <div className="bear-participate">
          <div className="bear-participate-copy">
            <h2 id="bear-participate-title">How to Participate</h2>
            <ol className="bear-steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="bear-step-num">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="bear-participate-photo">
            <img
              src="/name-our-bear/name-our-bear.png"
              alt="Side view of the carved wooden bear wearing a tan tuxedo"
              width={512}
              height={640}
            />
          </figure>
        </div>
      </section>

      <section className="bear-next" aria-labelledby="bear-next-title">
        <h2 id="bear-next-title">What Happens Next</h2>
        <p>
          We&apos;ll narrow it down to our favorite 3 to 5 names and let everyone vote on the winner in a future post. Follow us on Facebook so you don&apos;t miss it.
        </p>
        <NameOurBearCta location="page_next_steps" className="bear-btn">
          Go to the Post
        </NameOurBearCta>
      </section>

      <section className="bear-woods" aria-labelledby="bear-woods-title">
        <h2 id="bear-woods-title">The Woods Men&apos;s Suits</h2>
        <p>
          While you&apos;re visiting, don&apos;t forget that The Woods Men&apos;s Suits offers suits and tuxedos for both rental and purchase.
        </p>
        <Link href="/mens-suits" className="bear-btn bear-btn-line">
          Shop The Woods
        </Link>
      </section>
    </main>
  );
}
