import React, { useState, useMemo } from "react";
import "./App.css";
import { MatrixTable } from "./components/MatrixTable";
import { ActionBar } from "./components/ActionBar";
import { useMatrixTransformer } from "./hooks/useMatrixTransformer";
import { DimensionInput } from "./components/DimensionInput";
import { MatrixInput } from "./components/MatrixInput";

const App: React.FC = () => {
  const [dimensions, setDimensions] = useState<{ n: number; m: number } | null>(
    null
  );
  const [userMatrix, setUserMatrix] = useState<number[][] | null>(null);

  const stableMatrix = useMemo(() => userMatrix || [], [userMatrix]);

  const { matrix, isTransformed, handleTransform, handleReset } =
    useMatrixTransformer(stableMatrix);

  const handleDimensionsSubmit = (dim: { n: number; m: number }) => {
    setDimensions(dim);
  };

  const handleMatrixSubmit = (matrix: number[][]) => {
    setUserMatrix(matrix);
  };

  const handleResetAll = () => {
    setUserMatrix(null);
    setDimensions(null);
  };

  const handleMatrixReset = () => {
    handleReset();
  };

  const handleCellClick = (row: number, col: number, value: number) => {
    console.log(`Clicked cell [${row}, ${col}] → ${value}`);
  };

  if (!dimensions) {
    return (
      <main className="app-container">
        <header className="app-header">
          <h1>تبدیل هوشمند ماتریس‌های عددی</h1>
          <p>مرتب‌سازی ماتریس‌ها به صورت یک در میان صعودی و نزولی</p>
        </header>
        <DimensionInput onDimensionsSubmit={handleDimensionsSubmit} />
      </main>
    );
  }

  if (!userMatrix) {
    return (
      <main className="app-container">
        <header className="app-header">
          <h1>تبدیل هوشمند ماتریس‌های عددی</h1>
          <p>مرتب‌سازی ماتریس‌ها به صورت یک در میان صعودی و نزولی</p>
        </header>
        <MatrixInput
          dimensions={dimensions}
          onMatrixSubmit={handleMatrixSubmit}
        />
      </main>
    );
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>تبدیل هوشمند ماتریس‌های عددی</h1>
        <p>مرتب‌سازی ماتریس‌ها به صورت یک در میان صعودی و نزولی</p>
      </header>

      <div className="form-container">
        {isTransformed && (
          <div className="success-message">
            ✅ ماتریس با موفقیت تبدیل شد! سطرهای فرد به صورت صعودی و سطرهای زوج
            به صورت نزولی مرتب شدند.
          </div>
        )}

        <MatrixTable
          matrix={matrix}
          title={isTransformed ? "ماتریس تبدیل شده" : "ماتریس اصلی"}
          onCellClick={handleCellClick}
        />

        <div className="actions">
          <button
            className="btn primary"
            onClick={() => !isTransformed && handleTransform()}
            disabled={isTransformed}
          >
            {isTransformed ? "تبدیل شده" : "تبدیل ماتریس"}
          </button>

          <button className="btn secondary" onClick={handleMatrixReset}>
            بازنشانی ماتریس
          </button>

          <button className="btn secondary" onClick={handleResetAll}>
            شروع مجدد
          </button>
        </div>
      </div>
    </main>
  );
};

export default App;
