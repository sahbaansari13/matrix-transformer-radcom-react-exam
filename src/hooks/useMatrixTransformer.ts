import { useState, useCallback, useEffect } from "react";
import { Matrix } from "../types";
import { transformMatrix } from "../utils/transformMatrix";

/**
 * Custom hook for matrix transformation state management
 * Handles transform/reset logic and maintains transformation state
 */
export const useMatrixTransformer = (initialMatrix: Matrix) => {
  const [matrix, setMatrix] = useState<Matrix>(initialMatrix);
  const [isTransformed, setIsTransformed] = useState(false);

  // Reset when initial matrix changes
  useEffect(() => {
    setMatrix(initialMatrix);
    setIsTransformed(false);
  }, [initialMatrix]);

  const handleTransform = useCallback(() => {
    setMatrix((prev) => transformMatrix(prev));
    setIsTransformed(true);
  }, []);

  const handleReset = useCallback(() => {
    setMatrix(initialMatrix);
    setIsTransformed(false);
  }, [initialMatrix]);

  return {
    matrix,
    isTransformed,
    handleTransform,
    handleReset,
  };
};
