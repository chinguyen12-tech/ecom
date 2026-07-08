import { Check, Circle, type LucideIcon } from "lucide-react";

export type OrderTimelineStatus = "completed" | "current" | "upcoming";
export type OrderTimelineColor = "gray" | "black" | "blue" | "green" | "amber" | "red";

export interface OrderTimelineEvent {
  id: string;
  label: string;
  date?: string;
  description?: string;
  status: OrderTimelineStatus;
  color?: OrderTimelineColor;
  icon?: LucideIcon;
}

export interface OrderTimelineProps {
  events: OrderTimelineEvent[];
}

const defaultColorByStatus: Record<OrderTimelineStatus, OrderTimelineColor> = {
  completed: "green",
  current: "blue",
  upcoming: "gray",
};

const colorStyles: Record<OrderTimelineColor, { dot: string; ring: string }> = {
  gray: { dot: "bg-[var(--black-04)] text-[var(--text-hint)]", ring: "ring-[var(--border-default)]" },
  black: { dot: "bg-[var(--color-primary)] text-white", ring: "ring-[var(--border-default)]" },
  blue: { dot: "bg-[var(--blue-03)] text-white", ring: "ring-[var(--blue-08)]" },
  green: { dot: "bg-[var(--green-03)] text-white", ring: "ring-[var(--green-08)]" },
  amber: { dot: "bg-[var(--orange-03)] text-white", ring: "ring-[var(--orange-08)]" },
  red: { dot: "bg-[var(--red-03)] text-white", ring: "ring-[var(--red-08)]" },
};

export default function OrderTimeline({ events }: OrderTimelineProps) {
  return (
    <ol className="relative">
      {events.map((event, index) => {
        const color = event.color ?? defaultColorByStatus[event.status];
        const styles = colorStyles[color];
        const Icon = event.icon ?? (event.status === "upcoming" ? Circle : Check);
        const isLast = index === events.length - 1;

        return (
          <li key={event.id} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute left-4 top-8 h-[calc(100%-2rem)] w-0.5 -translate-x-1/2 ${
                  event.status === "upcoming" ? "bg-[var(--black-04)]" : "bg-[var(--bg-disable)]"
                }`}
              />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ${styles.dot} ${styles.ring}`}
            >
              <Icon size={16} />
            </span>
            <div className="flex-1 pt-1">
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`[font:var(--t-label-default-medium)] ${
                    event.status === "upcoming" ? "text-[var(--text-hint)]" : "text-[var(--text-default)]"
                  }`}
                >
                  {event.label}
                </p>
                {event.date && <time className="shrink-0 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">{event.date}</time>}
              </div>
              {event.description && (
                <p className="mt-0.5 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">{event.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
