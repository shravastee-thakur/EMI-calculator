const MAX_PRINCIPAL = 100_000_000; // ₹10 Cr upper bound
const MAX_TENURE_MONTHS = 360; // 30 years upper bound

/**
 * Validates raw numeric inputs before EMI calculation.
 * Returns { isValid: boolean, errors: Record<string, string> }
 */
export function validateLoanInputs({ principal, annualRate, tenureMonths }) {
  const errors = {};

  if (!Number.isFinite(principal) || principal <= 0) {
    errors.principal = "Loan amount must be greater than ₹0.";
  } else if (principal > MAX_PRINCIPAL) {
    errors.principal = "Loan amount cannot exceed ₹10,00,00,000.";
  }

  if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
    errors.annualRate = "Interest rate must be between 0% and 100%.";
  }

  if (
    !Number.isInteger(tenureMonths) ||
    tenureMonths <= 0 ||
    tenureMonths > MAX_TENURE_MONTHS
  ) {
    errors.tenure = `Tenure must convert to a whole number of months (1–${MAX_TENURE_MONTHS}).`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Calculates reducing-balance monthly EMI, total interest, and total payable.
 * Assumes inputs have already passed validateLoanInputs().
 */
export function calculateEMI({ principal, annualRate, tenureMonths }) {
  // Handle 0% interest edge case explicitly to prevent 0/0 NaN division
  if (annualRate === 0) {
    const monthlyEmi = principal / tenureMonths;
    return {
      monthlyEmi: roundToTwo(monthlyEmi),
      totalInterest: 0,
      totalPayable: roundToTwo(principal),
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const growthFactor = Math.pow(1 + monthlyRate, tenureMonths);
  const monthlyEmi =
    (principal * monthlyRate * growthFactor) / (growthFactor - 1);

  const totalPayable = monthlyEmi * tenureMonths;
  const totalInterest = totalPayable - principal;

  return {
    monthlyEmi: roundToTwo(monthlyEmi),
    totalInterest: roundToTwo(totalInterest),
    totalPayable: roundToTwo(totalPayable),
  };
}

/**
 * Rounds floating-point currency values cleanly to 2 decimal places.
 */
function roundToTwo(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
