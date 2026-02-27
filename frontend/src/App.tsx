import { useEffect, useState } from 'react';
import axios from 'axios';


interface Product {
  id?: number;
  name: string;
  price: string;
  in_stock: boolean;
  category_name?: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");
  
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [inStock, setInStock] = useState(true);

  const loadProducts = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/products/');
      setProducts(res.data);
    } catch (err) {
      console.error("Erro ao buscar dados:", err);
      setError("Não foi possível conectar ao servidor.");
    }
  };

  
  useEffect(() => { loadProducts(); }, []);

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post('http://127.0.0.1:8000/api/products/', {
        name,
        price,
        in_stock: inStock,
        category: 1 
      });
      
      setName(""); setPrice(""); setInStock(true);
      loadProducts();
    } catch (err: any) {
      setError("Erro ao salvar: verifique os campos e a conexão.");
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">THE INVENTORY DASHBOARD</h1>
          <p className="text-gray-500 mt-2">Gerenciamento de estoque em tempo real</p>
        </header>

        {}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Novo Produto</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Nome</label>
              <input value={name} onChange={e => setName(e.target.value)} required
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500" type="text" placeholder="Ex: Monitor 4K" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Preço (R$)</label>
              <input value={price} onChange={e => setPrice(e.target.value)} required
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2.5" type="number" step="0.01" placeholder="0.00" />
            </div>
            <div className="flex items-center h-12">
              <input checked={inStock} onChange={e => setInStock(e.target.checked)}
                type="checkbox" className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500" id="stock" />
              <label htmlFor="stock" className="ml-2 text-sm font-medium text-gray-700">Disponível em Estoque</label>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition duration-200 shadow-md">
              Adicionar Produto
            </button>
          </form>
        </div>

        {}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
            <div className="flex">
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          </div>
        )}

        {}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-gray-800">{p.name}</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${p.in_stock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {p.in_stock ? 'STOCK OK' : 'OUT OF STOCK'}
                </span>
              </div>
              <p className="text-2xl font-black text-blue-600 mt-2">R$ {p.price}</p>
              <div className="mt-4 pt-4 border-t border-gray-50">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Categoria: {p.category_name || "Geral"}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;