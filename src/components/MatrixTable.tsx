import React from "react";
import { MatrixTableProps } from "../types";

export const MatrixTable: React.FC<MatrixTableProps> = ({
  matrix,
  title = "ماتریس",
  onCellClick,
}) => {
  if (!matrix?.length) return <p>داده ای موجود نیست</p>;

  return (
    <section style={{ margin: "20px 0" }}>
      <h3 style={{ textAlign: "right" }}>{title}</h3> {}
      <table className="matrix-table">
        <tbody>
          {matrix.map((row, i) => (
            <tr key={i}>
              {row.map((value, j) => (
                <td
                  key={j}
                  onClick={() => onCellClick?.(i, j, value)}
                  style={{
                    fontFamily: "'Courier New', monospace",
                    textAlign: "center",
                  }}
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
