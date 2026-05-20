const express = require('express');
const CustomerController = require('./controllers/CustomerController');
const FavoriteController = require('./controllers/FavoriteController');

const router = express.Router();

// Clientes
router.post('/customers', CustomerController.create);
router.get('/customers', CustomerController.list);
router.put('/customers/:id', CustomerController.update);
router.delete('/customers/:id', CustomerController.remove);

// Favoritos
router.post('/customers/:id/favorites', FavoriteController.addFavorite);
router.get('/customers/:id/favorites', FavoriteController.listFavorites);
router.delete('/customers/:id/favorites/:productId', FavoriteController.removeFavorite);

module.exports = router;
