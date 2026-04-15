const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'classicmodels.db'),
  logging: false,
});

// ==================== MODELS (ORM) ====================

const Customer = sequelize.define('Customer', {
  customerNumber: { type: DataTypes.INTEGER, primaryKey: true },
  customerName:   { type: DataTypes.STRING, allowNull: false },
  contactLastName:  DataTypes.STRING,
  contactFirstName: DataTypes.STRING,
  phone:    DataTypes.STRING,
  city:     DataTypes.STRING,
  country:  DataTypes.STRING,
  creditLimit: DataTypes.DECIMAL(10, 2),
}, { tableName: 'customers', timestamps: false });

const Product = sequelize.define('Product', {
  productCode: { type: DataTypes.STRING, primaryKey: true },
  productName: { type: DataTypes.STRING, allowNull: false },
  productLine: DataTypes.STRING,
  productScale: DataTypes.STRING,
  productVendor: DataTypes.STRING,
  quantityInStock: DataTypes.INTEGER,
  buyPrice:  DataTypes.DECIMAL(10, 2),
  MSRP:      DataTypes.DECIMAL(10, 2),
}, { tableName: 'products', timestamps: false });

const ProductLine = sequelize.define('ProductLine', {
  productLine: { type: DataTypes.STRING, primaryKey: true },
  textDescription: DataTypes.TEXT,
}, { tableName: 'productlines', timestamps: false });

const Order = sequelize.define('Order', {
  orderNumber: { type: DataTypes.INTEGER, primaryKey: true },
  orderDate:    DataTypes.DATEONLY,
  requiredDate: DataTypes.DATEONLY,
  shippedDate:  DataTypes.DATEONLY,
  status:       DataTypes.STRING,
  customerNumber: DataTypes.INTEGER,
}, { tableName: 'orders', timestamps: false });

const OrderDetail = sequelize.define('OrderDetail', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  orderNumber:     DataTypes.INTEGER,
  productCode:     DataTypes.STRING,
  quantityOrdered: DataTypes.INTEGER,
  priceEach:       DataTypes.DECIMAL(10, 2),
  orderLineNumber: DataTypes.INTEGER,
}, { tableName: 'orderdetails', timestamps: false });

const Payment = sequelize.define('Payment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  customerNumber: DataTypes.INTEGER,
  checkNumber:    DataTypes.STRING,
  paymentDate:    DataTypes.DATEONLY,
  amount:         DataTypes.DECIMAL(10, 2),
}, { tableName: 'payments', timestamps: false });

// ==================== ASSOCIATIONS ====================

Customer.hasMany(Order,       { foreignKey: 'customerNumber' });
Order.belongsTo(Customer,     { foreignKey: 'customerNumber' });

Order.hasMany(OrderDetail,    { foreignKey: 'orderNumber' });
OrderDetail.belongsTo(Order,  { foreignKey: 'orderNumber' });

Product.hasMany(OrderDetail,  { foreignKey: 'productCode' });
OrderDetail.belongsTo(Product,{ foreignKey: 'productCode' });

ProductLine.hasMany(Product,  { foreignKey: 'productLine' });
Product.belongsTo(ProductLine,{ foreignKey: 'productLine' });

Customer.hasMany(Payment,     { foreignKey: 'customerNumber' });
Payment.belongsTo(Customer,   { foreignKey: 'customerNumber' });

module.exports = {
  sequelize,
  Customer,
  Product,
  ProductLine,
  Order,
  OrderDetail,
  Payment,
};
