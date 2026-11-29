import { Route, Routes } from "react-router-dom";

import { RootLayout } from "@/components/layout/RootLayout";

import { CarDetailPage } from "./pages/CarDetailsPage/CarDetailsPage";
import { HomePage } from "./pages/HomePage/HomePage";
import { CarsPage } from "./pages/CarsPage/CarsPage";
import { LocationsPage } from "./pages/LocationsPage/LocationsPage";
import { HowItWorksPage } from "./pages/HowItWorksPage/HowItWorksPage";
import { HelpPage } from "./pages/HelpPage/HelpPage";

function Placeholder({ title }: { title: string }) {
  return (
    <main className="container" style={{ paddingBlock: "2rem" }}>
      <h1>{title}</h1>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="cars" element={<CarsPage />} />
        <Route path="cars/:id" element={<CarDetailPage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="help" element={<HelpPage />} />
        <Route path="login" element={<Placeholder title="Log in" />} />
        <Route path="signup" element={<Placeholder title="Sign up" />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}
