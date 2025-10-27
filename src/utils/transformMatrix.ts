import { Matrix } from "../types";

/**
 * Transforms matrix by sorting rows alternately ascending/descending
 * Odd-indexed rows (1st, 3rd, ...): ascending sort
 * Even-indexed rows (2nd, 4th, ...): descending sort
 */
export const transformMatrix = (matrix: Matrix): Matrix =>
  matrix.map((row, index) => {
    const sorted = [...row].sort((a, b) => a - b);
    return index % 2 === 0 ? sorted : sorted.reverse();
  });
