import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatToIndianNumber(num: number | string): string {
  // Convert number to string
  const str = num.toString();

  // Split last 3 digits and the remaining
  const lastThree = str.slice(-3);
  const otherDigits = str.slice(0, -3);

  // If there are no other digits, return as is
  if (!otherDigits) return lastThree;

  // Add commas every two digits in the remaining
  const formattedOther = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",");

  // Combine formatted parts
  return formattedOther + "," + lastThree;
}
