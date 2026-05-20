const prisma = require('../db');

class CustomerController {
  async create(req, res, next) {
    try {
      const { name, email } = req.body;
      if (!name || !email) {
        return res.status(400).json({ error: 'Nome e email são obrigatórios' });
      }

      const existingCustomer = await prisma.customer.findUnique({ where: { email } });
      if (existingCustomer) {
        return res.status(400).json({ error: 'Email já cadastrado' });
      }

      const customer = await prisma.customer.create({
        data: { name, email }
      });
      return res.status(201).json(customer);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const customers = await prisma.customer.findMany({
        orderBy: { createdAt: 'desc' }
      });
      return res.json(customers);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { name, email } = req.body;
      
      const existingCustomer = await prisma.customer.findUnique({ where: { id } });
      if (!existingCustomer) return res.status(404).json({ error: 'Cliente não encontrado' });

      if (email && email !== existingCustomer.email) {
        const emailInUse = await prisma.customer.findUnique({ where: { email } });
        if (emailInUse) return res.status(400).json({ error: 'Email já cadastrado por outro cliente' });
      }

      const customer = await prisma.customer.update({
        where: { id },
        data: { name, email }
      });
      return res.json(customer);
    } catch (error) {
      next(error);
    }
  }

  async remove(req, res, next) {
    try {
      const { id } = req.params;
      const existingCustomer = await prisma.customer.findUnique({ where: { id } });
      if (!existingCustomer) return res.status(404).json({ error: 'Cliente não encontrado' });

      await prisma.customer.delete({ where: { id } });
      return res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CustomerController();
