import { useState, useMemo, useEffect } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// ===== EMBEDDED CLASSICMODELS DATA (simulating RESTful API responses) =====
const PRODUCT_LINES = ["Classic Cars","Motorcycles","Planes","Ships","Trains","Trucks and Buses","Vintage Cars"];

const PRODUCTS = [
  {productCode:"S10_1678",productName:"1969 Harley Davidson Ultimate Chopper",productLine:"Motorcycles",buyPrice:48.81,MSRP:95.70,quantityInStock:7933},
  {productCode:"S10_1949",productName:"1952 Alpine Renault 1300",productLine:"Classic Cars",buyPrice:98.58,MSRP:214.30,quantityInStock:7305},
  {productCode:"S10_2016",productName:"1996 Moto Guzzi 1100i",productLine:"Motorcycles",buyPrice:68.99,MSRP:118.94,quantityInStock:6625},
  {productCode:"S10_4698",productName:"2003 Harley-Davidson Eagle Drag Bike",productLine:"Motorcycles",buyPrice:91.02,MSRP:193.66,quantityInStock:5582},
  {productCode:"S10_4757",productName:"1972 Alfa Romeo GTA",productLine:"Classic Cars",buyPrice:85.68,MSRP:136.00,quantityInStock:3252},
  {productCode:"S12_1099",productName:"1968 Ford Mustang",productLine:"Classic Cars",buyPrice:95.34,MSRP:194.57,quantityInStock:68},
  {productCode:"S12_1108",productName:"2001 Ferrari Enzo",productLine:"Classic Cars",buyPrice:95.59,MSRP:207.80,quantityInStock:3619},
  {productCode:"S12_3148",productName:"1969 Corvair Monza",productLine:"Classic Cars",buyPrice:89.14,MSRP:151.08,quantityInStock:6906},
  {productCode:"S12_3891",productName:"1969 Ford Falcon",productLine:"Classic Cars",buyPrice:83.05,MSRP:173.02,quantityInStock:1049},
  {productCode:"S12_4473",productName:"1957 Chevy Pickup",productLine:"Trucks and Buses",buyPrice:55.70,MSRP:118.50,quantityInStock:6125},
  {productCode:"S18_1097",productName:"1940 Ford Pickup Truck",productLine:"Trucks and Buses",buyPrice:58.33,MSRP:116.67,quantityInStock:2613},
  {productCode:"S18_1129",productName:"1993 Mazda RX-7",productLine:"Classic Cars",buyPrice:83.51,MSRP:141.54,quantityInStock:3975},
  {productCode:"S18_1342",productName:"1937 Lincoln Berline",productLine:"Vintage Cars",buyPrice:60.62,MSRP:102.74,quantityInStock:8693},
  {productCode:"S18_1367",productName:"1936 Mercedes-Benz 500K",productLine:"Vintage Cars",buyPrice:24.26,MSRP:53.91,quantityInStock:2305},
  {productCode:"S18_1589",productName:"1965 Aston Martin DB5",productLine:"Classic Cars",buyPrice:65.96,MSRP:124.44,quantityInStock:9042},
  {productCode:"S18_1662",productName:"1980s Black Hawk Helicopter",productLine:"Planes",buyPrice:36.68,MSRP:77.27,quantityInStock:5330},
  {productCode:"S18_1749",productName:"1917 Grand Touring Sedan",productLine:"Vintage Cars",buyPrice:86.70,MSRP:170.00,quantityInStock:2724},
  {productCode:"S18_2238",productName:"1998 Chrysler Plymouth Prowler",productLine:"Classic Cars",buyPrice:101.51,MSRP:163.73,quantityInStock:4724},
  {productCode:"S18_2248",productName:"1911 Ford Town Car",productLine:"Vintage Cars",buyPrice:33.30,MSRP:60.54,quantityInStock:540},
  {productCode:"S18_2325",productName:"1932 Model A Ford J-Coupe",productLine:"Vintage Cars",buyPrice:58.48,MSRP:127.13,quantityInStock:9354},
  {productCode:"S18_3029",productName:"1999 Yamaha Speed Boat",productLine:"Ships",buyPrice:51.61,MSRP:86.02,quantityInStock:4259},
  {productCode:"S18_3140",productName:"1903 Ford Model A",productLine:"Vintage Cars",buyPrice:68.30,MSRP:136.59,quantityInStock:3913},
  {productCode:"S18_3232",productName:"1992 Ferrari 360 Spider red",productLine:"Classic Cars",buyPrice:77.90,MSRP:169.34,quantityInStock:8347},
  {productCode:"S18_3259",productName:"Collectable Wooden Train",productLine:"Trains",buyPrice:67.56,MSRP:100.84,quantityInStock:6450},
  {productCode:"S18_3278",productName:"1969 Dodge Super Bee",productLine:"Classic Cars",buyPrice:49.05,MSRP:80.41,quantityInStock:1917},
  {productCode:"S18_3482",productName:"1976 Ford Gran Torino",productLine:"Classic Cars",buyPrice:73.49,MSRP:146.99,quantityInStock:9127},
  {productCode:"S18_3685",productName:"1948 Porsche Type 356 Roadster",productLine:"Classic Cars",buyPrice:62.16,MSRP:141.28,quantityInStock:8990},
  {productCode:"S24_1046",productName:"1970 Chevy Chevelle SS 454",productLine:"Classic Cars",buyPrice:49.24,MSRP:73.49,quantityInStock:1005},
  {productCode:"S24_1444",productName:"1970 Triumph Spitfire",productLine:"Classic Cars",buyPrice:44.00,MSRP:91.92,quantityInStock:5545},
  {productCode:"S24_2000",productName:"1960 BSA Gold Star DBD34",productLine:"Motorcycles",buyPrice:37.32,MSRP:76.17,quantityInStock:15},
  {productCode:"S24_2011",productName:"18th century schooner",productLine:"Ships",buyPrice:82.34,MSRP:122.89,quantityInStock:1898},
  {productCode:"S24_2300",productName:"1962 Volkswagen Microbus",productLine:"Trucks and Buses",buyPrice:61.34,MSRP:127.79,quantityInStock:2327},
  {productCode:"S24_2360",productName:"1982 Ducati 900 Monster",productLine:"Motorcycles",buyPrice:47.10,MSRP:69.26,quantityInStock:6840},
  {productCode:"S24_3949",productName:"Corsair F4U Bird Cage",productLine:"Planes",buyPrice:29.34,MSRP:68.24,quantityInStock:6812},
  {productCode:"S32_1268",productName:"1980 GM Manhattan Express",productLine:"Trucks and Buses",buyPrice:53.93,MSRP:96.31,quantityInStock:7639},
  {productCode:"S32_3207",productName:"1950 Chicago Surface Lines Streetcar",productLine:"Trains",buyPrice:26.72,MSRP:62.14,quantityInStock:8601},
  {productCode:"S32_3522",productName:"1996 Peterbilt 379 Stake Bed",productLine:"Trucks and Buses",buyPrice:33.61,MSRP:64.64,quantityInStock:814},
];

