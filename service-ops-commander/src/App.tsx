import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import Inventory from './pages/Inventory';
import Technicians from './pages/Technicians';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/technicians" element={<Technicians />} />
        </Routes>
      </Layout>
    </Router>
  );
}
