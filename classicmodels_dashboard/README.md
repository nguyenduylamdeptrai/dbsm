# ClassicModels Analytics Dashboard

## Kiến trúc hệ thống

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐ │
│  │ Dashboard │ │ Search   │ │ Charts   │ │ Pivot Table│ │
│  │ Overview  │ │ Filters  │ │ Recharts │ │ Analytics  │ │
│  └──────────┘ └──────────┘ └──────────┘ └────────────┘ │
│                      │ HTTP (fetch)                      │
├──────────────────────┼──────────────────────────────────┤
│               RESTful API (Express.js)                   │
│  ┌──────────────────────────────────────────────────┐   │
│  │ GET /api/customers      GET /api/products        │   │
│  │ GET /api/orders         GET /api/productlines    │   │
│  │ GET /api/stats/revenue-by-customer               │   │
│  │ GET /api/stats/revenue-by-product                │   │
│  │ GET /api/stats/revenue-by-productline            │   │
│  │ GET /api/stats/revenue-by-time                   │   │
│  │ GET /api/stats/revenue-by-country                │   │
│  │ GET /api/stats/pivot/customer-productline        │   │
│  │ GET /api/stats/pivot/time-productline            │   │
│  │ GET /api/stats/summary                           │   │
│  └──────────────────────────────────────────────────┘   │
│                      │ Sequelize ORM                     │
├──────────────────────┼──────────────────────────────────┤
│           Database (SQLite / MySQL)                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────────┐    │
│  │customers │ │ orders   │ │ orderdetails         │    │
│  │products  │ │ payments │ │ productlines         │    │
│  └──────────┘ └──────────┘ └──────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

## Cài đặt & Chạy Backend

```bash
cd backend
npm install
node seed.js      # Tạo CSDL và dữ liệu mẫu
node server.js    # Chạy server tại http://localhost:3001
```

## API Endpoints

### CRUD Resources
| Method | Endpoint | Mô tả |
|--------|----------|--------|
| GET | `/api/customers?search=&country=&page=&limit=` | Tìm kiếm khách hàng |
| GET | `/api/customers/:id` | Chi tiết khách hàng |
| GET | `/api/products?search=&productLine=&page=&limit=` | Tìm kiếm sản phẩm |
| GET | `/api/orders?customerNumber=&status=&fromDate=&toDate=` | Tìm kiếm đơn hàng |
| GET | `/api/orders/:id` | Chi tiết đơn hàng |

### Statistics & Analytics
| Method | Endpoint | Mô tả |
|--------|----------|--------|
| GET | `/api/stats/summary` | Tổng quan |
| GET | `/api/stats/revenue-by-customer?fromDate=&toDate=&limit=` | Doanh thu theo KH |
| GET | `/api/stats/revenue-by-product?fromDate=&toDate=&limit=` | Doanh thu theo SP |
| GET | `/api/stats/revenue-by-productline` | Doanh thu theo dòng SP |
| GET | `/api/stats/revenue-by-time?groupBy=month|quarter|year` | Doanh thu theo thời gian |
| GET | `/api/stats/revenue-by-country` | Doanh thu theo quốc gia |

### Pivot Tables
| Method | Endpoint | Mô tả |
|--------|----------|--------|
| GET | `/api/stats/pivot/customer-productline` | Pivot: KH × Dòng SP |
| GET | `/api/stats/pivot/time-productline?groupBy=` | Pivot: Thời gian × Dòng SP |

## ORM Models (Sequelize)

```
Customer (1) ──── (N) Order (1) ──── (N) OrderDetail (N) ──── (1) Product
    │                                                                │
    └──── (N) Payment                              ProductLine (1) ──┘
```

## Công nghệ sử dụng
- **Backend**: Node.js, Express.js, Sequelize ORM, SQLite
- **Frontend**: React, Recharts (biểu đồ), CSS-in-JS
- **API Style**: RESTful với query params cho filtering/pagination
- **Database**: ClassicModels (ported từ MySQL sample database)
