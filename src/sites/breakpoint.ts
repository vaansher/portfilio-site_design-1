"use client";
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getWidth(): number {
  return window.innerWidth;
}

function getServerWidth(): number {
  return 1280;
}

export function useActiveBreakpoint(): { width: number } {
  return { width: useSyncExternalStore(subscribe, getWidth, getServerWidth) };
}
