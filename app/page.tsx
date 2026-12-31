import type { Metadata } from "next";
import Brief from "./brief";

export const metadata: Metadata = {
  title: "Website brief | Project notebook",
  description: "Prepare the brief for your first two homepage concepts.",
  robots: { index: false, follow: false },
};

export default function Home() {
  return <Brief />;
}
