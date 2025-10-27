export type Matrix = number[][];

export interface MatrixTableProps {
  matrix: Matrix;
  title?: string;
  onCellClick?: (row: number, col: number, value: number) => void;
}

export interface ActionBarProps {
  transformed: boolean;
  onTransform?: () => void;
  onReset?: () => void;
}
