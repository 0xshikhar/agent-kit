// components/routing/AppRoutes.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "../../pages/Index";
import Yield from "../../pages/Yield";
import Docs from "../../pages/Docs";
import Portfolio from "../../pages/Portfolio";
import Charts from "../../pages/Charts";
import CopyTrading from "../../pages/CopyTrading";
import Strategies from "../../pages/Strategies";
import StrategyBuilder from "../../pages/StrategyBuilder";
import NotFound from "../../pages/NotFound";

export const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/yield" element={<Yield />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/charts" element={<Charts />} />
        <Route path="/copy-trading" element={<CopyTrading />} />
        <Route path="/strategies" element={<Strategies />} />
        <Route path="/strategies/builder" element={<StrategyBuilder />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};
