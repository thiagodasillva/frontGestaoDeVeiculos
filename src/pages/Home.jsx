import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-900 text-white p-10">
      <h1 className="text-5xl font-bold mb-4">RentMaster Pro</h1>
      <p className="text-xl mb-8 max-w-md text-center">
        A melhor experiência em gestão de frotas do Brasil. 
        Segurança, rapidez e veículos de alta performance ao seu alcance.
      </p>
      
      <div className="flex gap-4">
        <button 
          onClick={() => navigate('/register')}
          className="bg-white text-blue-900 px-6 py-2 rounded font-bold hover:bg-gray-200"
        >
          Criar Usuário
        </button>
        <button 
          onClick={() => navigate('/login')}
          className="bg-blue-500 text-white px-6 py-2 rounded font-bold hover:bg-blue-600"
        >
          Entrar agora
        </button>
      </div>
    </div>
  );
}