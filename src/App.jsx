import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Lazy-loaded components
const Layout = lazy(() => import("./components/Layout"));
const HomePage = lazy(() => import("./pages/HomePage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CompanyProfile = lazy(() => import("./pages/CompanyProfile"));
const ErrorPage = lazy(() => import("./pages/ErrorPage"));
const ListsPage = lazy(() => import("./pages/ListsPage"));
const SavedPage = lazy(() => import("./pages/SavedPage"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },

      // AUTH + USER
      { path: "auth", element: <AuthPage /> },
      { path: "dashboard", element: <Dashboard /> },

      // COMPANY FLOW
      { path: "companies/:id", element: <CompanyProfile /> },

      // LISTS + SAVED
      { path: "lists", element: <ListsPage /> },
      { path: "saved", element: <SavedPage /> }
    ]
  }
]);

function App() {
  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;