const prisma = require('../db');
const FakeStoreService = require('../services/FakeStoreService');

class FavoriteController {
  async addFavorite(req, res, next) {
    try {
      const { id: customerId } = req.params;
      const { productId } = req.body;

      if (!productId) return res.status(400).json({ error: 'O ID do produto é obrigatório' });

      const customer = await prisma.customer.findUnique({ where: { id: customerId } });
      if (!customer) return res.status(404).json({ error: 'Cliente não encontrado' });

      const product = await FakeStoreService.getProduct(productId);
      if (!product) return res.status(404).json({ error: 'Produto não encontrado na Fake Store API' });

      const existingFavorite = await prisma.favorite.findUnique({
        where: {
          customerId_productId: { customerId, productId: Number(productId) }
        }
      });
      if (existingFavorite) return res.status(400).json({ error: 'Produto já está nos favoritos deste cliente' });

      const favorite = await prisma.favorite.create({
        data: { customerId, productId: Number(productId) }
      });
      return res.status(201).json(favorite);
    } catch (error) {
      next(error);
    }
  }

  async listFavorites(req, res, next) {
    try {
      const { id: customerId } = req.params;
      
      const customer = await prisma.customer.findUnique({ where: { id: customerId } });
      if (!customer) return res.status(404).json({ error: 'Cliente não encontrado' });

      const favorites = await prisma.favorite.findMany({
        where: { customerId },
        orderBy: { createdAt: 'desc' }
      });

      const favoriteProducts = await Promise.all(
        favorites.map(async (fav) => {
          const product = await FakeStoreService.getProduct(fav.productId);
          return {
            favoriteId: fav.id,
            id: product.id,
            title: product.title,
            image: product.image,
            price: product.price,
            rating: product.rating
          };
        })
      );

      return res.json(favoriteProducts);
    } catch (error) {
      next(error);
    }
  }

  async removeFavorite(req, res, next) {
    try {
      const { id: customerId, productId } = req.params;

      const favorite = await prisma.favorite.findUnique({
        where: {
          customerId_productId: { customerId, productId: Number(productId) }
        }
      });

      if (!favorite) return res.status(404).json({ error: 'Favorito não encontrado' });

      await prisma.favorite.delete({
        where: { id: favorite.id }
      });
      
      return res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new FavoriteController();
