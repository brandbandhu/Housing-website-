import { useEffect, useMemo, useState } from "react";
import Index from "@/routes/index";
import Buy from "@/routes/buy";
import Rent from "@/routes/rent";
import Commercial from "@/routes/commercial";
import Pg from "@/routes/pg";
import Plots from "@/routes/plots";
import Developers from "@/routes/developers";
import Emi from "@/routes/emi";
import Insights from "@/routes/insights";
import Blog from "@/routes/blog";
import About from "@/routes/about";
import Contact from "@/routes/contact";
import Login from "@/routes/login";
import PostProperty from "@/routes/post-property";
import PropertyDetail from "@/routes/property.$id";
import { Link } from "@/components/AppLink";

const TITLES: Record<string, string> = {
  "/": "HomeVista Realty - Find Your Dream Home in India",
  "/buy": "Buy Properties in India - HomeVista Realty",
  "/rent": "Rent Properties - HomeVista Realty",
  "/commercial": "Commercial Properties - HomeVista Realty",
  "/pg": "PG & Co-Living - HomeVista Realty",
  "/plots": "Residential Plots - HomeVista Realty",
  "/developers": "Featured Developers - HomeVista Realty",
  "/emi": "EMI Calculator - HomeVista Realty",
  "/insights": "Research & Insights - HomeVista Realty",
  "/blog": "Blog & News - HomeVista Realty",
  "/about": "About Us - HomeVista Realty",
  "/contact": "Contact - HomeVista Realty",
  "/login": "Login - HomeVista Realty",
  "/post-property": "Post Property - HomeVista Realty",
};

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    document.title =
      TITLES[path] ??
      (path.startsWith("/property/") ? "Property Details - HomeVista Realty" : "HomeVista Realty");
  }, [path]);

  const page = useMemo(() => {
    if (path === "/") return <Index />;
    if (path === "/buy") return <Buy />;
    if (path === "/rent") return <Rent />;
    if (path === "/commercial") return <Commercial />;
    if (path === "/pg") return <Pg />;
    if (path === "/plots") return <Plots />;
    if (path === "/developers") return <Developers />;
    if (path === "/emi") return <Emi />;
    if (path === "/insights") return <Insights />;
    if (path === "/blog") return <Blog />;
    if (path === "/about") return <About />;
    if (path === "/contact") return <Contact />;
    if (path === "/login") return <Login />;
    if (path === "/post-property") return <PostProperty />;
    if (path.startsWith("/property/"))
      return <PropertyDetail id={decodeURIComponent(path.replace("/property/", ""))} />;
    return <NotFound />;
  }, [path]);

  return page;
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The property you're looking for isn't here.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
