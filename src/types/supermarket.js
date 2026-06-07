export const THEME_MODES = ['light', 'dark', 'system'];
export const STOCK_MOVEMENT_TYPES = ['in', 'out', 'adjustment'];

/**
 * @typedef {'light' | 'dark' | 'system'} ThemeMode
 */

/**
 * @typedef {Object} Category
 * @property {string} id
 * @property {string} name
 * @property {string=} description
 * @property {boolean} isActive
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} sku
 * @property {string} name
 * @property {string} categoryId
 * @property {number} price
 * @property {number} cost
 * @property {number} stock
 * @property {number} minStock
 * @property {string} unit
 * @property {boolean} isActive
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @typedef {Object} CartItem
 * @property {string} productId
 * @property {number} quantity
 */

/**
 * @typedef {Object} SaleItem
 * @property {string} productId
 * @property {string} sku
 * @property {string} name
 * @property {number} unitPrice
 * @property {number} quantity
 * @property {number} subtotal
 */

/**
 * @typedef {Object} Sale
 * @property {string} id
 * @property {string} code
 * @property {SaleItem[]} items
 * @property {number} subtotal
 * @property {number} taxRate
 * @property {number} taxAmount
 * @property {number} total
 * @property {string} createdAt
 */

/**
 * @typedef {'in' | 'out' | 'adjustment'} StockMovementType
 */

/**
 * @typedef {Object} StockMovement
 * @property {string} productId
 * @property {StockMovementType} type
 * @property {number} quantity
 * @property {number} previousStock
 * @property {number} newStock
 * @property {string} reason
 * @property {string} createdAt
 */

/**
 * @typedef {Object} SupermarketSettings
 * @property {number} taxRate
 */
