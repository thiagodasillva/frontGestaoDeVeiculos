import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const TipoVeiculos = () => {
  const [tipos, setTipos] = useState([]);
  const [newPreco, setNewPreco] = useState({});

  useEffect(() => { loadTipos(); }, []);

  const loadTipos = async () => {
    const res = await api.get('/tv');
    setTipos(res.data);
  };

  const handleUpdatePreco = async (id) => {
    try {
      await api.patch(`/tv/preco/${id}`, null, { params: { precoDiario: newPreco[id] } });
      alert("Preço atualizado!");
      loadTipos();
    } catch (err) { alert("Valor inválido (mínimo R$ 3,00)"); }
  };

  return (
    <div>
      <Navbar />
      <div className="p-8 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Categorias e Tarifas</h1>
        
        <div className="grid gap-4">
          {tipos.map(t => (
            <div key={t.id} className="bg-white border-l-8 border-purple-600 p-6 rounded-lg shadow-md flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="text-gray-500 text-sm">{t.descricao}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-gray-400 uppercase">Diária Atual</p>
                  <p className="text-2xl font-black text-purple-700">R$ {t.precoDiario}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <input 
                    type="number" 
                    className="w-24 p-1 border rounded text-sm" 
                    placeholder="Novo valor"
                    onChange={e => setNewPreco({...newPreco, [t.id]: e.target.value})}
                  />
                  <button onClick={() => handleUpdatePreco(t.id)} className="bg-purple-600 text-white text-[10px] py-1 rounded">Atualizar Preço</button>
                </div>
                <button onClick={async () => { await api.delete(`/tv/${t.id}`); loadTipos(); }} className="text-red-500 hover:bg-red-50 p-2 rounded">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TipoVeiculos;