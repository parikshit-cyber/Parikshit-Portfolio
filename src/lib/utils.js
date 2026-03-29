/**
 * utils.js — Shared Utility Functions
 *
 * Provides a `cn()` helper that merges Tailwind CSS class strings
 * using clsx (for conditional classes) and tailwind-merge (to
 * intelligently resolve conflicting utility classes).
 */

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge and de-duplicate Tailwind class names.
 *
 * @param {...(string | undefined | null | boolean | Record<string, boolean>)} inputs
 *   Any number of class-name strings, arrays, or conditional objects.
 * @returns {string} A single, de-duplicated class string.
 *
 * @example
 *   cn("px-4 py-2", isActive && "bg-primary", "px-6")
 *   // → "py-2 px-6 bg-primary"  (px-4 is overridden by px-6)
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
