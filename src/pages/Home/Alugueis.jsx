import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Alugueis = () => {
  const [alugueis, setAlugueis] = useState([]);
  const [valoresCalculados, setValoresCalculados] = useState({});

  useEffect(() => { loadAlugueis(); }, []);

  const loadAlugueis = async () => {
    const res = await api.get('/aluguel');
    setAlugueis(res.data);
  };

  const fetchValorAtual = async (id) => {
    const res = await api.get(`/aluguel/${id}/valor`);
    setValoresCalculados({...valoresCalculados, [id]: res.data});
  };

  const handleAction = async (id, action) => {
    await api.post(`/aluguel/${id}/${action}`);
    loadAlugueis();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-8 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Painel de Locações</h1>

        <div className="grid gap-6">
          {alugueis.map(a => (
            <div key={a.id} className="bg-white p-6 rounded-lg shadow-sm border flex flex-col md:flex-row justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded">ID #{a.id}</span>
                  <span className={`text-xs font-bold uppercase ${a.status === 'ATIVO' ? 'text-green-600' : 'text-gray-400'}`}>{a.status}</span>
                </div>
                <h3 className="text-lg font-bold">{a.clienteNome}</h3>
                <p className="text-sm text-gray-600">Veículo: <span className="font-semibold">{a.veiculoPlaca}</span></p>
                <p className="text-xs text-gray-400">Início: {new Date(a.dataInicio).toLocaleDateString()}</p>
              </div>

              <div className="mt-4 md:mt-0 flex flex-col items-end justify-center gap-3">
                {a.status === 'ATIVO' && (
                  <div className="flex gap-2">
                    <button onClick={() => fetchValorAtual(a.id)} className="text-xs text-blue-600 underline">Calcular Valor Hoje</button>
                    {valoresCalculados[a.id] && <span className="font-bold text-green-600">R$ {valoresCalculados[a.id]}</span>}
                  </div>
                )}
                
                <div className="flex gap-2">
                  {a.status === 'ATIVO' ? (
                    <>
                      <button onClick={() => handleAction(a.id, 'finalizar')} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Finalizar</button>
                      <button onClick={() => handleAction(a.id, 'cancelar')} className="bg-red-100 text-red-600 px-4 py-2 rounded text-sm hover:bg-red-200">Cancelar</button>
                    </>
                  ) : (
                    <button onClick={async () => { await api.delete(`/aluguel/${a.id}`); loadAlugueis(); }} className="text-gray-400 text-sm border px-3 py-1 rounded">Remover Registro</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Alugueis;