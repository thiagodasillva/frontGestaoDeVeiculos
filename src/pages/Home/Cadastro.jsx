import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Cadastro() {
  const [formData, setFormData] = useState({ name: '', cpf: '', telefone: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/cliente', formData);
      alert("Usuário criado com sucesso!");
      navigate('/login'); // Vai para o login após criar
    } catch (err) {
      alert("Erro ao cadastrar. Verifique os dados.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-blue-900">Novo Cadastro</h2>
        <input className="w-full mb-3 p-2 border" placeholder="Nome" onChange={e => setFormData({...formData, name: e.target.value})} />
        <input className="w-full mb-3 p-2 border" placeholder="CPF" onChange={e => setFormData({...formData, cpf: e.target.value})} />
        <input className="w-full mb-3 p-2 border" placeholder="Telefone" onChange={e => setFormData({...formData, telefone: e.target.value})} />
        <input className="w-full mb-3 p-2 border" type="password" placeholder="Senha" onChange={e => setFormData({...formData, password: e.target.value})} />
        <button className="w-full bg-green-500 text-white p-2 rounded">Finalizar Cadastro</button>
        <p className="mt-4 text-center cursor-pointer text-blue-600" onClick={() => navigate('/login')}>Já tenho conta</p>
      </form>
    </div>
  );
}