/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FleetDashboard from './pages/FleetDashboard';
import SupplyChainDashboard from './pages/SupplyChainDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FleetDashboard />} />
        <Route path="/supply-chain" element={<SupplyChainDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
