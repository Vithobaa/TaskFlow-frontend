import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Protectedroutes from './component/Protectedroutes'

// Pages
import Login from './pages/Login'
import Tasks from './pages/Tasks'
import Home from './pages/Home';
import Register from './pages/Register';

// IMPORTANT: Import Toaster from your UI folder, NOT 'sonner' directly
// This ensures it looks good in Dark Mode
import { Toaster } from "@/components/ui/sonner"

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path='/register' element={<Register />} />
        
        <Route
          path="/tasks"
          element={
            <Protectedroutes>
              <Tasks />
            </Protectedroutes>
          }
        />
      </Routes>

      <Toaster 
         position="top-center" 
         richColors 
         closeButton
      />
    </>
  );
};

export default App;