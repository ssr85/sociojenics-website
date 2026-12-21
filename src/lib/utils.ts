import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Standard 'cn' utility for Sociojenics_.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
