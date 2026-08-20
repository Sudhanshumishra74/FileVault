import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { Login, Register, AuthSuccess } from './pages/auth/AuthPages';
import { Workspace } from './pages/Workspace';
import { FilePreviewPage } from './pages/FilePreviewPage';

function Protected() { const { user, loading } = useAuth(); if (loading) return <div className="boot">Loading FileVault...</div>; return user ? <AppLayout><Outlet /></AppLayout> : <Navigate to="/auth/login" replace />; }
export default function App() { return <Routes><Route path="/auth/login" element={<Login />} /><Route path="/auth/register" element={<Register />} /><Route path="/auth/success" element={<AuthSuccess />} /><Route element={<Protected />}><Route path="/" element={<Navigate to="/dashboard" replace />} /><Route path="/dashboard" element={<Workspace view="dashboard" />} /><Route path="/files" element={<Workspace view="files" />} /><Route path="/files/:id" element={<FilePreviewPage />} /><Route path="/shared" element={<Workspace view="shared" />} /><Route path="/recent" element={<Workspace view="recent" />} /><Route path="/trash" element={<Workspace view="trash" />} /></Route><Route path="*" element={<Navigate to="/dashboard" replace />} /></Routes>; }
