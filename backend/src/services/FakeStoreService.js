const axios = require('axios');

class FakeStoreService {
  constructor() {
    this.api = axios.create({
      baseURL: 'https://fakestoreapi.com'
    });
  }

  async getProduct(id) {
    try {
      const response = await this.api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return null;
      }
      throw error;
    }
  }
}

module.exports = new FakeStoreService();
