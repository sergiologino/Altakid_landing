import { Outlet } from "react-router-dom";
import { SeoHelmet } from "@/components/SeoHelmet";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

export function AppLayout() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-primary">
      <SeoHelmet />
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
