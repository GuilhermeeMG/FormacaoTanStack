
export const DEFAULT_STALE_TIME = 5 * 60 * 1000; 
// Note: gcTime should always be >= staleTime.
export const DEFAULT_GC_TIME = 10 * 60 * 1000;

// Prefer shorter cache windows for prefetched data.
export const SHORT_STALE_TIME = 30 * 1000;
export const SHORT_GC_TIME = 2 * 60 * 1000;
