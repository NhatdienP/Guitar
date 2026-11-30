'use client';

import MHeaderView from '@/views/mob/MHeaderView';
import { useSearchBox } from '@/lib/useSearchBox';

type Props = { query?: string; onQuery?: (q: string) => void; go?: unknown };

/**
 * Mobile header pill: logo, search, call and Zalo buttons.
 * No suggestion dropdown on phones: Enter / the magnifier opens the results page (/san-pham?q=…);
 * on /san-pham itself typing filters the list directly.
 */
export default function MHeader({ query, onQuery }: Props) {
  const search = useSearchBox(query, onQuery);
  const vm = {
    ...search,
    // Close the phone keyboard, then search (on /san-pham the list is already filtered).
    submit: (e: React.FormEvent) => {
      (document.activeElement as HTMLElement | null)?.blur();
      search.submit(e);
    },
  };
  return <MHeaderView vm={vm} />;
}
