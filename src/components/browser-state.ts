'use client';

import { useSyncExternalStore } from 'react';
import { comparisonLimit, parseSelection, toggleSelection } from '../lib/model';

export type Selection = 'favorites' | 'compare';
const eventName = 'azura:preferences';
const queryEvent = 'azura:query';
const selectionKey = (kind: Selection) => `azura.${kind}`;
const snapshot = () => '';

function subscribe(event: string, external: string, listener: () => void) {
  window.addEventListener(event, listener);
  window.addEventListener(external, listener);
  return () => {
    window.removeEventListener(event, listener);
    window.removeEventListener(external, listener);
  };
}

function readStore(kind: Selection) {
  try { return localStorage.getItem(selectionKey(kind)) ?? ''; }
  catch { return ''; }
}

export function useSelection(kind: Selection) {
  const raw = useSyncExternalStore(listener => subscribe(eventName, 'storage', listener), () => readStore(kind), snapshot);
  return parseSelection(raw, kind === 'compare' ? comparisonLimit : Infinity);
}

export function updateSelection(kind: Selection, id: string): 'saved' | 'removed' | 'limit' | 'storage' {
  const limit = kind === 'compare' ? comparisonLimit : Infinity;
  const previous = parseSelection(readStore(kind), limit);
  const next = toggleSelection(previous, id, limit);
  if (!next) return 'limit';
  try {
    localStorage.setItem(selectionKey(kind), JSON.stringify(next));
    window.dispatchEvent(new Event(eventName));
    return next.includes(id) ? 'saved' : 'removed';
  } catch {
    return 'storage';
  }
}

function subscribeToQuery(listener: () => void) { return subscribe(queryEvent, 'popstate', listener); }
function readQuery() { return window.location.search; }
export function useQuery() {
  const query = useSyncExternalStore(subscribeToQuery, readQuery, snapshot);
  return new URLSearchParams(query);
}

export function updateQuery(change: (query: URLSearchParams) => void) {
  const url = new URL(window.location.href);
  change(url.searchParams);
  window.history.replaceState(window.history.state, '', url);
  window.dispatchEvent(new Event(queryEvent));
}
