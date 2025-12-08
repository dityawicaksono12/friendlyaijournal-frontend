import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge Tailwind class names while keeping the API signature shadcn components expect.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
