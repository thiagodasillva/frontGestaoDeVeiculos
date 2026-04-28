import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Clientes = () => {
  const [clientes, setClientes] = useState([]);
  const [searchCpf, setSearchCpf] = useState('');
  const [formData, setFormData] = useState({ name: '', cpf: '', telefone: '', password: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { loadClientes(); }, []);

  const loadClientes = async () => {
    const res = await api.get('/cliente');
    setClientes(res.data);
  };

  const handleSearchCpf = async () => {
    if (!searchCpf) return loadClientes();
    try {
      const res = await api.get(`/cliente/cpf/${searchCpf}`);
      setClientes([res.data]);
    } catch (err) { alert("Cliente não encontrado"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/cliente/${editingId}`, formData);
      } else {
        await api.post('/cliente', formData);
      }
      resetForm();
      loadClientes();
    } catch (err) { alert("Erro na operação"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Excluir cliente?")) {
      await api.delete(`/cliente/${id}`);
      loadClientes();
    }
  };

  const resetForm = () => {
    setFormData({ name: '', cpf: '', telefone: '', password: '' });
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Gestão de Clientes</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Formulário */}
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-xl font-semibold mb-4">{editingId ? 'Editar' : 'Novo'} Cliente</h2>
            <input className="w-full mb-3 p-2 border rounded" placeholder="Nome" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            <input className="w-full mb-3 p-2 border rounded" placeholder="CPF (somente números)" value={formData.cpf} onChange={e => setFormData({...formData, cpf: e.target.value})} required />
            <input className="w-full mb-3 p-2 border rounded" placeholder="Telefone" value={formData.telefone} onChange={e => setFormData({...formData, telefone: e.target.value})} required />
            {!editingId && <input className="w-full mb-4 p-2 border rounded" type="password" placeholder="Senha" onChange={e => setFormData({...formData, password: e.target.value})} required />}
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Salvar</button>
            {editingId && <button onClick={resetForm} className="w-full mt-2 text-gray-500">Cancelar</button>}
          </form>

          {/* Listagem e Busca */}
          <div className="md:col-span-2">
            <div className="flex gap-2 mb-4">
              <input className="flex-1 p-2 border rounded" placeholder="Buscar por CPF..." value={searchCpf} onChange={e => setSearchCpf(e.target.value)} />
              <button onClick={handleSearchCpf} className="bg-gray-800 text-white px-4 rounded">Buscar</button>
            </div>

            <table className="w-full bg-white rounded-lg shadow overflow-hidden">
              <thead className="bg-blue-900 text-white">
                <tr><th className="p-3 text-left">Nome</th><th className="p-3 text-left">CPF</th><th className="p-3 text-center">Ações</th></tr>
              </thead>
              <tbody>
                {clientes.map(c => (
                  <tr key={c.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{c.name}</td>
                    <td className="p-3">{c.cpf}</td>
                    <td className="p-3 text-center flex justify-center gap-3">
                      <button onClick={() => {setEditingId(c.id); setFormData(c);}} className="text-yellow-600 font-medium">Editar</button>
                      <button onClick={() => handleDelete(c.id)} className="text-red-600 font-medium">Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clientes;