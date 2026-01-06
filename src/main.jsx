import React from "react";
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import App from './App.jsx'
import Authprovider from './context/Authcontext.jsx';
import { ThemeProvider } from "./context/ThemeContext.jsx";
import "./index.css";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Authprovider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Authprovider>
  </BrowserRouter>
)