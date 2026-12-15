import type { Metadata } from "next";
import * as React from "react";
import { PolicyDocument } from "@/components/policies/policy-document";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy & Client Guidelines | Garry Digital 360",
  description:
    "Read Garry Digital 360's privacy policy, data security standards, non-refundable policy, third-party hosting terms, and 360° virtual tour workflow.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyDocument
      eyebrow="Garry Digital 360 · Official Policy"
      title="Privacy Policy & Client Guidelines"
      subtitle="Clear, transparent terms covering data safety, discovery, pricing, non-refundable engagements, hosting costs, and project maintenance."
      activeTab="privacy"
    />
  );
}
