const express = require('express');
const { Op } = require('sequelize');
const { sequelize, Customer, Product, ProductLine, Order, OrderDetail, Payment } = require('./models');

const router = express.Router();

// =====================================================================
// CUSTOMERS - RESTful CRUD + Search
// =====================================================================

// GET /api/customers - Lấy danh sách khách hàng (có tìm kiếm & phân trang)
router.get('/customers', async (req, res) => {
  try {
    const { search, country, page = 1, limit = 20 } = req.query;
    const where = {};
    if (search) {
      where[Op.or] = [
        { customerName: { [Op.like]: `%${search}%` } },
        { contactFirstName: { [Op.like]: `%${search}%` } },
        { contactLastName: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } },
      ];
    }
    if (country) where.country = country;
    const { rows, count } = await Customer.findAndCountAll({
      where,
      offset: (page - 1) * limit,
      limit: +limit,
      order: [['customerName', 'ASC']],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/customers/:id
router.get('/customers/:id', async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id, { include: [Order, Payment] });
    if (!customer) return res.status(404).json({ error: 'Customer not found' });
    res.json(customer);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// =====================================================================
// PRODUCTS - RESTful CRUD + Search
// =====================================================================

// GET /api/products
router.get('/products', async (req, res) => {
  try {
    const { search, productLine, page = 1, limit = 20 } = req.query;
    const where = {};
    if (search) {
      where[Op.or] = [
        { productName: { [Op.like]: `%${search}%` } },
        { productCode: { [Op.like]: `%${search}%` } },
        { productVendor: { [Op.like]: `%${search}%` } },
      ];
    }
    if (productLine) where.productLine = productLine;
    const { rows, count } = await Product.findAndCountAll({
      where,
      offset: (page - 1) * limit,
      limit: +limit,
      order: [['productName', 'ASC']],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/productlines
router.get('/productlines', async (req, res) => {
  try {
    const lines = await ProductLine.findAll();
    res.json(lines);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// =====================================================================
// ORDERS - RESTful CRUD + Search
// =====================================================================

// GET /api/orders
router.get('/orders', async (req, res) => {
  try {
    const { customerNumber, status, fromDate, toDate, page = 1, limit = 20 } = req.query;
    const where = {};
    if (customerNumber) where.customerNumber = customerNumber;
    if (status) where.status = status;
    if (fromDate || toDate) {
      where.orderDate = {};
      if (fromDate) where.orderDate[Op.gte] = fromDate;
      if (toDate) where.orderDate[Op.lte] = toDate;
    }
    const { rows, count } = await Order.findAndCountAll({
      where,
      include: [{ model: Customer, attributes: ['customerName'] }],
      offset: (page - 1) * limit,
      limit: +limit,
      order: [['orderDate', 'DESC']],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/orders/:id
router.get('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: Customer },
        { model: OrderDetail, include: [Product] },
      ],
    });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// =====================================================================
// STATISTICS & ANALYTICS APIs
// =====================================================================

// GET /api/stats/revenue-by-customer - Doanh thu theo khách hàng
router.get('/stats/revenue-by-customer', async (req, res) => {
  try {
    const { fromDate, toDate, limit = 10 } = req.query;
    let dateFilter = '';
    if (fromDate) dateFilter += ` AND o.orderDate >= '${fromDate}'`;
    if (toDate)   dateFilter += ` AND o.orderDate <= '${toDate}'`;
    const results = await sequelize.query(`
      SELECT c.customerNumber, c.customerName, c.country, c.city,
             COUNT(DISTINCT o.orderNumber) as totalOrders,
             SUM(od.quantityOrdered * od.priceEach) as totalRevenue
      FROM customers c
      JOIN orders o ON c.customerNumber = o.customerNumber
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      WHERE o.status != 'Cancelled' ${dateFilter}
      GROUP BY c.customerNumber
      ORDER BY totalRevenue DESC
      LIMIT ${+limit}
    `, { type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/revenue-by-product - Doanh thu theo mặt hàng
router.get('/stats/revenue-by-product', async (req, res) => {
  try {
    const { fromDate, toDate, limit = 10 } = req.query;
    let dateFilter = '';
    if (fromDate) dateFilter += ` AND o.orderDate >= '${fromDate}'`;
    if (toDate)   dateFilter += ` AND o.orderDate <= '${toDate}'`;
    const results = await sequelize.query(`
      SELECT p.productCode, p.productName, p.productLine,
             SUM(od.quantityOrdered) as totalQuantity,
             SUM(od.quantityOrdered * od.priceEach) as totalRevenue
      FROM products p
      JOIN orderdetails od ON p.productCode = od.productCode
      JOIN orders o ON od.orderNumber = o.orderNumber
      WHERE o.status != 'Cancelled' ${dateFilter}
      GROUP BY p.productCode
      ORDER BY totalRevenue DESC
      LIMIT ${+limit}
    `, { type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/revenue-by-productline - Doanh thu theo dòng sản phẩm
router.get('/stats/revenue-by-productline', async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;
    let dateFilter = '';
    if (fromDate) dateFilter += ` AND o.orderDate >= '${fromDate}'`;
    if (toDate)   dateFilter += ` AND o.orderDate <= '${toDate}'`;
    const results = await sequelize.query(`
      SELECT p.productLine,
             COUNT(DISTINCT p.productCode) as productCount,
             SUM(od.quantityOrdered) as totalQuantity,
             SUM(od.quantityOrdered * od.priceEach) as totalRevenue
      FROM products p
      JOIN orderdetails od ON p.productCode = od.productCode
      JOIN orders o ON od.orderNumber = o.orderNumber
      WHERE o.status != 'Cancelled' ${dateFilter}
      GROUP BY p.productLine
      ORDER BY totalRevenue DESC
    `, { type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/revenue-by-time - Doanh thu theo thời gian
router.get('/stats/revenue-by-time', async (req, res) => {
  try {
    const { groupBy = 'month' } = req.query;
    let dateExpr;
    if (groupBy === 'year')    dateExpr = "strftime('%Y', o.orderDate)";
    else if (groupBy === 'quarter') dateExpr = "strftime('%Y', o.orderDate) || '-Q' || ((CAST(strftime('%m', o.orderDate) AS INTEGER) - 1) / 3 + 1)";
    else dateExpr = "strftime('%Y-%m', o.orderDate)";
    const results = await sequelize.query(`
      SELECT ${dateExpr} as period,
             COUNT(DISTINCT o.orderNumber) as totalOrders,
             SUM(od.quantityOrdered) as totalQuantity,
             SUM(od.quantityOrdered * od.priceEach) as totalRevenue
      FROM orders o
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      WHERE o.status != 'Cancelled'
      GROUP BY period
      ORDER BY period ASC
    `, { type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/revenue-by-country - Doanh thu theo quốc gia
router.get('/stats/revenue-by-country', async (req, res) => {
  try {
    const results = await sequelize.query(`
      SELECT c.country,
             COUNT(DISTINCT c.customerNumber) as customerCount,
             COUNT(DISTINCT o.orderNumber) as totalOrders,
             SUM(od.quantityOrdered * od.priceEach) as totalRevenue
      FROM customers c
      JOIN orders o ON c.customerNumber = o.customerNumber
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      WHERE o.status != 'Cancelled'
      GROUP BY c.country
      ORDER BY totalRevenue DESC
    `, { type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/pivot/customer-productline - Pivot: Khách hàng x Dòng sản phẩm
router.get('/stats/pivot/customer-productline', async (req, res) => {
  try {
    const { fromDate, toDate, limit = 15 } = req.query;
    let dateFilter = '';
    if (fromDate) dateFilter += ` AND o.orderDate >= '${fromDate}'`;
    if (toDate)   dateFilter += ` AND o.orderDate <= '${toDate}'`;
    const results = await sequelize.query(`
      SELECT c.customerName, p.productLine,
             SUM(od.quantityOrdered * od.priceEach) as revenue
      FROM customers c
      JOIN orders o ON c.customerNumber = o.customerNumber
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      JOIN products p ON od.productCode = p.productCode
      WHERE o.status != 'Cancelled' ${dateFilter}
      GROUP BY c.customerName, p.productLine
      ORDER BY c.customerName
    `, { type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/pivot/time-productline - Pivot: Thời gian x Dòng sản phẩm
router.get('/stats/pivot/time-productline', async (req, res) => {
  try {
    const { groupBy = 'quarter' } = req.query;
    let dateExpr;
    if (groupBy === 'year') dateExpr = "strftime('%Y', o.orderDate)";
    else if (groupBy === 'quarter') dateExpr = "strftime('%Y', o.orderDate) || '-Q' || ((CAST(strftime('%m', o.orderDate) AS INTEGER) - 1) / 3 + 1)";
    else dateExpr = "strftime('%Y-%m', o.orderDate)";
    const results = await sequelize.query(`
      SELECT ${dateExpr} as period, p.productLine,
             SUM(od.quantityOrdered * od.priceEach) as revenue
      FROM orders o
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      JOIN products p ON od.productCode = p.productCode
      WHERE o.status != 'Cancelled'
      GROUP BY period, p.productLine
      ORDER BY period
    `, { type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/stats/summary - Tổng quan
router.get('/stats/summary', async (req, res) => {
  try {
    const [totalCustomers] = await sequelize.query('SELECT COUNT(DISTINCT customerNumber) as count FROM customers', { type: sequelize.QueryTypes.SELECT });
    const [totalProducts] = await sequelize.query('SELECT COUNT(*) as count FROM products', { type: sequelize.QueryTypes.SELECT });
    const [totalOrders] = await sequelize.query("SELECT COUNT(*) as count FROM orders WHERE status != 'Cancelled'", { type: sequelize.QueryTypes.SELECT });
    const [totalRevenue] = await sequelize.query(`
      SELECT SUM(od.quantityOrdered * od.priceEach) as total
      FROM orderdetails od JOIN orders o ON od.orderNumber = o.orderNumber
      WHERE o.status != 'Cancelled'
    `, { type: sequelize.QueryTypes.SELECT });
    res.json({
      totalCustomers: totalCustomers.count,
      totalProducts: totalProducts.count,
      totalOrders: totalOrders.count,
      totalRevenue: totalRevenue.total,
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
