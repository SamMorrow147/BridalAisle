'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  NAME_OUR_BEAR_FB_URL,
  NAME_OUR_BEAR_POPUP_LIVE,
  trackNameOurBearClick,
} from '@/app/lib/nameOurBear';

const STORAGE_KEY = 'popup_name_our_bear_2026';

export default function NovemberEventPopup() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, '1');
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!NAME_OUR_BEAR_POPUP_LIVE) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = window.setTimeout(() => setOpen(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="nov-popup" role="dialog" aria-modal="true" aria-labelledby="nov-popup-title">
      <button className="nov-popup-backdrop" type="button" aria-label="Close" onClick={close} />
      <div className="nov-popup-card">
        <button className="nov-popup-close" type="button" aria-label="Close" onClick={close}>
          <span aria-hidden="true">×</span>
        </button>
        <div className="nov-popup-scroll">
          <img
            className="nov-popup-image"
            src="/name-our-bear/name-our-bear.png"
            alt="Carved wooden bear wearing a tuxedo outside Bridal Aisle Boutique"
          />
          <p className="nov-popup-kicker">The Woods Men&apos;s Suits</p>
          <h2 id="nov-popup-title" className="nov-popup-title">
            Help Us Name Our Bear!
          </h2>
          <p className="nov-popup-copy">
            Our carved wooden bear just got suited up in a tux, and he&apos;s ready to represent The Woods Men&apos;s Suits. Now he needs a name. Outdoorsy, dapper, funny, totally unique? Drop your ideas on our Facebook post!
          </p>
          <div className="nov-popup-actions">
            <a
              className="nov-popup-btn"
              href={NAME_OUR_BEAR_FB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackNameOurBearClick('popup')}
            >
              Suggest a Name on Facebook
            </a>
            <Link
              href="/name-our-bear"
              className="nov-popup-learn"
              onClick={(event) => {
                event.preventDefault();
                sessionStorage.setItem(STORAGE_KEY, '1');
                setOpen(false);
                router.push('/name-our-bear');
              }}
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
