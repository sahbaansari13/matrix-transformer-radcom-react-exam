import React, { useState } from "react";
import { Matrix } from "../types";

interface MatrixInputProps {
  dimensions: { n: number; m: number };
  onMatrixSubmit: (matrix: Matrix) => void;
}

export const MatrixInput: React.FC<MatrixInputProps> = ({
  dimensions,
  onMatrixSubmit,
}) => {
  const [matrix, setMatrix] = useState<string[][]>(
    Array(dimensions.n)
      .fill(null)
      .map(() => Array(dimensions.m).fill(""))
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (i: number, j: number, value: string) => {
    const newMatrix = [...matrix];
    newMatrix[i][j] = value;
    setMatrix(newMatrix);

    if (errors[`${i}-${j}`]) {
      const newErrors = { ...errors };
      delete newErrors[`${i}-${j}`];
      setErrors(newErrors);
    }
  };

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    let hasError = false;

    for (let i = 0; i < dimensions.n; i++) {
      for (let j = 0; j < dimensions.m; j++) {
        const value = matrix[i][j];
        if (value === "") {
          newErrors[`${i}-${j}`] = "لطفاً این فیلد را پر کنید";
          hasError = true;
        } else if (isNaN(Number(value))) {
          newErrors[`${i}-${j}`] = "لطفاً یک عدد معتبر وارد کنید";
          hasError = true;
        }
      }
    }

    setErrors(newErrors);
    return !hasError;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      const numMatrix: Matrix = matrix.map((row) =>
        row.map((cell) => Number(cell))
      );
      onMatrixSubmit(numMatrix);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#333" }}>
        وارد کردن مقادیر ماتریس
      </h2>

      <div className="info-message">
        لطفاً مقادیر ماتریس {dimensions.n} × {dimensions.m} را وارد کنید. تمام
        مقادیر باید عددی باشند.
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div
          style={{
            overflowX: "auto",
            direction: "ltr",
          }}
        >
          <table className="matrix-table matrix-input-table">
            <tbody>
              {matrix.map((row, i) => (
                <tr key={i}>
                  {row.map((value, j) => (
                    <td key={j}>
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => handleChange(i, j, e.target.value)}
                        className={errors[`${i}-${j}`] ? "error" : ""}
                        placeholder={`[${i + 1},${j + 1}]`}
                        style={{
                          fontFamily: "'Courier New', monospace",
                          direction: "ltr",
                        }}
                      />
                      {errors[`${i}-${j}`] && (
                        <div
                          className="error-message"
                          style={{
                            fontSize: "12px",
                            marginTop: "5px",
                            direction: "rtl",
                          }}
                        >
                          <span>⚠</span> {errors[`${i}-${j}`]}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="actions">
          <button type="submit" className="btn primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="loading-spinner"></div>
                در حال پردازش...
              </>
            ) : (
              " ➔ تایید و ادامه"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
