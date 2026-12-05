import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Joins classes and lets later Tailwind utilities override earlier ones (e.g. px-0 over px-5). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
