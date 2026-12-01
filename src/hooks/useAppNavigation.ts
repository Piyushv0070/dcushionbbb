import { useState, useEffect, useCallback, useRef } from 'react';
import { CategoryType } from '../types';

export type PageKind = 'home' | 'shop' | 'product' | 'customize' | 'reels' | 'faq';
export type OverlayKind = 'cart' | 'wishlist' | 'checkout' | null;

export interface AppRoute {
  page: PageKind;
  category: CategoryType;
  productId?: string;
  query: string;
  overlay: OverlayKind;
}

const VALID_CATEGORIES: CategoryType[] = [
  'all',
  'sofa-cover',
  'bedsheet',
  'cushion',
  'table-cover',
  'fridge-cover'
];

export const parseLocationToRoute = (pathname: string, search: string): AppRoute => {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const query = params.get('q') || '';
  const panelParam = params.get('panel');
  const overlay: OverlayKind =
    panelParam === 'cart' || panelParam === 'wishlist' || panelParam === 'checkout'
      ? panelParam
      : null;

  if (cleanPath === '/') {
    return { page: 'home', category: 'all', query, overlay };
  }

  if (cleanPath === '/shop' || cleanPath.startsWith('/shop/')) {
    const rawCat = cleanPath.replace('/shop', '').replace(/^\//, '') as CategoryType;
    const category = VALID_CATEGORIES.includes(rawCat) ? rawCat : 'all';
    return { page: 'shop', category, query, overlay };
  }

  if (cleanPath.startsWith('/product/')) {
    const productId = decodeURIComponent(cleanPath.replace('/product/', ''));
    return { page: 'product', category: 'all', productId, query, overlay };
  }

  if (cleanPath === '/customize') {
    return { page: 'customize', category: 'all', query, overlay };
  }

  if (cleanPath === '/reels') {
    return { page: 'reels', category: 'all', query, overlay };
  }

  if (cleanPath === '/faq') {
    return { page: 'faq', category: 'all', query, overlay };
  }

  return { page: 'home', category: 'all', query, overlay };
};

export const buildUrl = (
  pathname: string,
  options?: { q?: string; panel?: OverlayKind }
): string => {
  const params = new URLSearchParams();
  if (options?.q?.trim()) params.set('q', options.q.trim());
  if (options?.panel) params.set('panel', options.panel);
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
};

export const useAppNavigation = () => {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseLocationToRoute(window.location.pathname, window.location.search)
  );
  const historyDepthRef = useRef<number>(
    typeof window.history.state?.depth === 'number' ? window.history.state.depth : 0
  );
  const prevPageKeyRef = useRef<string>(`${route.page}:${route.category}:${route.productId || ''}`);

  const syncFromWindow = useCallback((shouldScrollTop: boolean) => {
    const next = parseLocationToRoute(window.location.pathname, window.location.search);
    const nextPageKey = `${next.page}:${next.category}:${next.productId || ''}`;
    const pageChanged = prevPageKeyRef.current !== nextPageKey;
    prevPageKeyRef.current = nextPageKey;
    setRoute(next);
    if (shouldScrollTop && pageChanged) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    // Seed initial history entry with depth 0 if missing
    if (typeof window.history.state?.depth !== 'number') {
      window.history.replaceState(
        { ...(window.history.state || {}), depth: 0 },
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }

    const handlePopState = (e: PopStateEvent) => {
      historyDepthRef.current = typeof e.state?.depth === 'number' ? e.state.depth : 0;
      syncFromWindow(true);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [syncFromWindow]);

  const navigate = useCallback(
    (to: string, opts?: { replace?: boolean; scrollTop?: boolean }) => {
      const current = `${window.location.pathname}${window.location.search}`;
      if (current === to) {
        if (opts?.scrollTop !== false) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (opts?.replace) {
        window.history.replaceState({ appRoute: to, depth: historyDepthRef.current }, '', to);
      } else {
        historyDepthRef.current += 1;
        window.history.pushState({ appRoute: to, depth: historyDepthRef.current }, '', to);
      }
      syncFromWindow(opts?.scrollTop !== false);
    },
    [syncFromWindow]
  );

  const navigateToCategory = useCallback(
    (category: CategoryType, searchQ?: string) => {
      const basePath = category === 'all' ? '/shop' : `/shop/${category}`;
      navigate(buildUrl(basePath, { q: searchQ }));
    },
    [navigate]
  );

  const navigateToProduct = useCallback(
    (productId: string) => {
      navigate(`/product/${encodeURIComponent(productId)}`);
    },
    [navigate]
  );

  const openOverlay = useCallback(
    (panel: Exclude<OverlayKind, null>) => {
      const nextUrl = buildUrl(window.location.pathname, {
        q: route.query,
        panel
      });
      // Replace if switching directly from cart -> checkout, otherwise push so Back closes overlay
      navigate(nextUrl, { replace: route.overlay !== null, scrollTop: false });
    },
    [navigate, route.query, route.overlay]
  );

  const closeOverlay = useCallback(() => {
    if (!route.overlay) return;
    if (historyDepthRef.current > 0) {
      window.history.back();
    } else {
      const cleanUrl = buildUrl(window.location.pathname, { q: route.query, panel: null });
      navigate(cleanUrl, { replace: true, scrollTop: false });
    }
  }, [route.overlay, route.query, navigate]);

  const goBack = useCallback(() => {
    if (historyDepthRef.current > 0) {
      window.history.back();
    } else {
      navigate('/');
    }
  }, [navigate]);

  return {
    route,
    navigate,
    navigateToCategory,
    navigateToProduct,
    openOverlay,
    closeOverlay,
    goBack
  };
};
