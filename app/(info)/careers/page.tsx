import type { Metadata } from "next";
import Link from "next/link";
import InformationPageLayout from "@/components/layout/InformationPageLayout";

export const metadata: Metadata = {
  title: "Careers | ShopNow",
  description: "Open roles and life at ShopNow.",
};

const openRoles = [
  { title: "Frontend Engineer", team: "Engineering", location: "Remote" },
  { title: "Warehouse Operations Lead", team: "Fulfillment", location: "Ho Chi Minh City" },
  { title: "Customer Support Specialist", team: "Customer Service", location: "Remote" },
];

export default function CareersPage() {
  return (
    <InformationPageLayout
      title="Careers"
      description="Help us build a shopping experience people actually trust."
    >
      <div className="space-y-10 [font:var(--t-body-default-regular)] text-[var(--text-default)]">
        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Life at ShopNow</h2>
          <p className="mt-2">
            We&apos;re a small, fast-moving team obsessed with the details of getting the right
            product to the right person, quickly and honestly. We hire people who care about that
            same craft, wherever they work from.
          </p>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Open Roles</h2>
          <ul className="mt-4 divide-y divide-[var(--border-default)] rounded-md border border-[var(--border-default)]">
            {openRoles.map((role) => (
              <li key={role.title} className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">{role.title}</p>
                  <p className="mt-0.5 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
                    {role.team} · {role.location}
                  </p>
                </div>
                <a
                  href="mailto:careers@shopnow.example"
                  className="shrink-0 rounded-md bg-[var(--color-primary)] px-4 py-2 [font:var(--t-action-xs-bold)] text-white hover:bg-[var(--color-primary-hover)]"
                >
                  Apply
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Don&apos;t See a Fit?</h2>
          <p className="mt-2">
            We&apos;re always happy to hear from people who love what we&apos;re building. Reach out
            through our{" "}
            <Link href="/contact" className="text-[var(--text-default)] underline hover:text-[var(--color-primary)]">
              Contact page
            </Link>{" "}
            and tell us where you&apos;d add the most value.
          </p>
        </section>
      </div>
    </InformationPageLayout>
  );
}
