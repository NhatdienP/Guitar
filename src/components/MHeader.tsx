'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import MHeaderView from '@/views/mob/MHeaderView';
import SearchSuggest from '@/components/SearchSuggest';
import MFloatContact from '@/components/MFloatContact';
import { useSearchBox } from '@/lib/useSearchBox';

type Props = { query?: string; onQuery?: (q: string) => void; go?: unknown };

/**
 * Mobile header in one row: logo, search, cart. Hotline + Zalo float in a corner (MFloatContact).
 *
 * Search on phones: as soon as the visitor types, the header turns into a full-screen search page
 * (back arrow + the same input, so the keyboard stays open) with the matching guitars below.
 * It adds a history entry, so the phone's Back button / gesture closes it. Picking a guitar or
 * "Xem tất cả" replaces that entry, so Back from the guitar returns to the page the visitor was on.
 * On /san-pham itself typing filters the list directly, as before.
 */
export default function MHeader({ query, onQuery }: Props) {
  const search = useSearchBox(query, onQuery);
  const router = useRouter();
  const hdrRef = useRef<HTMLElement>(null);
  const [page, setPage] = useState(false);
  const [top, setTop] = useState(0);

  const openPage = () => {
    if (page) return;
    window.history.pushState(window.history.state, '');
    setPage(true);
  };

  // The header is shorter on the search page (search row only), so measure it once that is shown.
  useLayoutEffect(() => {
    if (page) setTop(hdrRef.current?.getBoundingClientRect().bottom ?? 64);
  }, [page]);

  useEffect(() => {
    if (!page) return;
    const onPop = () => setPage(false);
    window.addEventListener('popstate', onPop);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('popstate', onPop);
      document.body.style.overflow = overflow;
    };
  }, [page]);

  const go = (href: string) => {
    setPage(false);
    router.replace(href);
  };

  const vm = {
    ...search,
    hdrRef,
    page,
    back: () => window.history.back(),
    // Tapping the box again with a query still in it reopens the search page.
    focus: () => {
      search.focus();
      if (!search.live && search.q.trim()) openPage();
    },
    typeQ: (e: ChangeEvent<HTMLInputElement>) => {
      search.typeQ(e);
      if (!search.live && e.target.value.trim()) openPage();
    },
    submit: (e: FormEvent) => {
      e.preventDefault();
      (document.activeElement as HTMLElement | null)?.blur();
      if (search.live) return;
      if (page) go(search.searchHref);
      else router.push(search.searchHref);
    },
  };

  const suggest = { ...search.suggest, show: true, replace: true, pick: () => setPage(false) };

  return (
    <>
      <MHeaderView vm={vm} />
      {!page && <MFloatContact />}
      {page &&
        createPortal(
          <div className="jg-msr" style={{ top }}>
            <SearchSuggest s={suggest} variant="page" />
          </div>,
          document.body,
        )}
    </>
  );
}
