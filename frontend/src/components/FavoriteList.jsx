import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getFavorites, addFavorite, removeFavorite } from '../api';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowLeft, Trash2, Plus, Star } from 'lucide-react';

export default function FavoriteList() {
  const { id: customerId } = useParams();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // States para adicionar novo favorito
  const [allProducts, setAllProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [isAddingMode, setIsAddingMode] = useState(false);

  const fetchFavorites = async () => {
    try {
      const response = await getFavorites(customerId);
      setFavorites(response.data);
    } catch (error) {
      toast.error('Erro ao carregar favoritos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [customerId]);

  const loadFakeStoreProducts = async () => {
    if (allProducts.length > 0) return;
    setLoadingProducts(true);
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setAllProducts(response.data);
    } catch (error) {
      toast.error('Erro ao carregar produtos da Fake Store');
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleAddFavorite = async (e) => {
    e.preventDefault();
    if (!selectedProductId) return;

    try {
      await addFavorite(customerId, selectedProductId);
      toast.success('Produto favoritado!');
      setSelectedProductId('');
      setIsAddingMode(false);
      fetchFavorites();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao adicionar favorito');
    }
  };

  const handleRemoveFavorite = async (productId) => {
    if (window.confirm('Remover este produto dos favoritos?')) {
      try {
        await removeFavorite(customerId, productId);
        toast.success('Favorito removido!');
        fetchFavorites();
      } catch (error) {
        toast.error('Erro ao remover favorito');
      }
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Produtos Favoritos</h1>
            <p className="text-gray-500 text-sm mt-1">Gerencie os produtos favoritos do cliente</p>
          </div>
        </div>
        {!isAddingMode && (
          <button 
            onClick={() => {
              setIsAddingMode(true);
              loadFakeStoreProducts();
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Adicionar Favorito
          </button>
        )}
      </div>

      {isAddingMode && (
        <div className="card mb-8 bg-blue-50/50 border-blue-100">
          <form onSubmit={handleAddFavorite} className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Selecione um produto</label>
              <select
                className="input-field"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                required
                disabled={loadingProducts}
              >
                <option value="">{loadingProducts ? 'Carregando produtos...' : 'Escolha um produto da loja'}</option>
                {allProducts.map(p => (
                  <option key={p.id} value={p.id}>{p.title} - ${p.price}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <button 
                type="button" 
                onClick={() => setIsAddingMode(false)}
                className="btn-secondary w-full sm:w-auto"
              >
                Cancelar
              </button>
              <button type="submit" className="btn-primary w-full sm:w-auto" disabled={!selectedProductId}>
                Salvar
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse bg-gray-50 rounded-xl h-64 border border-gray-100"></div>
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl border border-gray-100 border-dashed">
          <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-yellow-400">
            <Star className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">Nenhum favorito</h3>
          <p className="text-gray-500">Este cliente ainda não possui produtos favoritos.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((product) => (
            <div key={product.favoriteId} className="card flex flex-col h-full group hover:-translate-y-1 transition-transform duration-200">
              <div className="relative h-48 mb-4 bg-white rounded-lg p-4 flex items-center justify-center border border-gray-50">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="max-h-full object-contain mix-blend-multiply"
                />
                <button
                  onClick={() => handleRemoveFavorite(product.id)}
                  className="absolute top-2 right-2 p-2 bg-red-100 text-red-600 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-200 transition-all shadow-sm"
                  title="Remover"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2" title={product.title}>
                    {product.title}
                  </h3>
                  {product.rating && (
                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-700">{product.rating.rate}</span>
                      <span className="text-xs text-gray-500">({product.rating.count} reviews)</span>
                    </div>
                  )}
                </div>
                <div className="text-xl font-bold text-blue-600">
                  ${Number(product.price).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
