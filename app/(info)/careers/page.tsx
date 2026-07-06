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
      <div className="space-y-10 text-sm leading-6 text-gray-700">
        <section>
          <h2 className="text-lg font-semibold text-gray-900">Life at ShopNow</h2>
          <p className="mt-2">
            We&apos;re a small, fast-moving team obsessed with the details of getting the right
            product to the right person, quickly and honestly. We hire people who care about that
            same craft, wherever they work from.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">Open Roles</h2>
          <ul className="mt-4 divide-y divide-gray-200 rounded-md border border-gray-200">
            {openRoles.map((role) => (
              <li key={role.title} className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-medium text-gray-900">{role.title}</p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {role.team} · {role.location}
                  </p>
                </div>
                <a
                  href="mailto:careers@shopnow.example"
                  className="shrink-0 rounded-md bg-black px-4 py-2 text-xs font-medium text-white hover:bg-gray-800"
                >
                  Apply
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">Don&apos;t See a Fit?</h2>
          <p className="mt-2">
            We&apos;re always happy to hear from people who love what we&apos;re building. Reach out
            through our{" "}
            <Link href="/contact" className="text-gray-900 underline hover:text-black">
              Contact page
            </Link>{" "}
            and tell us where you&apos;d add the most value.
          </p>
        </section>
      </div>
    </InformationPageLayout>
  );
}
