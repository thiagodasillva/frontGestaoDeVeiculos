import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Comandos from './pages/Comandos';
import Clientes from './pages/Clientes';
import Alugueis from './pages/Alugueis';
import Veiculos from './pages/Veiculos';
import TipoVeiculos from './pages/TipoVeiculos';

// Componente para proteger rotas
function ProtectedRoute({ children }) {
  const { signed } = useContext(AuthContext);
  
  if (signed === undefined) {
    // Ainda carregando (opcional: mostrar loading)
    return null;
  }
  
  return signed ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Cadastro />} />
          <Route path="/dashboard" element={<ProtectedRoute><Comandos /></ProtectedRoute>} />
          <Route path="/clientes" element={<ProtectedRoute><Clientes /></ProtectedRoute>} />
          <Route path="/alugueis" element={<ProtectedRoute><Alugueis /></ProtectedRoute>} />
          <Route path="/veiculos" element={<ProtectedRoute><Veiculos /></ProtectedRoute>} />
          <Route path="/tipos" element={<ProtectedRoute><TipoVeiculos /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;