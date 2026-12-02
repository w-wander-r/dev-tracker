import './reset.css';
import './index.css';
import { useState, type ReactNode } from "react"
import Header from "./components/header/Header";
import Actions from './components/actionButtons/Actions';
import Board from './components/Board/Board';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import MainPage from './pages/MainPage';

function ProtectedRoute({children}: {children: ReactNode}) {
  const token = localStorage.getItem('token');
  if(!token) {
    return <Navigate to="/login" replace/>;
  }
  return <>{children}</>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />

        <Route path='/' element={
          <ProtectedRoute>
              <MainPage/>
          </ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App
