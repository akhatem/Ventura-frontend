import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global/App.css';
import 'react-quill/dist/quill.snow.css';
import './styles/global/quill-content.css';
import {
  Header,
  Hero,
  LegacySection,
  TieredSection,
  GlobalSection,
  ComplianceSection,
  ContactSection,
  Footer
} from './components';
import { AdminLayout, Services, ServiceTypes, Commodities, Compliance, QuotaRequests, Settings, Continents, Countries } from './pages/admin';
import Login from './pages/admin/Login';
import ProtectedRoute from './components/ProtectedRoute';

function HomePage() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <LegacySection />
      <TieredSection />
      <GlobalSection />
      <ComplianceSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/admin_panel" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/admin/admin_panel/services" replace />} />
          <Route path="services" element={<Services />} />
          <Route path="service-types" element={<ServiceTypes />} />
          <Route path="commodities" element={<Commodities />} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="quota-requests" element={<QuotaRequests />} />
          <Route path="continents" element={<Continents />} />
          <Route path="countries" element={<Countries />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;