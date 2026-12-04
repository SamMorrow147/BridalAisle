'use client';

import {
  NAME_OUR_BEAR_FB_URL,
  trackNameOurBearClick,
  type NameOurBearClickLocation,
} from '@/app/lib/nameOurBear';

export default function NameOurBearCta({
  location,
  className,
  children,
}: {
  location: NameOurBearClickLocation;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className={className}
      href={NAME_OUR_BEAR_FB_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackNameOurBearClick(location)}
    >
      {children}
    </a>
  );
}
