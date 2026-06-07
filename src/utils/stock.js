export function getStockStatus(product) {
  if (!product) {
    return 'available';
  }

  if (product.stock <= 0) {
    return 'out';
  }

  if (product.stock <= product.minStock) {
    return 'low';
  }

  return 'available';
}

export function isLowStock(product) {
  return product.stock > 0 && product.stock <= product.minStock;
}