const CUSTOMERS = [
  {customerNumber:103,customerName:"Atelier graphique",contactFirstName:"Carine",contactLastName:"Schmitt",city:"Nantes",country:"France",creditLimit:21000},
  {customerNumber:112,customerName:"Signal Gift Stores",contactFirstName:"Jean",contactLastName:"King",city:"Las Vegas",country:"USA",creditLimit:71800},
  {customerNumber:114,customerName:"Australian Collectors, Co.",contactFirstName:"Peter",contactLastName:"Ferguson",city:"Melbourne",country:"Australia",creditLimit:117300},
  {customerNumber:119,customerName:"La Rochelle Gifts",contactFirstName:"Janine",contactLastName:"Labrune",city:"Nantes",country:"France",creditLimit:118200},
  {customerNumber:121,customerName:"Baane Mini Imports",contactFirstName:"Jonas",contactLastName:"Bergulfsen",city:"Stavern",country:"Norway",creditLimit:81700},
  {customerNumber:124,customerName:"Mini Gifts Distributors",contactFirstName:"Susan",contactLastName:"Nelson",city:"San Rafael",country:"USA",creditLimit:210500},
  {customerNumber:128,customerName:"Blauer See Auto, Co.",contactFirstName:"Maria",contactLastName:"Anders",city:"Frankfurt",country:"Germany",creditLimit:59700},
  {customerNumber:131,customerName:"Land of Toys Inc.",contactFirstName:"Lee",contactLastName:"Young",city:"NYC",country:"USA",creditLimit:114900},
  {customerNumber:141,customerName:"Euro+ Shopping Channel",contactFirstName:"Diego",contactLastName:"Freyre",city:"Madrid",country:"Spain",creditLimit:227600},
  {customerNumber:144,customerName:"Volvo Model Replicas",contactFirstName:"Christina",contactLastName:"Berglund",city:"Luleå",country:"Sweden",creditLimit:53100},
  {customerNumber:145,customerName:"Danish Wholesale Imports",contactFirstName:"Jytte",contactLastName:"Petersen",city:"Kobenhavn",country:"Denmark",creditLimit:83400},
  {customerNumber:146,customerName:"Saveley & Henriot, Co.",contactFirstName:"Mary",contactLastName:"Saveley",city:"Lyon",country:"France",creditLimit:123900},
  {customerNumber:148,customerName:"Dragon Souveniers, Ltd.",contactFirstName:"Eric",contactLastName:"Natividad",city:"Singapore",country:"Singapore",creditLimit:103800},
  {customerNumber:151,customerName:"Muscle Machine Inc",contactFirstName:"Jeff",contactLastName:"Young",city:"NYC",country:"USA",creditLimit:138500},
  {customerNumber:161,customerName:"Technics Stores Inc.",contactFirstName:"Juri",contactLastName:"Hashimoto",city:"Burlingame",country:"USA",creditLimit:84600},
  {customerNumber:166,customerName:"Handji Gifts& Co",contactFirstName:"Wendy",contactLastName:"Victorino",city:"Singapore",country:"Singapore",creditLimit:97900},
  {customerNumber:167,customerName:"King Kong Collectables",contactFirstName:"Mike",contactLastName:"Gao",city:"Hong Kong",country:"Hong Kong",creditLimit:58600},
  {customerNumber:171,customerName:"Daedalus Designs Imports",contactFirstName:"Martine",contactLastName:"Rancé",city:"Lille",country:"France",creditLimit:82900},
  {customerNumber:172,customerName:"La Corne D'abondance",contactFirstName:"Marie",contactLastName:"Bertrand",city:"Paris",country:"France",creditLimit:84300},
  {customerNumber:175,customerName:"Gift Depot Inc.",contactFirstName:"Julie",contactLastName:"King",city:"Bridgewater",country:"USA",creditLimit:84300},
  {customerNumber:177,customerName:"Osaka Souveniers Co.",contactFirstName:"Mory",contactLastName:"Yoshido",city:"Kita-ku",country:"Japan",creditLimit:81200},
  {customerNumber:181,customerName:"Vitachrome Inc.",contactFirstName:"Michael",contactLastName:"Frick",city:"NYC",country:"USA",creditLimit:76400},
  {customerNumber:186,customerName:"Toys of Finland, Co.",contactFirstName:"Matti",contactLastName:"Karttunen",city:"Helsinki",country:"Finland",creditLimit:96500},
  {customerNumber:187,customerName:"AV Stores, Co.",contactFirstName:"Rachel",contactLastName:"Ashworth",city:"Manchester",country:"UK",creditLimit:136800},
  {customerNumber:198,customerName:"Auto-Moto Classics Inc.",contactFirstName:"Leslie",contactLastName:"Taylor",city:"Brickhaven",country:"USA",creditLimit:23000},
];

