import { Outlet } from "react-router-dom";
import { RouteMetadata } from "@/components/RouteMetadata";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MetrikaPageView } from "@/components/MetrikaPageView";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

export function AppLayout() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-primary">
      <RouteMetadata />
      <ScrollToTop />
      <MetrikaPageView />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
