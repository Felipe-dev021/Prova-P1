const ProductRepository = require('../repositories/product.repository');

class ProductService {
  async getAllProducts() {
    return await ProductRepository.findAll();
  }

  async getProductById(id) {
    return await ProductRepository.findById(id);
  }

  async createProduct(productData) {
    return await ProductRepository.create(productData);
  }

  async updateProduct(id, productData) {
    return await ProductRepository.update(id, productData);
  }

  async deleteProduct(id) {
    return await ProductRepository.delete(id);
  }
}

module.exports = new ProductService();
