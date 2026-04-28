import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Cadastro() {
  const [formData, setFormData] = useState({ name: '',telefone: '', cpf: '', password: '' });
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
        <input className="NomeCadastro" placeholder="Nome" onChange={e => setFormData({...formData, name: e.target.value})} />
        <input className="TelefoneCadastro" placeholder="Telefone" onChange={e => setFormData({...formData, telefone: e.target.value})} />
        <input className="CPFCadastro" placeholder="CPF" onChange={e => setFormData({...formData, cpf: e.target.value})} />
        <input className="senhaCadastro" type="password" placeholder="Senha" onChange={e => setFormData({...formData, password: e.target.value})} />
        <button className="BotaoFinalizar">Finalizar Cadastro</button>
        <p className="jaTemConta" onClick={() => navigate('/login')}>Já tenho conta</p>
      </form>
    </div>
  );
}