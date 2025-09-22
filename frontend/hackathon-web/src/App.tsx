import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layout/AppLayout";

import Index from "./pages/Index";
import Plan from "./pages/Plan";
import Market from "./pages/Market";
import PantryPage from "./pages/PantryRecipes"; // Kiler sayfan
import Medications from "./pages/Medications";
import DigitalTwin from "./pages/DigitalTwin";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings"; // Profili düzenle olarak kullan
import NotFound from "./pages/NotFound";
import { ApiTestPage } from "./pages/ApiTest"; // API Test sayfası
import Suggestion from "./pages/Suggestion"; // Öneri sayfası
import BMI from "./pages/BMI"; // BMI hesaplayıcı sayfası
import DrugInteractions from "./pages/DrugInteractions"; // İlaç etkileşimleri sayfası

const router = createBrowserRouter([
  {
    element: <AppLayout />, // Alt bar burada sabitleniyor
    children: [
      { path: "/", element: <Index /> },
      { path: "/plan", element: <Plan /> },
      { path: "/market", element: <Market /> },
      { path: "/pantry", element: <PantryPage /> }, // /kiler yerine /pantry
      { path: "/medications", element: <Medications /> },
      { path: "/digital-twin", element: <DigitalTwin /> },
      { path: "/profile", element: <Profile /> },
      { path: "/settings", element: <Settings /> }, // Profili düzenle
      { path: "/suggestion", element: <Suggestion /> }, // Öneri sayfası
      { path: "/bmi", element: <BMI /> }, // BMI hesaplayıcı sayfası
      { path: "/drug-interactions", element: <DrugInteractions /> }, // İlaç etkileşimleri sayfası
      { path: "/api-test", element: <ApiTestPage /> }, // API Test sayfası
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
