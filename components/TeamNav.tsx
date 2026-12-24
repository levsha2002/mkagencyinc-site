'use client';

import { useEffect, useRef, useState } from 'react';
import type { TeamMember } from '@/lib/team-data';

export default function TeamNav({ members }: { members: TeamMember[] }) {
  const [active, setActive] = useState(members[0]?.slug);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        // Prefer the first roster card in the observation band so a later
        // card cannot steal the highlight when two cards are on screen.
        const firstVisible = members.find((m) => visible.has(m.slug));
        if (firstVisible) setActive(firstVisible.slug);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    members.forEach((m) => {
      const el = document.getElementById(m.slug);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [members]);

  const scrollTo = (slug: string) => {
    setActive(slug);
    document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className="team-nav" aria-label="Jump to team member">
      <ul>
        {members.map((m) => (
          <li key={m.slug}>
            <button
              type="button"
              className={active === m.slug ? 'on' : ''}
              onClick={() => scrollTo(m.slug)}
            >
              {m.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
