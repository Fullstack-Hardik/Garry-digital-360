import type { Metadata } from "next";
import Home from "@/components/home/home-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <Home />;
}
