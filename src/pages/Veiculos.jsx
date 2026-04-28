import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Veiculos = () => {
  const [veiculos, setVeiculos] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [marcaBusca, setMarcaBusca] = useState('');
  const [formData, setFormData] = useState({ placa: '', modelo: '', marca: '', ano: '', cor: '', tipoVeiculo: '' });
  const [dispInfo, setDispInfo] = useState({ id: null, msg: '' });

  useEffect(() => { loadAll(); }, []);

  const loadAll = async () => {
    const [v, t] = await Promise.all([api.get('/veiculo'), api.get('/tv')]);
    setVeiculos(v.data);
    setTipos(t.data);
  };

  const handleSearchMarca = async () => {
    const res = await api.get(`/veiculo/marca/${marcaBusca}`);
    setVeiculos(res.data);
  };

  const checkDisponibilidade = async (id) => {
    // Exemplo usando data de hoje para teste da regra de negócio
    const inicio = new Date().toISOString();
    const fim = new Date(Date.now() + 86400000).toISOString();
    const res = await api.get(`/veiculo/${id}/disponibilidade`, { params: { inicio, fim } });
    setDispInfo({ id, msg: res.data.mensagem });
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Frota de Veículos</h1>
          <div className="flex gap-2">
            <input className="p-2 border rounded" placeholder="Filtrar Marca" onChange={e => setMarcaBusca(e.target.value)} />
            <button onClick={handleSearchMarca} className="bg-blue-600 text-white px-4 rounded">Filtrar</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {veiculos.map(v => (
            <div key={v.id} className="bg-white p-5 rounded-xl shadow-sm border">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{v.marca}</span>
                <span className={`text-[10px] px-2 py-1 rounded-full ${v.status === 'DISPONIVEL' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {v.status}
                </span>
              </div>
              <h2 className="text-xl font-bold mb-2">{v.modelo}</h2>
              <p className="text-sm text-gray-600 mb-4">Placa: <span className="font-mono">{v.placa}</span></p>
              
              <div className="flex flex-col gap-2">
                <button onClick={() => checkDisponibilidade(v.id)} className="text-xs bg-gray-100 py-1 rounded hover:bg-gray-200">Checar Disponibilidade</button>
                {dispInfo.id === v.id && <p className="text-[10px] text-blue-600 italic text-center">{dispInfo.msg}</p>}
                <div className="flex gap-2 mt-2">
                  <button className="flex-1 text-sm text-yellow-600 border border-yellow-600 rounded py-1">Editar</button>
                  <button onClick={async () => { await api.delete(`/veiculo/${v.id}`); loadAll(); }} className="flex-1 text-sm text-red-600 border border-red-600 rounded py-1">Excluir</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Veiculos;