// Generate realistic orders and order details
function generateSeedData() {
  const rng = (seed) => { let s=seed; return ()=>{s=(s*16807)%2147483647; return(s-1)/2147483646;}; };
  const rand = rng(42);
  const orders = [];
  const orderDetails = [];
  let orderNum = 10100;
  const statuses = ["Shipped","Shipped","Shipped","Shipped","Shipped","Shipped","Cancelled"];
  const months2003 = ["2003-01","2003-02","2003-03","2003-04","2003-05","2003-06","2003-07","2003-08","2003-09","2003-10","2003-11","2003-12"];
  const months2004 = ["2004-01","2004-02","2004-03","2004-04","2004-05","2004-06","2004-07","2004-08","2004-09","2004-10","2004-11","2004-12"];
  const months2005 = ["2005-01","2005-02","2005-03","2005-04","2005-05"];
  const allMonths = [...months2003,...months2004,...months2005];

  for (const m of allMonths) {
    const numOrders = 3 + Math.floor(rand() * 6);
    for (let i = 0; i < numOrders; i++) {
      const cust = CUSTOMERS[Math.floor(rand() * CUSTOMERS.length)];
      const day = String(1 + Math.floor(rand() * 27)).padStart(2, "0");
      const orderDate = `${m}-${day}`;
      const status = statuses[Math.floor(rand() * statuses.length)];
      orders.push({ orderNumber: orderNum, orderDate, status, customerNumber: cust.customerNumber, customerName: cust.customerName });
      const numItems = 2 + Math.floor(rand() * 4);
      const used = new Set();
      for (let j = 0; j < numItems; j++) {
        let p;
        do { p = PRODUCTS[Math.floor(rand() * PRODUCTS.length)]; } while (used.has(p.productCode));
        used.add(p.productCode);
        const qty = 10 + Math.floor(rand() * 45);
        const price = +(p.MSRP * (0.55 + rand() * 0.4)).toFixed(2);
        orderDetails.push({ orderNumber: orderNum, productCode: p.productCode, productName: p.productName, productLine: p.productLine, quantityOrdered: qty, priceEach: price });
      }
      orderNum++;
    }
  }
  return { orders, orderDetails };
}

const { orders: ORDERS, orderDetails: ORDER_DETAILS } = generateSeedData();

// ===== UTILITY =====
const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
const fmtN = (n) => new Intl.NumberFormat("en-US").format(Math.round(n));

const COLORS = ["#0f766e","#b45309","#7c3aed","#dc2626","#0369a1","#c026d3","#15803d","#ea580c","#4338ca","#be185d","#0e7490","#a16207","#6d28d9","#9f1239"];

