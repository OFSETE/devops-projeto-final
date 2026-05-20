import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCustomers, deleteCustomer } from '../api';
import toast from 'react-hot-toast';
import { Edit2, Trash2, Heart, Plus, Search } from 'lucide-react';

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const response = await getCustomers();
      setCustomers(response.data);
    } catch (error) {
      toast.error('Erro ao carregar clientes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      try {
        await deleteCustomer(id);
        toast.success('Cliente removido com sucesso!');
        fetchCustomers();
      } catch (error) {
        toast.error('Erro ao remover cliente');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="animate-pulse flex space-x-4 bg-gray-50 p-6 rounded-xl border border-gray-100">
            <div className="flex-1 space-y-4 py-1">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <p className="text-gray-500 text-sm mt-1">Gerencie seus clientes e seus produtos favoritos</p>
        </div>
        <Link to="/customers/new" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Novo Cliente
        </Link>
      </div>

      {customers.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-100 border-dashed">
          <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">Nenhum cliente encontrado</h3>
          <p className="text-gray-500 mb-4">Comece adicionando seu primeiro cliente ao sistema.</p>
          <Link to="/customers/new" className="btn-primary inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Adicionar Cliente
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {customers.map((customer) => (
            <div key={customer.id} className="card group hover:-translate-y-1 transition-transform duration-200">
              <div className="flex justify-between items-start mb-4">
                <div className="truncate pr-4">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">{customer.name}</h3>
                  <p className="text-sm text-gray-500 truncate mt-1">{customer.email}</p>
                </div>
                <div className="flex bg-gray-50 rounded-lg p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Link
                    to={`/customers/${customer.id}/edit`}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-md transition-colors"
                    title="Editar"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(customer.id)}
                    className="p-1.5 text-red-600 hover:bg-red-100 rounded-md transition-colors"
                    title="Excluir"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <Link
                  to={`/customers/${customer.id}/favorites`}
                  className="flex items-center justify-center gap-2 w-full py-2 bg-pink-50 text-pink-600 hover:bg-pink-100 rounded-lg transition-colors font-medium text-sm"
                >
                  <Heart className="w-4 h-4" />
                  Ver Favoritos
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
