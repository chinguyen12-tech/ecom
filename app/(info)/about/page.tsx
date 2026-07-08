import type { Metadata } from "next";
import InformationPageLayout from "@/components/layout/InformationPageLayout";

export const metadata: Metadata = {
  title: "About Us | ShopNow",
  description: "Learn about ShopNow's story and mission.",
};

export default function AboutPage() {
  return (
    <InformationPageLayout
      title="About Us"
      description="Thoughtfully sourced products, delivered with care."
    >
      <div className="space-y-10 [font:var(--t-body-default-regular)] text-[var(--text-default)]">
        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Our Story</h2>
          <p className="mt-2">
            ShopNow started with a simple idea: shopping online should feel as trustworthy and
            personal as walking into your favorite neighborhood store. What began as a small
            curated catalog has grown into a full storefront spanning fashion, accessories, tech,
            and beauty — but the goal hasn&apos;t changed.
          </p>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Our Mission</h2>
          <p className="mt-2">
            We work directly with makers and brands we&apos;d shop from ourselves, so every item on
            ShopNow meets a simple bar: quality you can feel, priced fairly, backed by a policy
            that puts you first if something isn&apos;t right.
          </p>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">What We Value</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Transparent pricing with no surprise fees at checkout.</li>
            <li>A 30-day, no-hassle return and exchange policy.</li>
            <li>Real customer reviews from verified purchases only.</li>
            <li>Responsive support from people, not just chatbots.</li>
          </ul>
        </section>
      </div>
    </InformationPageLayout>
  );
}
