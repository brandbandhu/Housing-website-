import { createFileRoute } from "@tanstack/react-router";
import { PropertyListingPage } from "@/components/PropertyListingPage";

export const Route = createFileRoute("/plots")({
  head: () => ({ meta: [{ title: "Residential Plots — HomeVista Realty" }, { name: "description", content: "Gated residential plots with clear titles across India." }] }),
  component: () => <PropertyListingPage type="Plot" title="Plots & Land" subtitle="Gated communities with clear titles" />,
});
