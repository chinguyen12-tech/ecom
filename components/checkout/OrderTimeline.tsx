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
  gray: { dot: "bg-gray-200 text-gray-400", ring: "ring-gray-100" },
  black: { dot: "bg-black text-white", ring: "ring-gray-200" },
  blue: { dot: "bg-blue-500 text-white", ring: "ring-blue-100" },
  green: { dot: "bg-green-500 text-white", ring: "ring-green-100" },
  amber: { dot: "bg-amber-500 text-white", ring: "ring-amber-100" },
  red: { dot: "bg-red-500 text-white", ring: "ring-red-100" },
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
                  event.status === "upcoming" ? "bg-gray-200" : "bg-gray-300"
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
                  className={`text-sm font-semibold ${
                    event.status === "upcoming" ? "text-gray-400" : "text-gray-900"
                  }`}
                >
                  {event.label}
                </p>
                {event.date && <time className="shrink-0 text-xs text-gray-400">{event.date}</time>}
              </div>
              {event.description && (
                <p className="mt-0.5 text-xs text-gray-500">{event.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
