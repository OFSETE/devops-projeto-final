import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { createCustomer, updateCustomer, api } from '../api';
import toast from 'react-hot-toast';
import { ArrowLeft, Save } from 'lucide-react';

export default function CustomerForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      // Usando o endpoint de listagem para buscar, pois não criamos um getCustomerById específico
      // Em uma aplicação real, teríamos um GET /customers/:id
      setLoading(true);
      api.get('/customers').then(res => {
        const customer = res.data.find(c => c.id === id);
        if (customer) {
          setFormData({ name: customer.name, email: customer.email });
        } else {
          toast.error('Cliente não encontrado');
          navigate('/');
        }
      }).catch(() => toast.error('Erro ao buscar cliente'))
        .finally(() => setLoading(false));
    }
  }, [id, navigate, isEditing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing) {
        await updateCustomer(id, formData);
        toast.success('Cliente atualizado com sucesso!');
      } else {
        await createCustomer(formData);
        toast.success('Cliente criado com sucesso!');
      }
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao salvar cliente');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/" className="p-2 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Editar Cliente' : 'Novo Cliente'}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="Ex: João da Silva"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
            <input
              type="email"
              required
              className="input-field"
              placeholder="Ex: joao@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          
          <div className="pt-4 flex justify-end gap-3">
            <Link to="/" className="btn-secondary">Cancelar</Link>
            <button 
              type="submit" 
              className="btn-primary flex items-center gap-2"
              disabled={loading}
            >
              <Save className="w-4 h-4" />
              {loading ? 'Salvando...' : 'Salvar Cliente'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
