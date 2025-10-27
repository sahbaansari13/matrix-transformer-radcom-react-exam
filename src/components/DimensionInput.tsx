import React, { useState } from "react";

interface DimensionInputProps {
  onDimensionsSubmit: (dimensions: { n: number; m: number }) => void;
}

const DIMENSION_RULES = {
  MIN_VALUE: 3,
  MUST_BE_ODD: true,
} as const;

const validateDimension = (
  value: string,
  fieldName: string
): string | undefined => {
  const numValue = parseInt(value);

  if (!value.trim()) {
    return `لطفاً ${fieldName} را وارد کنید`;
  }
  if (isNaN(numValue)) {
    return `${fieldName} باید یک عدد باشد`;
  }
  if (numValue <= DIMENSION_RULES.MIN_VALUE) {
    return `${fieldName} باید بزرگتر از ${DIMENSION_RULES.MIN_VALUE} باشد`;
  }
  if (DIMENSION_RULES.MUST_BE_ODD && numValue % 2 === 0) {
    return `${fieldName} باید عدد فرد باشد`;
  }

  return undefined;
};

export const DimensionInput: React.FC<DimensionInputProps> = ({
  onDimensionsSubmit,
}) => {
  const [n, setN] = useState<string>("");
  const [m, setM] = useState<string>("");
  const [errors, setErrors] = useState<{ n?: string; m?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors = {
      n: validateDimension(n, "تعداد سطرها"),
      m: validateDimension(m, "تعداد ستون‌ها"),
    };

    setErrors(newErrors);
    return !newErrors.n && !newErrors.m;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      onDimensionsSubmit({ n: parseInt(n), m: parseInt(m) });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#333" }}>
        تعیین ابعاد ماتریس
      </h2>

      <div className="info-message">
        لطفاً ابعاد ماتریس را وارد کنید. تعداد سطرها و ستون‌ها باید فرد و بزرگتر
        از ۳ باشند.
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="rows">تعداد سطرها (n)</label>
          <input
            id="rows"
            type="number"
            className="form-control"
            value={n}
            onChange={(e) => setN(e.target.value)}
            placeholder="مثلاً: ۵"
            min="5"
            step="2"
          />
          {errors.n && (
            <div className="error-message">
              <span>⚠</span> {errors.n}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="columns">تعداد ستون‌ها (m)</label>
          <input
            id="columns"
            type="number"
            className="form-control"
            value={m}
            onChange={(e) => setM(e.target.value)}
            placeholder="مثلاً: ۷"
            min="5"
            step="2"
          />
          {errors.m && (
            <div className="error-message">
              <span>⚠</span> {errors.m}
            </div>
          )}
        </div>

        <div className="actions">
          <button type="submit" className="btn primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="loading-spinner"></div>
                در حال پردازش...
              </>
            ) : (
              " ➔ ادامه"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
