// components/routing/AppRoutes.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "../layout/AppLayout";
import Index from "../../pages/Index";
import Yield from "../../pages/Yield";
import Docs from "../../pages/Docs";
import Portfolio from "../../pages/Portfolio";
import Charts from "../../pages/Charts";
import CopyTrading from "../../pages/CopyTrading";
import Strategies from "../../pages/Strategies";
import StrategyBuilder from "../../pages/StrategyBuilder";
import NotFound from "../../pages/NotFound";

// V2 App Pages
import { AIChatPage } from "../../pages/app/AIChatPage";
import { HistoryPage } from "../../pages/app/HistoryPage";
import { NewsPage } from "../../pages/app/NewsPage";
import { InsightsPage } from "../../pages/app/InsightsPage";
import { TokenTrackingPage } from "../../pages/app/TokenTrackingPage";
import { LiveTradingPage } from "../../pages/app/LiveTradingPage";
import { AnalyticsPage } from "../../pages/app/AnalyticsPage";
import { CopyTradingPage } from "../../pages/app/CopyTradingPage";
import { StrategiesPage } from "../../pages/app/StrategiesPage";

export const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page (No Sidebar) */}
        <Route path="/" element={<Index />} />
        
        {/* V2 App Routes (With Sidebar Layout) */}
        <Route path="/app/*" element={
          <AppLayout>
            <Routes>
              <Route path="chat" element={<AIChatPage />} />
              <Route path="history" element={<HistoryPage />} />
              <Route path="news" element={<NewsPage />} />
              <Route path="insights" element={<InsightsPage />} />
              <Route path="token-tracking" element={<TokenTrackingPage />} />
              <Route path="live-trading" element={<LiveTradingPage />} />
              <Route path="copy-trading" element={<CopyTradingPage />} />
              <Route path="strategies" element={<StrategiesPage />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="analytics" element={<AnalyticsPage />} />
            </Routes>
          </AppLayout>
        } />

        {/* Legacy Routes (Keep for backward compatibility) */}
        <Route path="/yield" element={<Yield />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/charts" element={<Charts />} />
        <Route path="/strategies/builder" element={<StrategyBuilder />} />
        
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};
