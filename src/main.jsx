import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppProvider } from './lib/app-context.jsx';
import App from './App.jsx';
import './styles.css';
import './app.css';

// A data router (one catch-all route, App keeps its own <Routes>) so pages can block navigation
// while they hold unsaved changes.
const router = createBrowserRouter([{ path: '*', element: <AppProvider><App /></AppProvider> }]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
