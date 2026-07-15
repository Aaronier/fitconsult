import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import FinancePage from './pages/FinancePage';
import SoftwarePage from './pages/SoftwarePage';
import ManagementPage from './pages/ManagementPage';
import RequestFormPage from './pages/RequestFormPage';
import RecruitmentPage from './pages/RecruitmentPage';


function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/finance" element={<FinancePage />} />
        <Route path="/software" element={<SoftwarePage />} />
        <Route path="/management" element={<ManagementPage />} />
        <Route path="/request-form" element={<RequestFormPage />} />
        <Route path="/recruitment" element={<RecruitmentPage />} />
      </Routes>
    </Router>
  );
}

export default App;