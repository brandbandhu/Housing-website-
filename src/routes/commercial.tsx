import { createFileRoute } from "@tanstack/react-router";
import { PropertyListingPage } from "@/components/PropertyListingPage";

export const Route = createFileRoute("/commercial")({
  head: () => ({ meta: [{ title: "Commercial Properties — HomeVista Realty" }, { name: "description", content: "Offices, retail and commercial spaces for sale or lease." }] }),
  component: () => <PropertyListingPage type="Commercial" title="Commercial Properties" subtitle="Offices, retail and workspaces to power your business" />,
});
