import { createFileRoute } from "@tanstack/react-router";
import { PropertyListingPage } from "@/components/PropertyListingPage";

export const Route = createFileRoute("/pg")({
  head: () => ({ meta: [{ title: "PG & Co-Living — HomeVista Realty" }, { name: "description", content: "Fully-managed PG and co-living spaces across India." }] }),
  component: () => <PropertyListingPage type="PG" title="PG & Co-Living Spaces" subtitle="Fully-managed, community-first stays" />,
});
