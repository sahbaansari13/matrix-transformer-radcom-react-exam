import React from "react";
import { ActionBarProps } from "../types";

/**
 * Action bar component for matrix transformation controls
 */
export const ActionBar: React.FC<ActionBarProps> = ({
  transformed,
  onTransform,
  onReset,
}) => (
  <div className="actions">
    <button
      className="btn primary"
      onClick={() => !transformed && onTransform?.()}
      disabled={transformed}
    >
      {transformed ? "تبدیل شده" : "تبدیل ماتریس"}
    </button>

    <button className="btn secondary" onClick={() => onReset?.()}>
      بازنشانی
    </button>
  </div>
);
