import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/'); // Volta para a Home principal
  };

  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between items-center px-10">
      <div className="font-bold text-xl cursor-pointer" onClick={() => navigate('/dashboard')}>
        RentMaster
      </div>
      <button 
        onClick={handleLogout}
        className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
      >
        Sair (Logoff)
      </button>
    </nav>
  );
}