import type { Metadata } from "next";
import Link from "next/link";
import InformationPageLayout from "@/components/layout/InformationPageLayout";
import MermaidDiagram from "@/components/common/MermaidDiagram";

export const metadata: Metadata = {
  title: "Exchange & Refund Policy | ShopNow",
  description: "Learn how returns, exchanges, and refunds work at ShopNow.",
};

const refundFlowChart = `
stateDiagram-v2
    [*] --> Return_Requested : User clicks Return
    Return_Requested --> Item_In_Transit : User ships item
    Item_In_Transit --> Warehouse_Received : Carrier delivers
    Warehouse_Received --> Inspecting : QA Check
    Inspecting --> Refund_Approved : Meets conditions
    Inspecting --> Refund_Rejected : Fails conditions
    Refund_Approved --> Refund_Processed : Bank transfer initiated
    Refund_Processed --> [*]
    Refund_Rejected --> [*] : Item returned to user
`;

export default function ExchangeRefundPage() {
  return (
    <InformationPageLayout
      title="Exchange & Refund"
      description="Everything you need to know about returning or exchanging an order."
    >
      <div className="space-y-10 [font:var(--t-body-default-regular)] text-[var(--text-default)]">
        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">30-Day Return Window</h2>
          <p className="mt-2">
            We want you to love what you ordered. If something isn&apos;t right, you can request a
            return or exchange within <strong className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">30 days</strong>{" "}
            of the delivery date for a full refund or a free replacement.
          </p>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Return Conditions</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Item is unused, unworn, and in its original condition.</li>
            <li>All original tags and labels are still attached.</li>
            <li>Item is returned in its original packaging, where possible.</li>
            <li>Proof of purchase (order number or receipt) is provided.</li>
            <li>
              Final sale and clearance items, gift cards, and personalized products are not
              eligible for return.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">How to Start a Return</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>
              Go to{" "}
              <Link href="/profile/orders" className="text-[var(--text-default)] underline hover:text-[var(--color-primary)]">
                My Orders
              </Link>{" "}
              and select the item you&apos;d like to return.
            </li>
            <li>Choose a reason for the return and print the prepaid shipping label we email you.</li>
            <li>Pack the item securely and drop it off with the carrier within 7 days.</li>
            <li>
              Once our warehouse receives and inspects the item, we&apos;ll process your refund to
              the original payment method within 5–7 business days.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Refund Processing Flow</h2>
          <p className="mt-2">
            The diagram below shows exactly how a return moves from request to resolution.
          </p>
          <div className="mt-4">
            <MermaidDiagram chart={refundFlowChart} />
          </div>
        </section>

        <section>
          <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Need Help?</h2>
          <p className="mt-2">
            If your return doesn&apos;t meet the conditions above, or you have questions about an
            existing request, our{" "}
            <Link href="/contact" className="text-[var(--text-default)] underline hover:text-[var(--color-primary)]">
              Customer Service team
            </Link>{" "}
            is happy to help.
          </p>
        </section>
      </div>
    </InformationPageLayout>
  );
}
