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
                  isCompleted ? "bg-black" : "bg-gray-200"
                }`}
              />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                isCompleted
                  ? "bg-black text-white"
                  : isActive
                    ? "border-2 border-black bg-white text-black"
                    : "border-2 border-gray-300 bg-white text-gray-400"
              }`}
            >
              {isCompleted ? <Check size={16} /> : stepNumber}
            </span>
            <span
              className={`mt-2 text-xs font-medium ${
                isActive || isCompleted ? "text-gray-900" : "text-gray-400"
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
