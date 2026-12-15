import type { Metadata } from "next";
import * as React from "react";
import { PolicyDocument } from "@/components/policies/policy-document";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms & Service Policy | Garry Digital 360",
  description:
    "Detailed service terms for Garry Digital 360: waterfall workflow, change requests, maintenance scope, third-party charges, and non-refundable policy.",
};

export default function TermsPage() {
  return (
    <PolicyDocument
      eyebrow="Garry Digital 360 · Service Terms"
      title="Terms, Workflow & Service Policy"
      subtitle="Everything you need to know about how we plan, price, build, maintain, and support your website, software, SEO, and 360° virtual tour projects."
      activeTab="terms"
    />
  );
}
