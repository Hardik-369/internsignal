'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { LiveJobListing } from '@/data/internships';

const STORAGE_KEY = 'internsignal:saved-jobs:v1';
const CHANGE_EVENT = 'internsignal:saved-jobs-change';
const MAX_SAVED_JOBS = 200;
const EMPTY_SAVED: LiveJobListing[] = [];

let cachedRaw: string | null = null;
let cachedSnapshot: LiveJobListing[] = EMPTY_SAVED;

function readSavedFromStorage(): LiveJobListing[] {
  if (typeof window === 'undefined') return EMPTY_SAVED;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_SAVED;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedSnapshot = EMPTY_SAVED;
      return cachedSnapshot;
    }
    const valid = parsed.filter(
      (item): item is LiveJobListing =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.company === 'string' &&
        typeof item.role === 'string' &&
        typeof item.applyUrl === 'string'
    );
    cachedSnapshot = valid.length > 0 ? valid : EMPTY_SAVED;
    return cachedSnapshot;
  } catch {
    cachedSnapshot = EMPTY_SAVED;
    return cachedSnapshot;
  }
}

function writeSavedToStorage(next: LiveJobListing[]) {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(next.slice(0, MAX_SAVED_JOBS));
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSnapshot = next.length > 0 ? next.slice(0, MAX_SAVED_JOBS) : EMPTY_SAVED;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
}

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {};

  const handleStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();

  window.addEventListener('storage', handleStorage);
  window.addEventListener(CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(CHANGE_EVENT, handleCustom);
  };
}

function getServerSnapshot(): LiveJobListing[] {
  return EMPTY_SAVED;
}

export function useSavedJobs() {
  const savedJobs = useSyncExternalStore(
    subscribe,
    readSavedFromStorage,
    getServerSnapshot
  );

  const isSaved = useCallback(
    (jobId: string) => savedJobs.some((item) => item.id === jobId),
    [savedJobs]
  );

  const toggleSave = useCallback((job: LiveJobListing): boolean => {
    const current = readSavedFromStorage();
    const exists = current.some((item) => item.id === job.id);
    if (exists) {
      writeSavedToStorage(current.filter((item) => item.id !== job.id));
      return false;
    }
    const summary: LiveJobListing = {
      id: job.id,
      source: job.source,
      company: job.company,
      brandKey: job.brandKey,
      companyDomain: job.companyDomain,
      role: job.role,
      department: job.department,
      category: job.category,
      location: job.location,
      workMode: job.workMode,
      compensation: job.compensation,
      publishedAt: job.publishedAt,
      applyUrl: job.applyUrl,
      boardUrl: job.boardUrl,
    };
    writeSavedToStorage([summary, ...current]);
    return true;
  }, []);

  const clearSaved = useCallback(() => {
    writeSavedToStorage([]);
  }, []);

  return {
    savedJobs,
    isSaved,
    toggleSave,
    clearSaved,
  };
}
