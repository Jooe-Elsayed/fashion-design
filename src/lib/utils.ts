import clsx, { type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]): string => clsx(inputs);

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
