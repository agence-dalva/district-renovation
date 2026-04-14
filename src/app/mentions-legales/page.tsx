import type { Metadata } from "next";
import MentionsLegales from "@/components/MentionsLegales";

export const metadata: Metadata = {
  title: "Mentions légales | District Renovation",
};

export default function MentionsLegalesPage() {
  return (
    <div className="pt-20">
      <MentionsLegales />
    </div>
  );
}
