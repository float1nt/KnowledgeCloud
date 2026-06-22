import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { DocumentModulePage } from "../pages/DocumentModulePage";
import { DocumentReaderPage } from "../pages/DocumentReaderPage";
import { HomePage } from "../pages/HomePage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { TipDetailPage } from "../pages/TipDetailPage";
import { TipsPage } from "../pages/TipsPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tips/:id" element={<TipDetailPage />} />
        <Route path="/:module/:id" element={<DocumentReaderPage />} />
        <Route element={<AppShell />}>
          <Route path="/papers" element={<DocumentModulePage />} />
          <Route path="/work-summaries" element={<DocumentModulePage />} />
          <Route path="/courses" element={<DocumentModulePage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
        </Route>
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
