import { Check } from "lucide-react";

export interface CheckoutStepDefinition {
  id: string;
  label: string;
}

export interface CheckoutStepperProps {
  steps?: CheckoutStepDefinition[];
  activeStep: number;
}

const defaultSteps: CheckoutStepDefinition[] = [
  { id: "cart", label: "Cart" },
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
  { id: "confirmation", label: "Confirmation" },
];

export default function CheckoutStepper({ steps = defaultSteps, activeStep }: CheckoutStepperProps) {
  return (
    <ol className="flex w-full">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < activeStep;
        const isActive = stepNumber === activeStep;
        const isLast = index === steps.length - 1;

        return (
          <li key={step.id} className="relative flex flex-1 flex-col items-center">
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute left-1/2 top-4 h-0.5 w-full ${
                  isCompleted ? "bg-[var(--color-primary)]" : "bg-[var(--black-04)]"
                }`}
              />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full [font:var(--t-action-xs-bold)] transition-colors ${
                isCompleted
                  ? "bg-[var(--color-primary)] text-white"
                  : isActive
                    ? "border-2 border-[var(--color-primary)] bg-[var(--bg-surface)] text-[var(--color-primary)]"
                    : "border-2 border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-hint)]"
              }`}
            >
              {isCompleted ? <Check size={16} /> : stepNumber}
            </span>
            <span
              className={`mt-2 [font:var(--t-label-s-medium)] ${
                isActive || isCompleted ? "text-[var(--text-default)]" : "text-[var(--text-hint)]"
              }`}
            >
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