// ===== MAIN APP =====
export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchCustomer, setSearchCustomer] = useState("");
  const [searchProduct, setSearchProduct] = useState("");
  const [filterCountry, setFilterCountry] = useState("");
  const [filterProductLine, setFilterProductLine] = useState("");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");
  const [pivotMode, setPivotMode] = useState("customer-product");
  const [timeGroup, setTimeGroup] = useState("quarter");
  const [chartType, setChartType] = useState("bar");

  // Filtered active orders (exclude cancelled)
  const activeOrders = useMemo(() => ORDERS.filter(o => o.status !== "Cancelled"), []);
  const activeDetails = useMemo(() => {
    const activeNums = new Set(activeOrders.map(o => o.orderNumber));
    return ORDER_DETAILS.filter(d => activeNums.has(d.orderNumber));
  }, [activeOrders]);

  // Date-filtered details
  const filteredDetails = useMemo(() => {
    let ords = activeOrders;
    if (filterDateFrom) ords = ords.filter(o => o.orderDate >= filterDateFrom);
    if (filterDateTo) ords = ords.filter(o => o.orderDate <= filterDateTo);
    const nums = new Set(ords.map(o => o.orderNumber));
    return ORDER_DETAILS.filter(d => nums.has(d.orderNumber));
  }, [activeOrders, filterDateFrom, filterDateTo]);

  // ===== STATS COMPUTATIONS =====
  const summary = useMemo(() => ({
    totalCustomers: CUSTOMERS.length,
    totalProducts: PRODUCTS.length,
    totalOrders: activeOrders.length,
    totalRevenue: activeDetails.reduce((s, d) => s + d.quantityOrdered * d.priceEach, 0),
  }), [activeOrders, activeDetails]);

  // Revenue by customer (top 10)
  const revenueByCustomer = useMemo(() => {
    const map = {};
    for (const d of filteredDetails) {
      const o = ORDERS.find(o => o.orderNumber === d.orderNumber);
      if (!o) continue;
      const c = CUSTOMERS.find(c => c.customerNumber === o.customerNumber);
      const name = c ? c.customerName : o.customerName;
      map[name] = (map[name] || 0) + d.quantityOrdered * d.priceEach;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([name, revenue]) => ({ name: name.length > 22 ? name.slice(0, 20) + "…" : name, revenue: +revenue.toFixed(0), fullName: name }));
  }, [filteredDetails]);

  // Revenue by product line
  const revenueByProductLine = useMemo(() => {
    const map = {};
    for (const d of filteredDetails) { map[d.productLine] = (map[d.productLine] || 0) + d.quantityOrdered * d.priceEach; }
    return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([name, revenue]) => ({ name, revenue: +revenue.toFixed(0) }));
  }, [filteredDetails]);

  // Revenue by time
  const revenueByTime = useMemo(() => {
    const map = {};
    for (const d of filteredDetails) {
      const o = ORDERS.find(o => o.orderNumber === d.orderNumber);
      if (!o) continue;
      let period;
      if (timeGroup === "year") period = o.orderDate.slice(0, 4);
      else if (timeGroup === "quarter") {
        const y = o.orderDate.slice(0, 4);
        const m = parseInt(o.orderDate.slice(5, 7));
        period = `${y}-Q${Math.ceil(m / 3)}`;
      } else period = o.orderDate.slice(0, 7);
      map[period] = (map[period] || 0) + d.quantityOrdered * d.priceEach;
    }
    return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0])).map(([period, revenue]) => ({ period, revenue: +revenue.toFixed(0) }));
  }, [filteredDetails, timeGroup]);

  // Revenue by country
  const revenueByCountry = useMemo(() => {
    const map = {};
    for (const d of filteredDetails) {
      const o = ORDERS.find(o => o.orderNumber === d.orderNumber);
      if (!o) continue;
      const c = CUSTOMERS.find(c => c.customerNumber === o.customerNumber);
      const country = c ? c.country : "Unknown";
      map[country] = (map[country] || 0) + d.quantityOrdered * d.priceEach;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([name, revenue]) => ({ name, revenue: +revenue.toFixed(0) }));
  }, [filteredDetails]);

  // ===== PIVOT DATA =====
  const pivotData = useMemo(() => {
    if (pivotMode === "customer-product") {
      const map = {};
      for (const d of filteredDetails) {
        const o = ORDERS.find(o => o.orderNumber === d.orderNumber);
        if (!o) continue;
        const c = CUSTOMERS.find(c => c.customerNumber === o.customerNumber);
        const name = c ? c.customerName : o.customerName;
        if (!map[name]) map[name] = {};
        map[name][d.productLine] = (map[name][d.productLine] || 0) + d.quantityOrdered * d.priceEach;
      }
      const rows = Object.entries(map).map(([name, lines]) => {
        const row = { name };
        let total = 0;
        for (const pl of PRODUCT_LINES) { row[pl] = +(lines[pl] || 0).toFixed(0); total += (lines[pl] || 0); }
        row.Total = +total.toFixed(0);
        return row;
      }).sort((a, b) => b.Total - a.Total).slice(0, 15);
      return { rows, cols: [...PRODUCT_LINES, "Total"] };
    } else {
      const map = {};
      for (const d of filteredDetails) {
        const o = ORDERS.find(o => o.orderNumber === d.orderNumber);
        if (!o) continue;
        let period;
        if (timeGroup === "year") period = o.orderDate.slice(0, 4);
        else if (timeGroup === "quarter") { const y = o.orderDate.slice(0, 4); const m = parseInt(o.orderDate.slice(5, 7)); period = `${y}-Q${Math.ceil(m / 3)}`; }
        else period = o.orderDate.slice(0, 7);
        if (!map[period]) map[period] = {};
        map[period][d.productLine] = (map[period][d.productLine] || 0) + d.quantityOrdered * d.priceEach;
      }
      const rows = Object.entries(map).sort((a, b) => a[0].localeCompare(b[0])).map(([period, lines]) => {
        const row = { name: period };
        let total = 0;
        for (const pl of PRODUCT_LINES) { row[pl] = +(lines[pl] || 0).toFixed(0); total += (lines[pl] || 0); }
        row.Total = +total.toFixed(0);
        return row;
      });
      return { rows, cols: [...PRODUCT_LINES, "Total"] };
    }
  }, [filteredDetails, pivotMode, timeGroup]);

  // ===== SEARCH RESULTS =====
  const filteredCustomers = useMemo(() => {
    let list = CUSTOMERS;
    if (searchCustomer) {
      const q = searchCustomer.toLowerCase();
      list = list.filter(c => c.customerName.toLowerCase().includes(q) || c.contactFirstName.toLowerCase().includes(q) || c.contactLastName.toLowerCase().includes(q) || c.city.toLowerCase().includes(q));
    }
    if (filterCountry) list = list.filter(c => c.country === filterCountry);
    return list;
  }, [searchCustomer, filterCountry]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (searchProduct) {
      const q = searchProduct.toLowerCase();
      list = list.filter(p => p.productName.toLowerCase().includes(q) || p.productCode.toLowerCase().includes(q));
    }
    if (filterProductLine) list = list.filter(p => p.productLine === filterProductLine);
    return list;
  }, [searchProduct, filterProductLine]);

  const countries = useMemo(() => [...new Set(CUSTOMERS.map(c => c.country))].sort(), []);

  const tabs = [
    { id: "dashboard", label: "Tổng quan", icon: "◉" },
    { id: "customers", label: "Khách hàng", icon: "◈" },
    { id: "products", label: "Mặt hàng", icon: "◇" },
    { id: "time-stats", label: "Thống kê thời gian", icon: "◎" },
    { id: "pivot", label: "Pivot Table", icon: "▦" },
  ];

  return (
    <div style={{ fontFamily: "'Libre Franklin', 'DM Sans', sans-serif", background: "#f5f3f0", minHeight: "100vh", color: "#1a1a1a" }}>
      <link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@300;400;500;600;700;800&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet" />
      
      {/* HEADER */}
      <header style={{ background: "linear-gradient(135deg, #0c4a3e 0%, #134e4a 40%, #1a3a4a 100%)", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, backdropFilter: "blur(10px)" }}>⬡</div>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: "-0.5px" }}>ClassicModels</h1>
            <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 400, letterSpacing: "1.5px", textTransform: "uppercase" }}>Analytics Dashboard</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "0.5px" }}>RESTful API + Sequelize ORM</span>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" }}></div>
        </div>
      </header>

      {/* NAV TABS */}
      <nav style={{ background: "#fff", borderBottom: "1px solid #e5e2dd", padding: "0 32px", display: "flex", gap: 0, overflowX: "auto" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: "14px 20px", border: "none", background: "none", cursor: "pointer", fontSize: 13, fontWeight: activeTab === t.id ? 600 : 400,
            color: activeTab === t.id ? "#0f766e" : "#6b7280", borderBottom: activeTab === t.id ? "2.5px solid #0f766e" : "2.5px solid transparent",
            transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontFamily: "inherit",
          }}>
            <span style={{ fontSize: 14, opacity: 0.7 }}>{t.icon}</span>{t.label}
          </button>
        ))}
      </nav>

      {/* CONTENT */}
      <main style={{ padding: "24px 32px", maxWidth: 1400, margin: "0 auto" }}>
        
        {/* ===== DASHBOARD ===== */}
        {activeTab === "dashboard" && (
          <div>
            {/* Summary Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 28 }}>
              {[
                { label: "Khách hàng", value: summary.totalCustomers, color: "#0f766e", icon: "◈" },
                { label: "Sản phẩm", value: summary.totalProducts, color: "#b45309", icon: "◇" },
                { label: "Đơn hàng", value: summary.totalOrders, color: "#7c3aed", icon: "◎" },
                { label: "Tổng doanh thu", value: fmt(summary.totalRevenue), color: "#dc2626", icon: "◉" },
              ].map((c, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 12, padding: "20px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f0eeeb", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -10, right: -10, fontSize: 60, opacity: 0.04, color: c.color }}>{c.icon}</div>
                  <p style={{ margin: 0, fontSize: 12, color: "#888", fontWeight: 500, textTransform: "uppercase", letterSpacing: "1px" }}>{c.label}</p>
                  <p style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 700, color: c.color, letterSpacing: "-1px" }}>{typeof c.value === "number" ? fmtN(c.value) : c.value}</p>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
              <ChartCard title="Doanh thu theo Dòng sản phẩm">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={revenueByProductLine} dataKey="revenue" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={50} paddingAngle={2} label={({ name, percent }) => `${name.slice(0, 12)} ${(percent * 100).toFixed(0)}%`} labelLine={{ strokeWidth: 1 }} style={{ fontSize: 10 }}>
                      {revenueByProductLine.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => fmt(v)} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Top 10 Khách hàng theo Doanh thu">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueByCustomer} layout="vertical" margin={{ left: 10, right: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                    <YAxis type="category" dataKey="name" width={130} style={{ fontSize: 9 }} tick={{ fill: "#555" }} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Bar dataKey="revenue" fill="#0f766e" radius={[0, 4, 4, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* Revenue by country */}
            <ChartCard title="Doanh thu theo Quốc gia">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={revenueByCountry.slice(0, 12)} margin={{ bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" angle={-35} textAnchor="end" interval={0} style={{ fontSize: 10 }} />
                  <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                  <Tooltip formatter={v => fmt(v)} />
                  <Bar dataKey="revenue" radius={[4, 4, 0, 0]} barSize={32}>
                    {revenueByCountry.slice(0, 12).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}

        {/* ===== CUSTOMERS ===== */}
        {activeTab === "customers" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              <input value={searchCustomer} onChange={e => setSearchCustomer(e.target.value)} placeholder="🔍 Tìm kiếm khách hàng..." style={inputStyle} />
              <select value={filterCountry} onChange={e => setFilterCountry(e.target.value)} style={selectStyle}>
                <option value="">Tất cả quốc gia</option>
                {countries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <span style={{ fontSize: 12, color: "#888", alignSelf: "center" }}>Tìm thấy: {filteredCustomers.length} khách hàng</span>
            </div>
            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #f0eeeb", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={{ background: "#fafaf8" }}>
                      {["Mã KH","Tên khách hàng","Liên hệ","Thành phố","Quốc gia","Hạn mức tín dụng"].map(h => <th key={h} style={thStyle}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map(c => (
                      <tr key={c.customerNumber} style={trStyle}>
                        <td style={tdStyle}><span style={{ background: "#f0fdf4", color: "#166534", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>{c.customerNumber}</span></td>
                        <td style={{ ...tdStyle, fontWeight: 500 }}>{c.customerName}</td>
                        <td style={tdStyle}>{c.contactFirstName} {c.contactLastName}</td>
                        <td style={tdStyle}>{c.city}</td>
                        <td style={tdStyle}><span style={{ background: "#f0f9ff", color: "#0369a1", padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>{c.country}</span></td>
                        <td style={{ ...tdStyle, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmt(c.creditLimit)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Customer Revenue Chart */}
            <div style={{ marginTop: 24 }}>
              <ChartCard title="Doanh thu Top 10 Khách hàng">
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={revenueByCustomer}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" angle={-25} textAnchor="end" interval={0} style={{ fontSize: 9 }} height={80} />
                    <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Bar dataKey="revenue" fill="#0f766e" radius={[6, 6, 0, 0]} barSize={36} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

        {/* ===== PRODUCTS ===== */}
        {activeTab === "products" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              <input value={searchProduct} onChange={e => setSearchProduct(e.target.value)} placeholder="🔍 Tìm kiếm sản phẩm..." style={inputStyle} />
              <select value={filterProductLine} onChange={e => setFilterProductLine(e.target.value)} style={selectStyle}>
                <option value="">Tất cả dòng SP</option>
                {PRODUCT_LINES.map(pl => <option key={pl} value={pl}>{pl}</option>)}
              </select>
              <span style={{ fontSize: 12, color: "#888", alignSelf: "center" }}>Tìm thấy: {filteredProducts.length} sản phẩm</span>
            </div>
            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #f0eeeb", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={{ background: "#fafaf8" }}>
                      {["Mã SP","Tên sản phẩm","Dòng SP","Giá nhập","Giá bán","Tồn kho"].map(h => <th key={h} style={thStyle}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(p => (
                      <tr key={p.productCode} style={trStyle}>
                        <td style={tdStyle}><span style={{ background: "#fef3c7", color: "#92400e", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>{p.productCode}</span></td>
                        <td style={{ ...tdStyle, fontWeight: 500 }}>{p.productName}</td>
                        <td style={tdStyle}><span style={{ background: "#faf5ff", color: "#7c3aed", padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>{p.productLine}</span></td>
                        <td style={{ ...tdStyle, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmt(p.buyPrice)}</td>
                        <td style={{ ...tdStyle, textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{fmt(p.MSRP)}</td>
                        <td style={{ ...tdStyle, textAlign: "right" }}>
                          <span style={{ background: p.quantityInStock < 100 ? "#fef2f2" : "#f0fdf4", color: p.quantityInStock < 100 ? "#dc2626" : "#166534", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 500 }}>{fmtN(p.quantityInStock)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Product Line Pie Chart */}
            <div style={{ marginTop: 24 }}>
              <ChartCard title="Doanh thu theo Dòng sản phẩm">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueByProductLine}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" angle={-20} textAnchor="end" interval={0} style={{ fontSize: 10 }} height={60} />
                    <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Bar dataKey="revenue" radius={[6, 6, 0, 0]} barSize={42}>
                      {revenueByProductLine.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

        {/* ===== TIME STATS ===== */}
        {activeTab === "time-stats" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
              <label style={{ fontSize: 12, color: "#666" }}>Từ ngày:</label>
              <input type="date" value={filterDateFrom} onChange={e => setFilterDateFrom(e.target.value)} style={inputStyle} />
              <label style={{ fontSize: 12, color: "#666" }}>Đến ngày:</label>
              <input type="date" value={filterDateTo} onChange={e => setFilterDateTo(e.target.value)} style={inputStyle} />
              <select value={timeGroup} onChange={e => setTimeGroup(e.target.value)} style={selectStyle}>
                <option value="month">Theo tháng</option>
                <option value="quarter">Theo quý</option>
                <option value="year">Theo năm</option>
              </select>
              <div style={{ display: "flex", gap: 4, background: "#f5f3f0", borderRadius: 8, padding: 3 }}>
                {[{ v: "bar", l: "▥ Bar" }, { v: "line", l: "⌇ Line" }].map(ct => (
                  <button key={ct.v} onClick={() => setChartType(ct.v)} style={{ padding: "6px 14px", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 500, background: chartType === ct.v ? "#fff" : "transparent", color: chartType === ct.v ? "#0f766e" : "#888", boxShadow: chartType === ct.v ? "0 1px 3px rgba(0,0,0,0.1)" : "none", fontFamily: "inherit" }}>
                    {ct.l}
                  </button>
                ))}
              </div>
            </div>

            <ChartCard title={`Xu hướng Doanh thu theo ${timeGroup === "month" ? "Tháng" : timeGroup === "quarter" ? "Quý" : "Năm"}`}>
              <ResponsiveContainer width="100%" height={350}>
                {chartType === "line" ? (
                  <LineChart data={revenueByTime} margin={{ bottom: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="period" angle={-30} textAnchor="end" interval={0} style={{ fontSize: 10 }} />
                    <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Line type="monotone" dataKey="revenue" stroke="#0f766e" strokeWidth={2.5} dot={{ r: 4, fill: "#0f766e" }} activeDot={{ r: 6 }} />
                  </LineChart>
                ) : (
                  <BarChart data={revenueByTime} margin={{ bottom: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="period" angle={-30} textAnchor="end" interval={0} style={{ fontSize: 10 }} />
                    <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Bar dataKey="revenue" fill="#0f766e" radius={[4, 4, 0, 0]} barSize={revenueByTime.length > 20 ? 14 : 28} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </ChartCard>

            {/* Revenue Breakdown by Product Line over time */}
            <div style={{ marginTop: 24 }}>
              <ChartCard title="Doanh thu theo Dòng SP qua Thời gian (Stacked)">
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={(() => {
                    const map = {};
                    for (const d of filteredDetails) {
                      const o = ORDERS.find(o => o.orderNumber === d.orderNumber);
                      if (!o) continue;
                      let period;
                      if (timeGroup === "year") period = o.orderDate.slice(0, 4);
                      else if (timeGroup === "quarter") { const y = o.orderDate.slice(0, 4); const m = parseInt(o.orderDate.slice(5, 7)); period = `${y}-Q${Math.ceil(m / 3)}`; }
                      else period = o.orderDate.slice(0, 7);
                      if (!map[period]) map[period] = { period };
                      map[period][d.productLine] = (map[period][d.productLine] || 0) + d.quantityOrdered * d.priceEach;
                    }
                    return Object.values(map).sort((a, b) => a.period.localeCompare(b.period));
                  })()} margin={{ bottom: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="period" angle={-30} textAnchor="end" interval={0} style={{ fontSize: 10 }} />
                    <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                    {PRODUCT_LINES.map((pl, i) => (
                      <Bar key={pl} dataKey={pl} stackId="a" fill={COLORS[i % COLORS.length]} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

        {/* ===== PIVOT TABLE ===== */}
        {activeTab === "pivot" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
              <select value={pivotMode} onChange={e => setPivotMode(e.target.value)} style={selectStyle}>
                <option value="customer-product">Khách hàng × Dòng SP</option>
                <option value="time-product">Thời gian × Dòng SP</option>
              </select>
              {pivotMode === "time-product" && (
                <select value={timeGroup} onChange={e => setTimeGroup(e.target.value)} style={selectStyle}>
                  <option value="month">Theo tháng</option>
                  <option value="quarter">Theo quý</option>
                  <option value="year">Theo năm</option>
                </select>
              )}
              <label style={{ fontSize: 12, color: "#666" }}>Từ:</label>
              <input type="date" value={filterDateFrom} onChange={e => setFilterDateFrom(e.target.value)} style={inputStyle} />
              <label style={{ fontSize: 12, color: "#666" }}>Đến:</label>
              <input type="date" value={filterDateTo} onChange={e => setFilterDateTo(e.target.value)} style={inputStyle} />
            </div>

            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #f0eeeb", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid #f0eeeb", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 16 }}>▦</span>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#1a1a1a" }}>
                  Pivot Table: {pivotMode === "customer-product" ? "Khách hàng × Dòng sản phẩm" : "Thời gian × Dòng sản phẩm"}
                </h3>
                <span style={{ fontSize: 11, color: "#888", marginLeft: "auto" }}>{pivotData.rows.length} dòng</span>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={{ background: "#fafaf8" }}>
                      <th style={{ ...thStyle, position: "sticky", left: 0, background: "#fafaf8", zIndex: 1, minWidth: 160 }}>{pivotMode === "customer-product" ? "Khách hàng" : "Thời gian"}</th>
                      {pivotData.cols.map(c => (
                        <th key={c} style={{ ...thStyle, textAlign: "right", minWidth: 100, fontWeight: c === "Total" ? 700 : 600, color: c === "Total" ? "#0f766e" : undefined }}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pivotData.rows.map((row, ri) => (
                      <tr key={ri} style={trStyle}>
                        <td style={{ ...tdStyle, fontWeight: 500, position: "sticky", left: 0, background: "#fff", zIndex: 1, borderRight: "1px solid #f0eeeb", fontSize: 12 }}>{row.name}</td>
                        {pivotData.cols.map(c => {
                          const val = row[c] || 0;
                          const maxVal = Math.max(...pivotData.rows.map(r => r[c] || 0));
                          const intensity = maxVal > 0 ? val / maxVal : 0;
                          return (
                            <td key={c} style={{
                              ...tdStyle, textAlign: "right", fontVariantNumeric: "tabular-nums", fontSize: 12,
                              fontWeight: c === "Total" ? 600 : 400,
                              color: c === "Total" ? "#0f766e" : val > 0 ? "#1a1a1a" : "#ccc",
                              background: c !== "Total" && val > 0 ? `rgba(15, 118, 110, ${intensity * 0.12})` : "transparent",
                            }}>
                              {val > 0 ? fmt(val) : "—"}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                    {/* Grand total row */}
                    <tr style={{ background: "#f0fdf4", fontWeight: 700 }}>
                      <td style={{ ...tdStyle, position: "sticky", left: 0, background: "#f0fdf4", zIndex: 1, fontWeight: 700, borderTop: "2px solid #0f766e", fontSize: 12 }}>TỔNG CỘNG</td>
                      {pivotData.cols.map(c => (
                        <td key={c} style={{ ...tdStyle, textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 700, color: "#0f766e", borderTop: "2px solid #0f766e", fontSize: 12 }}>
                          {fmt(pivotData.rows.reduce((s, r) => s + (r[c] || 0), 0))}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Stacked bar for pivot */}
            <div style={{ marginTop: 24 }}>
              <ChartCard title={`Biểu đồ Pivot: ${pivotMode === "customer-product" ? "Khách hàng" : "Thời gian"} × Dòng SP`}>
                <ResponsiveContainer width="100%" height={380}>
                  <BarChart data={pivotData.rows.slice(0, pivotMode === "customer-product" ? 10 : undefined)} margin={{ bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" angle={-30} textAnchor="end" interval={0} style={{ fontSize: 9 }} />
                    <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} style={{ fontSize: 10 }} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    {PRODUCT_LINES.map((pl, i) => (
                      <Bar key={pl} dataKey={pl} stackId="stack" fill={COLORS[i % COLORS.length]} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "20px 32px", color: "#aaa", fontSize: 11, borderTop: "1px solid #e5e2dd" }}>
        ClassicModels Analytics — RESTful API (Express.js) + Sequelize ORM (SQLite) + React (Recharts)
      </footer>
    </div>
  );
}

// ===== REUSABLE COMPONENTS =====
function ChartCard({ title, children }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #f0eeeb", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
      <div style={{ padding: "14px 20px", borderBottom: "1px solid #f0eeeb" }}>
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>{title}</h3>
      </div>
      <div style={{ padding: "16px 12px" }}>{children}</div>
    </div>
  );
}

// ===== STYLES =====
const inputStyle = { padding: "8px 14px", border: "1px solid #e5e2dd", borderRadius: 8, fontSize: 13, outline: "none", background: "#fff", fontFamily: "inherit", minWidth: 160 };
const selectStyle = { padding: "8px 14px", border: "1px solid #e5e2dd", borderRadius: 8, fontSize: 13, outline: "none", background: "#fff", fontFamily: "inherit", cursor: "pointer" };
const tableStyle = { width: "100%", borderCollapse: "collapse", fontSize: 13 };
const thStyle = { padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #f0eeeb" };
const tdStyle = { padding: "10px 14px", borderBottom: "1px solid #f8f7f5" };
const trStyle = { transition: "background 0.15s" };
