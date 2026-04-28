import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Comandos() {
  const navigate = useNavigate();

  const menus = [
    { name: 'Gestão de Clientes', path: '/clientes', color: 'bg-blue-600' },
    { name: 'Gestão de Veículos', path: '/veiculos', color: 'bg-green-600' },
    { name: 'Tipos de Veículos', path: '/tipos', color: 'bg-purple-600' },
    { name: 'Aluguéis', path: '/alugueis', color: 'bg-orange-600' },
  ];

  return (
    <div>
      <Navbar />
      <div className="p-10">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Painel de Controle</h1>
        <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
          {menus.map(menu => (
            <button 
              key={menu.path}
              onClick={() => navigate(menu.path)}
              className={`${menu.color} text-white h-32 rounded-xl text-xl font-bold shadow-lg hover:opacity-90 transition`}
            >
              {menu.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}