export function calculateSaleTotals(items, products, taxRate) {
  const saleItems = items.map((item) => {
    const product = products.find((productItem) => productItem.id === item.productId);
    const unitPrice = product?.price ?? 0;
    const subtotal = Number((unitPrice * item.quantity).toFixed(2));

    return {
      productId: item.productId,
      sku: product?.sku ?? '',
      name: product?.name ?? '',
      unitPrice,
      quantity: item.quantity,
      subtotal,
    };
  });

  const subtotal = saleItems.reduce((sum, item) => sum + item.subtotal, 0);
  const taxAmount = Number(((subtotal * (taxRate / 100)) || 0).toFixed(2));
  const total = Number((subtotal + taxAmount).toFixed(2));

  return { saleItems, subtotal, taxAmount, total };
}

export function createSaleCode() {
  const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `SM-${timestamp}-${Math.floor(Math.random() * 9000 + 1000)}`;
}
