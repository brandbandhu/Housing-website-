import { createFileRoute } from "@tanstack/react-router";
import { PropertyListingPage } from "@/components/PropertyListingPage";

export const Route = createFileRoute("/rent")({
  head: () => ({ meta: [{ title: "Rent Properties — HomeVista Realty" }, { name: "description", content: "Rented homes, flats and apartments across India." }] }),
  component: () => <PropertyListingPage type="Rent" title="Properties for Rent" subtitle="Move-in ready homes with verified owners" />,
});
