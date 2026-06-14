import {
 BrowserRouter,
 Routes,
 Route
} from "react-router-dom";

import Dashboard
from "./pages/Dashboard";

import Customers
from "./pages/Customers";

import CampaignBuilder
from "./pages/CampaignBuilder";

import Analytics
from "./pages/Analytics";

import CampaignHistory
from "./pages/CampaignHistory";

function App() {

 return (

  <BrowserRouter>

   <Routes>

    <Route
      path="/"
      element={<Dashboard />}
    />

    <Route
      path="/customers"
      element={<Customers />}
    />

    <Route
      path="/campaigns"
      element={<CampaignBuilder />}
    />

    <Route
      path="/analytics"
      element={<Analytics />}
    />

    <Route
    path="/history"
    element={<CampaignHistory />}
    />

   </Routes>

  </BrowserRouter>

 );
}

export default App;