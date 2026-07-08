import { createFileRoute } from "@tanstack/react-router";
import { PropertyListingPage } from "@/components/PropertyListingPage";

export const Route = createFileRoute("/buy")({
  head: () => ({ meta: [{ title: "Buy Properties in India — HomeVista Realty" }, { name: "description", content: "Explore verified apartments, villas and homes for sale across India." }] }),
  component: () => <PropertyListingPage type="Buy" title="Properties for Sale" subtitle="Verified homes across every major Indian city" />,
});
