import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingPage from './components/LoadingPage';
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Discover = lazy(() => import('./pages/Discover'));
const BookPage = lazy(() => import('./pages/BookPage'));
const Reader = lazy(() => import('./pages/Reader'));
const Shelf = lazy(() => import('./pages/Shelf'));
const Notes = lazy(() => import('./pages/Notes'));
const Register = lazy(() => import('./pages/Register'));
const Login = lazy(() => import('./pages/Login'));
const Account = lazy(() => import('./pages/Account'));
const NotFound = lazy(() => import('./pages/NotFound'));
export default function App() {
  return <Suspense fallback={<LoadingPage />}><Routes>
    <Route path="/" element={<Navigate to="/workspace" replace />} />
    <Route path="/workspace" element={<Layout />}>
      <Route index element={<Dashboard />} />
      <Route path="discover" element={<Discover />} />
      <Route path="book/:id" element={<BookPage />} />
      <Route path="read/:id" element={<Reader />} />
      <Route path="shelf" element={<Shelf />} />
      <Route path="notes" element={<Notes />} />
      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
      <Route element={<ProtectedRoute />}><Route path="account" element={<Account />} /></Route>
      <Route path="*" element={<NotFound />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes></Suspense>;
}
