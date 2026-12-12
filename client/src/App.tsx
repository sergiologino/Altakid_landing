import { Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import HomePage from "@/pages/home";
import IphoneParentsPage from "@/pages/iphone-parents-page";
import FeaturesHubPage from "@/pages/features-hub-page";
import FeatureArticlePage from "@/pages/feature-article-page";
import HowItWorksPage from "@/pages/how-it-works-page";
import ParentalControlReviewPage from "@/pages/parental-control-review-page";
import { PARENTAL_CONTROL_REVIEW_PATH } from "@/lib/links";
import NotFoundPage from "@/pages/not-found-page";

function App() {
  return (
    <TooltipProvider>
      <Toaster />
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route caseSensitive path="dlya-iphone" element={<IphoneParentsPage />} />
          <Route caseSensitive path="funkcii" element={<FeaturesHubPage />} />
          <Route caseSensitive path="funkcii/:slug" element={<FeatureArticlePage />} />
          <Route caseSensitive path="kak-eto-rabotaet" element={<HowItWorksPage />} />
          <Route caseSensitive path={PARENTAL_CONTROL_REVIEW_PATH} element={<ParentalControlReviewPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </TooltipProvider>
  );
}

export default App;
