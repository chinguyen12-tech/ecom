import type { Metadata } from "next";
import InformationPageLayout from "@/components/layout/InformationPageLayout";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | ShopNow",
  description: "Get in touch with the ShopNow customer service team.",
};

export default function ContactPage() {
  return (
    <InformationPageLayout
      title="Contact Us"
      description="Have a question about an order, a product, or anything else? We're here to help."
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="space-y-6 text-sm leading-6 text-gray-700">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-400">Email</h2>
            <p className="mt-1">support@shopnow.example</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-400">Phone</h2>
            <p className="mt-1">+1 (800) 555-0199</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Support Hours
            </h2>
            <p className="mt-1">Monday – Friday, 9:00 AM – 6:00 PM (GMT+7)</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Head Office
            </h2>
            <p className="mt-1">123 Market Street, District 1, Ho Chi Minh City, Vietnam</p>
          </div>
        </div>

        <ContactForm />
      </div>
    </InformationPageLayout>
  );
}
