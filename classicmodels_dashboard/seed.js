const { sequelize, Customer, Product, ProductLine, Order, OrderDetail, Payment } = require('./models');

async function seed() {
  await sequelize.sync({ force: true });

  // ===== Product Lines =====
  const productLines = [
    { productLine: 'Classic Cars',     textDescription: 'Attention car enthusiasts: Make an an old dream come true.' },
    { productLine: 'Motorcycles',      textDescription: 'Our motorcycles are state of the art replicas.' },
    { productLine: 'Planes',           textDescription: 'Unique, diecast airplane and helicopter replicas.' },
    { productLine: 'Ships',            textDescription: 'The perfect holiday or anniversary gift for executives.' },
    { productLine: 'Trains',           textDescription: 'Model trains for the hobbyist.' },
    { productLine: 'Trucks and Buses', textDescription: 'The Truck and Bus models are realistic replicas.' },
    { productLine: 'Vintage Cars',     textDescription: 'Our Vintage Car models realistically portray classic automobiles.' },
  ];
  await ProductLine.bulkCreate(productLines);

  // ===== Products =====
  const products = [
    { productCode:'S10_1678', productName:'1969 Harley Davidson Ultimate Chopper', productLine:'Motorcycles', productScale:'1:10', productVendor:'Min Lin Diecast', quantityInStock:7933, buyPrice:48.81, MSRP:95.70 },
    { productCode:'S10_1949', productName:'1952 Alpine Renault 1300',             productLine:'Classic Cars', productScale:'1:10', productVendor:'Classic Metal Creations', quantityInStock:7305, buyPrice:98.58, MSRP:214.30 },
    { productCode:'S10_2016', productName:'1996 Moto Guzzi 1100i',               productLine:'Motorcycles', productScale:'1:10', productVendor:'Highway 66 Mini Classics', quantityInStock:6625, buyPrice:68.99, MSRP:118.94 },
    { productCode:'S10_4698', productName:'2003 Harley-Davidson Eagle Drag Bike', productLine:'Motorcycles', productScale:'1:10', productVendor:'Red Start Diecast', quantityInStock:5582, buyPrice:91.02, MSRP:193.66 },
    { productCode:'S10_4757', productName:'1972 Alfa Romeo GTA',                  productLine:'Classic Cars', productScale:'1:10', productVendor:'Motor City Art Classics', quantityInStock:3252, buyPrice:85.68, MSRP:136.00 },
    { productCode:'S12_1099', productName:'1968 Ford Mustang',                    productLine:'Classic Cars', productScale:'1:12', productVendor:'Autoart Studio Design', quantityInStock:68,   buyPrice:95.34, MSRP:194.57 },
    { productCode:'S12_1108', productName:'2001 Ferrari Enzo',                    productLine:'Classic Cars', productScale:'1:12', productVendor:'Second Gear Diecast', quantityInStock:3619, buyPrice:95.59, MSRP:207.80 },
    { productCode:'S12_3148', productName:'1969 Corvair Monza',                   productLine:'Classic Cars', productScale:'1:18', productVendor:'Welly Diecast Productions', quantityInStock:6906, buyPrice:89.14, MSRP:151.08 },
    { productCode:'S12_3891', productName:'1969 Ford Falcon',                     productLine:'Classic Cars', productScale:'1:12', productVendor:'Second Gear Diecast', quantityInStock:1049, buyPrice:83.05, MSRP:173.02 },
    { productCode:'S12_4473', productName:'1957 Chevy Pickup',                    productLine:'Trucks and Buses', productScale:'1:12', productVendor:'Exoto Designs', quantityInStock:6125, buyPrice:55.70, MSRP:118.50 },
    { productCode:'S18_1097', productName:'1940 Ford Pickup Truck',               productLine:'Trucks and Buses', productScale:'1:18', productVendor:'Studio M Art Models', quantityInStock:2613, buyPrice:58.33, MSRP:116.67 },
    { productCode:'S18_1129', productName:'1993 Mazda RX-7',                      productLine:'Classic Cars', productScale:'1:18', productVendor:'Highway 66 Mini Classics', quantityInStock:3975, buyPrice:83.51, MSRP:141.54 },
    { productCode:'S18_1342', productName:'1937 Lincoln Berline',                 productLine:'Vintage Cars', productScale:'1:18', productVendor:'Motor City Art Classics', quantityInStock:8693, buyPrice:60.62, MSRP:102.74 },
    { productCode:'S18_1367', productName:'1936 Mercedes-Benz 500K Special Roadster', productLine:'Vintage Cars', productScale:'1:18', productVendor:'Studio M Art Models', quantityInStock:2305, buyPrice:24.26, MSRP:53.91 },
    { productCode:'S18_1589', productName:'1965 Aston Martin DB5',                productLine:'Classic Cars', productScale:'1:18', productVendor:'Classic Metal Creations', quantityInStock:9042, buyPrice:65.96, MSRP:124.44 },
    { productCode:'S18_1662', productName:'1980s Black Hawk Helicopter',          productLine:'Planes', productScale:'1:18', productVendor:'Red Start Diecast', quantityInStock:5330, buyPrice:36.68, MSRP:77.27 },
    { productCode:'S18_1749', productName:'1917 Grand Touring Sedan',             productLine:'Vintage Cars', productScale:'1:18', productVendor:'Welly Diecast Productions', quantityInStock:2724, buyPrice:86.70, MSRP:170.00 },
    { productCode:'S18_2238', productName:'1998 Chrysler Plymouth Prowler',       productLine:'Classic Cars', productScale:'1:18', productVendor:'Gearbox Collectibles', quantityInStock:4724, buyPrice:101.51, MSRP:163.73 },
    { productCode:'S18_2248', productName:'1911 Ford Town Car',                   productLine:'Vintage Cars', productScale:'1:18', productVendor:'Motor City Art Classics', quantityInStock:540,  buyPrice:33.30, MSRP:60.54 },
    { productCode:'S18_2325', productName:'1932 Model A Ford J-Coupe',            productLine:'Vintage Cars', productScale:'1:18', productVendor:'Autoart Studio Design', quantityInStock:9354, buyPrice:58.48, MSRP:127.13 },
    { productCode:'S18_2795', productName:'1928 Mercedes-Benz SSK',              productLine:'Vintage Cars', productScale:'1:18', productVendor:'Gearbox Collectibles', quantityInStock:548,  buyPrice:72.56, MSRP:168.75 },
    { productCode:'S18_3029', productName:'1999 Yamaha Speed Boat',              productLine:'Ships', productScale:'1:18', productVendor:'Min Lin Diecast', quantityInStock:4259, buyPrice:51.61, MSRP:86.02 },
    { productCode:'S18_3140', productName:'1903 Ford Model A',                   productLine:'Vintage Cars', productScale:'1:18', productVendor:'Unimax Art Galleries', quantityInStock:3913, buyPrice:68.30, MSRP:136.59 },
    { productCode:'S18_3232', productName:'1992 Ferrari 360 Spider red',         productLine:'Classic Cars', productScale:'1:18', productVendor:'Unimax Art Galleries', quantityInStock:8347, buyPrice:77.90, MSRP:169.34 },
    { productCode:'S18_3259', productName:'Collectable Wooden Train',            productLine:'Trains', productScale:'1:18', productVendor:'Red Start Diecast', quantityInStock:6450, buyPrice:67.56, MSRP:100.84 },
    { productCode:'S18_3278', productName:'1969 Dodge Super Bee',                productLine:'Classic Cars', productScale:'1:18', productVendor:'Min Lin Diecast', quantityInStock:1917, buyPrice:49.05, MSRP:80.41 },
    { productCode:'S18_3482', productName:'1976 Ford Gran Torino',               productLine:'Classic Cars', productScale:'1:18', productVendor:'Gearbox Collectibles', quantityInStock:9127, buyPrice:73.49, MSRP:146.99 },
    { productCode:'S18_3685', productName:'1948 Porsche Type 356 Roadster',      productLine:'Classic Cars', productScale:'1:18', productVendor:'Gearbox Collectibles', quantityInStock:8990, buyPrice:62.16, MSRP:141.28 },
    { productCode:'S18_4409', productName:'1932 Alfa Romeo 8C2300 Spider Sport', productLine:'Vintage Cars', productScale:'1:18', productVendor:'Exoto Designs', quantityInStock:6553, buyPrice:43.26, MSRP:92.03 },
    { productCode:'S18_4522', productName:'1904 Buick Runabout',                 productLine:'Vintage Cars', productScale:'1:18', productVendor:'Exoto Designs', quantityInStock:8290, buyPrice:52.66, MSRP:87.77 },
    { productCode:'S24_1046', productName:'1970 Chevy Chevelle SS 454',          productLine:'Classic Cars', productScale:'1:24', productVendor:'Unimax Art Galleries', quantityInStock:1005, buyPrice:49.24, MSRP:73.49 },
    { productCode:'S24_1444', productName:'1970 Triumph Spitfire',               productLine:'Classic Cars', productScale:'1:24', productVendor:'Min Lin Diecast', quantityInStock:5545, buyPrice:44.00, MSRP:91.92 },
    { productCode:'S24_1578', productName:'1956 Porsche 356A Coupe',             productLine:'Classic Cars', productScale:'1:18', productVendor:'Classic Metal Creations', quantityInStock:6600, buyPrice:98.30, MSRP:140.43 },
    { productCode:'S24_1937', productName:'1939 Chevrolet Deluxe Coupe',         productLine:'Vintage Cars', productScale:'1:24', productVendor:'Motor City Art Classics', quantityInStock:7332, buyPrice:22.57, MSRP:33.19 },
    { productCode:'S24_2000', productName:'1960 BSA Gold Star DBD34',            productLine:'Motorcycles', productScale:'1:24', productVendor:'Highway 66 Mini Classics', quantityInStock:15, buyPrice:37.32, MSRP:76.17 },
    { productCode:'S24_2011', productName:'18th century schooner',               productLine:'Ships', productScale:'1:24', productVendor:'Carousel DieCast Legends', quantityInStock:1898, buyPrice:82.34, MSRP:122.89 },
    { productCode:'S24_2022', productName:'1938 Cadillac V-16 Presidential Limousine', productLine:'Vintage Cars', productScale:'1:24', productVendor:'Classic Metal Creations', quantityInStock:2847, buyPrice:20.61, MSRP:44.80 },
    { productCode:'S24_2300', productName:'1962 Volkswagen Microbus',            productLine:'Trucks and Buses', productScale:'1:24', productVendor:'Autoart Studio Design', quantityInStock:2327, buyPrice:61.34, MSRP:127.79 },
    { productCode:'S24_2360', productName:'1982 Ducati 900 Monster',             productLine:'Motorcycles', productScale:'1:24', productVendor:'Highway 66 Mini Classics', quantityInStock:6840, buyPrice:47.10, MSRP:69.26 },
    { productCode:'S24_2766', productName:'1949 Jaguar XK 120',                  productLine:'Classic Cars', productScale:'1:24', productVendor:'Classic Metal Creations', quantityInStock:2350, buyPrice:47.25, MSRP:90.87 },
    { productCode:'S24_2840', productName:'1958 Chevy Corvette Limited Edition', productLine:'Classic Cars', productScale:'1:24', productVendor:'Carousel DieCast Legends', quantityInStock:2542, buyPrice:15.91, MSRP:35.36 },
    { productCode:'S24_2841', productName:'1900s Vintage Bi-Plane',              productLine:'Planes', productScale:'1:24', productVendor:'Autoart Studio Design', quantityInStock:5942, buyPrice:34.25, MSRP:68.51 },
    { productCode:'S24_2887', productName:'1952 Citroen-15CV',                   productLine:'Classic Cars', productScale:'1:24', productVendor:'Exoto Designs', quantityInStock:1452, buyPrice:72.82, MSRP:117.44 },
    { productCode:'S24_2972', productName:'1982 Lamborghini Diablo',             productLine:'Classic Cars', productScale:'1:24', productVendor:'Second Gear Diecast', quantityInStock:7723, buyPrice:16.24, MSRP:37.76 },
    { productCode:'S24_3151', productName:'1912 Ford Model T Delivery Wagon',    productLine:'Vintage Cars', productScale:'1:24', productVendor:'Min Lin Diecast', quantityInStock:9173, buyPrice:46.91, MSRP:88.51 },
    { productCode:'S24_3191', productName:'1969 Chevrolet Camaro Z28',           productLine:'Classic Cars', productScale:'1:24', productVendor:'Exoto Designs', quantityInStock:4695, buyPrice:50.51, MSRP:85.61 },
    { productCode:'S24_3371', productName:'1971 Alpine Renault 1600s',           productLine:'Classic Cars', productScale:'1:24', productVendor:'Welly Diecast Productions', quantityInStock:7995, buyPrice:38.58, MSRP:61.23 },
    { productCode:'S24_3420', productName:'1937 Horch 930V Limousine',           productLine:'Vintage Cars', productScale:'1:24', productVendor:'Autoart Studio Design', quantityInStock:2902, buyPrice:26.30, MSRP:65.75 },
    { productCode:'S24_3816', productName:'1940s Ford truck',                    productLine:'Trucks and Buses', productScale:'1:24', productVendor:'Motor City Art Classics', quantityInStock:3128, buyPrice:84.76, MSRP:121.08 },
    { productCode:'S24_3856', productName:'1956 Porsche 356A Coupe',             productLine:'Classic Cars', productScale:'1:24', productVendor:'Classic Metal Creations', quantityInStock:6600, buyPrice:98.30, MSRP:140.43 },
    { productCode:'S24_3949', productName:'Corsair F4U Bird Cage',               productLine:'Planes', productScale:'1:24', productVendor:'Second Gear Diecast', quantityInStock:6812, buyPrice:29.34, MSRP:68.24 },
    { productCode:'S24_4048', productName:'1992 Porsche Cayenne Turbo Silver',   productLine:'Classic Cars', productScale:'1:24', productVendor:'Exoto Designs', quantityInStock:6582, buyPrice:69.78, MSRP:118.28 },
    { productCode:'S24_4258', productName:'1936 Chrysler Airflow',               productLine:'Vintage Cars', productScale:'1:24', productVendor:'Second Gear Diecast', quantityInStock:4710, buyPrice:57.46, MSRP:97.39 },
    { productCode:'S32_1268', productName:'1980 GM Manhattan Express',           productLine:'Trucks and Buses', productScale:'1:32', productVendor:'Highway 66 Mini Classics', quantityInStock:7639, buyPrice:53.93, MSRP:96.31 },
    { productCode:'S32_2509', productName:'1954 Greyhound Scenicruiser',         productLine:'Trucks and Buses', productScale:'1:32', productVendor:'Classic Metal Creations', quantityInStock:2874, buyPrice:25.98, MSRP:54.11 },
    { productCode:'S32_3207', productName:'1950 Chicago Surface Lines Streetcar', productLine:'Trains', productScale:'1:32', productVendor:'Gearbox Collectibles', quantityInStock:8601, buyPrice:26.72, MSRP:62.14 },
    { productCode:'S32_3522', productName:'1996 Peterbilt 379 Stake Bed',        productLine:'Trucks and Buses', productScale:'1:32', productVendor:'Red Start Diecast', quantityInStock:814, buyPrice:33.61, MSRP:64.64 },
    { productCode:'S32_4289', productName:'1928 Ford Phaeton Deluxe',            productLine:'Vintage Cars', productScale:'1:32', productVendor:'Highway 66 Mini Classics', quantityInStock:136, buyPrice:33.02, MSRP:68.79 },
  ];
  await Product.bulkCreate(products);

  // ===== Customers =====
  const customers = [
    { customerNumber:103, customerName:'Atelier graphique',         contactFirstName:'Carine',  contactLastName:'Schmitt',   phone:'40.32.2555', city:'Nantes',       country:'France',    creditLimit:21000 },
    { customerNumber:112, customerName:'Signal Gift Stores',        contactFirstName:'Jean',    contactLastName:'King',      phone:'7025551838', city:'Las Vegas',    country:'USA',       creditLimit:71800 },
    { customerNumber:114, customerName:'Australian Collectors, Co.',contactFirstName:'Peter',   contactLastName:'Ferguson',  phone:'03-9520-4555',city:'Melbourne',   country:'Australia', creditLimit:117300 },
    { customerNumber:119, customerName:'La Rochelle Gifts',         contactFirstName:'Janine',  contactLastName:'Labrune',   phone:'40.67.8555', city:'Nantes',       country:'France',    creditLimit:118200 },
    { customerNumber:121, customerName:'Baane Mini Imports',        contactFirstName:'Jonas',   contactLastName:'Bergulfsen',phone:'07-98 9555', city:'Stavern',      country:'Norway',    creditLimit:81700 },
    { customerNumber:124, customerName:'Mini Gifts Distributors',   contactFirstName:'Susan',   contactLastName:'Nelson',    phone:'4155551450', city:'San Rafael',   country:'USA',       creditLimit:210500 },
    { customerNumber:125, customerName:'Havel & Zbansen Co',        contactFirstName:'Zbansen', contactLastName:'Piestrzeniewicz',phone:'(26)642-7555',city:'Frankfurt', country:'Germany',   creditLimit:0 },
    { customerNumber:128, customerName:'Blauer See Auto, Co.',      contactFirstName:'Maria',   contactLastName:'Anders',    phone:'069-0555188',city:'Frankfurt',    country:'Germany',   creditLimit:59700 },
    { customerNumber:129, customerName:'Mini Wheels Co.',           contactFirstName:'Murphy',  contactLastName:'Julie',     phone:'6505555787', city:'San Francisco',country:'USA',       creditLimit:64600 },
    { customerNumber:131, customerName:'Land of Toys Inc.',         contactFirstName:'Lee',     contactLastName:'Young',     phone:'2125557818', city:'NYC',          country:'USA',       creditLimit:114900 },
    { customerNumber:141, customerName:'Euro+ Shopping Channel',    contactFirstName:'Diego',   contactLastName:'Freyre',    phone:'(91) 555 94 44',city:'Madrid',    country:'Spain',     creditLimit:227600 },
    { customerNumber:144, customerName:'Volvo Model Replicas, Co',  contactFirstName:'Christina',contactLastName:'Berglund', phone:'0921-12 3555',city:'Luleå',       country:'Sweden',    creditLimit:53100 },
    { customerNumber:145, customerName:'Danish Wholesale Imports',  contactFirstName:'Jytte',   contactLastName:'Petersen',  phone:'31 12 3555', city:'Kobenhavn',    country:'Denmark',   creditLimit:83400 },
    { customerNumber:146, customerName:'Saveley & Henriot, Co.',    contactFirstName:'Mary',    contactLastName:'Saveley',   phone:'78.32.5555', city:'Lyon',         country:'France',    creditLimit:123900 },
    { customerNumber:148, customerName:'Dragon Souveniers, Ltd.',   contactFirstName:'Eric',    contactLastName:'Natividad', phone:'+65 221 7555',city:'Singapore',   country:'Singapore', creditLimit:103800 },
    { customerNumber:151, customerName:'Muscle Machine Inc',        contactFirstName:'Jeff',    contactLastName:'Young',     phone:'2125557413', city:'NYC',          country:'USA',       creditLimit:138500 },
    { customerNumber:157, customerName:'Diecast Classics Inc.',     contactFirstName:'Kelvin',  contactLastName:'Leong',     phone:'2155551555', city:'Allentown',    country:'USA',       creditLimit:100600 },
    { customerNumber:161, customerName:'Technics Stores Inc.',      contactFirstName:'Juri',    contactLastName:'Hashimoto', phone:'6505556809', city:'Burlingame',   country:'USA',       creditLimit:84600 },
    { customerNumber:166, customerName:'Handji Gifts& Co',          contactFirstName:'Wendy',   contactLastName:'Victorino', phone:'+65 224 1555',city:'Singapore',   country:'Singapore', creditLimit:97900 },
    { customerNumber:167, customerName:'King Kong Collectables',    contactFirstName:'Mike',    contactLastName:'Gao',       phone:'+852 2251 1555',city:'Hong Kong', country:'Hong Kong', creditLimit:58600 },
    { customerNumber:171, customerName:'Daedalus Designs Imports',  contactFirstName:'Martine', contactLastName:'Rancé',     phone:'20.16.1555', city:'Lille',        country:'France',    creditLimit:82900 },
    { customerNumber:172, customerName:'La Corne D\'abondance',     contactFirstName:'Marie',   contactLastName:'Bertrand',  phone:'(1) 42.34.2555',city:'Paris',     country:'France',    creditLimit:84300 },
    { customerNumber:173, customerName:'Cambridge Collectables Co.',contactFirstName:'Brian',   contactLastName:'Chandler',  phone:'6175558555', city:'Cambridge',    country:'USA',       creditLimit:43400 },
    { customerNumber:175, customerName:'Gift Depot Inc.',           contactFirstName:'Julie',   contactLastName:'King',      phone:'2035552570', city:'Bridgewater',  country:'USA',       creditLimit:84300 },
    { customerNumber:177, customerName:'Osaka Souveniers Co.',      contactFirstName:'Mory',    contactLastName:'Yoshido',   phone:'+81 06 6342 5555',city:'Kita-ku', country:'Japan',     creditLimit:81200 },
    { customerNumber:181, customerName:'Vitachrome Inc.',           contactFirstName:'Michael', contactLastName:'Frick',     phone:'2125551500', city:'NYC',          country:'USA',       creditLimit:76400 },
    { customerNumber:186, customerName:'Toys of Finland, Co.',      contactFirstName:'Matti',   contactLastName:'Karttunen', phone:'90-224 8555', city:'Helsinki',    country:'Finland',   creditLimit:96500 },
    { customerNumber:187, customerName:'AV Stores, Co.',            contactFirstName:'Rachel',  contactLastName:'Ashworth',  phone:'(171) 555-1555',city:'Manchester',country:'UK',        creditLimit:136800 },
    { customerNumber:189, customerName:'Clover Collections, Co.',   contactFirstName:'Dean',    contactLastName:'Cassidy',   phone:'+353 1862 1555',city:'Dublin',    country:'Ireland',   creditLimit:69400 },
    { customerNumber:198, customerName:'Auto-Moto Classics Inc.',   contactFirstName:'Leslie',  contactLastName:'Taylor',    phone:'6175558428', city:'Brickhaven',   country:'USA',       creditLimit:23000 },
  ];
  await Customer.bulkCreate(customers);

  // ===== Orders & OrderDetails =====
  const ordersData = [
    { orderNumber:10100, orderDate:'2003-01-06', requiredDate:'2003-01-13', shippedDate:'2003-01-10', status:'Shipped', customerNumber:363 },
    { orderNumber:10101, orderDate:'2003-01-09', requiredDate:'2003-01-18', shippedDate:'2003-01-11', status:'Shipped', customerNumber:128 },
    { orderNumber:10102, orderDate:'2003-01-10', requiredDate:'2003-01-18', shippedDate:'2003-01-14', status:'Shipped', customerNumber:181 },
    { orderNumber:10103, orderDate:'2003-01-29', requiredDate:'2003-02-07', shippedDate:'2003-02-02', status:'Shipped', customerNumber:121 },
    { orderNumber:10104, orderDate:'2003-01-31', requiredDate:'2003-02-09', shippedDate:'2003-02-01', status:'Shipped', customerNumber:141 },
    { orderNumber:10105, orderDate:'2003-02-11', requiredDate:'2003-02-21', shippedDate:'2003-02-12', status:'Shipped', customerNumber:145 },
    { orderNumber:10106, orderDate:'2003-02-17', requiredDate:'2003-02-24', shippedDate:'2003-02-21', status:'Shipped', customerNumber:131 },
    { orderNumber:10107, orderDate:'2003-02-24', requiredDate:'2003-03-03', shippedDate:'2003-02-26', status:'Shipped', customerNumber:141 },
    { orderNumber:10108, orderDate:'2003-03-03', requiredDate:'2003-03-12', shippedDate:'2003-03-08', status:'Shipped', customerNumber:114 },
    { orderNumber:10109, orderDate:'2003-03-10', requiredDate:'2003-03-19', shippedDate:'2003-03-11', status:'Shipped', customerNumber:186 },
    { orderNumber:10110, orderDate:'2003-03-18', requiredDate:'2003-03-24', shippedDate:'2003-03-20', status:'Shipped', customerNumber:187 },
    { orderNumber:10111, orderDate:'2003-03-25', requiredDate:'2003-03-31', shippedDate:'2003-03-30', status:'Shipped', customerNumber:129 },
    { orderNumber:10112, orderDate:'2003-03-24', requiredDate:'2003-04-03', shippedDate:'2003-03-29', status:'Shipped', customerNumber:144 },
    { orderNumber:10113, orderDate:'2003-03-26', requiredDate:'2003-04-02', shippedDate:'2003-03-27', status:'Shipped', customerNumber:124 },
    { orderNumber:10114, orderDate:'2003-04-01', requiredDate:'2003-04-07', shippedDate:'2003-04-02', status:'Shipped', customerNumber:172 },
    { orderNumber:10115, orderDate:'2003-04-04', requiredDate:'2003-04-12', shippedDate:'2003-04-07', status:'Shipped', customerNumber:124 },
    { orderNumber:10116, orderDate:'2003-04-11', requiredDate:'2003-04-19', shippedDate:'2003-04-13', status:'Shipped', customerNumber:381 },
    { orderNumber:10117, orderDate:'2003-04-16', requiredDate:'2003-04-24', shippedDate:'2003-04-17', status:'Shipped', customerNumber:148 },
    { orderNumber:10118, orderDate:'2003-04-21', requiredDate:'2003-04-29', shippedDate:'2003-04-26', status:'Shipped', customerNumber:216 },
    { orderNumber:10119, orderDate:'2003-04-28', requiredDate:'2003-05-05', shippedDate:'2003-05-02', status:'Shipped', customerNumber:382 },
    { orderNumber:10120, orderDate:'2003-04-29', requiredDate:'2003-05-08', shippedDate:'2003-05-01', status:'Shipped', customerNumber:114 },
    { orderNumber:10121, orderDate:'2003-05-07', requiredDate:'2003-05-13', shippedDate:'2003-05-13', status:'Shipped', customerNumber:353 },
    { orderNumber:10122, orderDate:'2003-05-08', requiredDate:'2003-05-16', shippedDate:'2003-05-13', status:'Shipped', customerNumber:350 },
    { orderNumber:10123, orderDate:'2003-05-20', requiredDate:'2003-05-29', shippedDate:'2003-05-22', status:'Shipped', customerNumber:103 },
    { orderNumber:10124, orderDate:'2003-05-21', requiredDate:'2003-05-29', shippedDate:'2003-05-25', status:'Shipped', customerNumber:112 },
    { orderNumber:10125, orderDate:'2003-05-21', requiredDate:'2003-05-27', shippedDate:'2003-05-24', status:'Shipped', customerNumber:114 },
    { orderNumber:10126, orderDate:'2003-05-28', requiredDate:'2003-06-07', shippedDate:'2003-06-02', status:'Shipped', customerNumber:458 },
    { orderNumber:10127, orderDate:'2003-06-03', requiredDate:'2003-06-09', shippedDate:'2003-06-06', status:'Shipped', customerNumber:151 },
    { orderNumber:10128, orderDate:'2003-06-06', requiredDate:'2003-06-12', shippedDate:'2003-06-11', status:'Shipped', customerNumber:141 },
    { orderNumber:10129, orderDate:'2003-06-12', requiredDate:'2003-06-18', shippedDate:'2003-06-14', status:'Shipped', customerNumber:324 },
    { orderNumber:10130, orderDate:'2003-06-16', requiredDate:'2003-06-25', shippedDate:'2003-06-21', status:'Shipped', customerNumber:198 },
    { orderNumber:10131, orderDate:'2003-06-16', requiredDate:'2003-06-25', shippedDate:'2003-06-21', status:'Shipped', customerNumber:447 },
    { orderNumber:10132, orderDate:'2003-06-25', requiredDate:'2003-07-01', shippedDate:'2003-06-28', status:'Shipped', customerNumber:323 },
    { orderNumber:10133, orderDate:'2003-06-27', requiredDate:'2003-07-04', shippedDate:'2003-07-03', status:'Shipped', customerNumber:141 },
    { orderNumber:10134, orderDate:'2003-07-01', requiredDate:'2003-07-10', shippedDate:'2003-07-05', status:'Shipped', customerNumber:250 },
    { orderNumber:10135, orderDate:'2003-07-02', requiredDate:'2003-07-12', shippedDate:'2003-07-03', status:'Shipped', customerNumber:124 },
    { orderNumber:10136, orderDate:'2003-07-04', requiredDate:'2003-07-14', shippedDate:'2003-07-06', status:'Shipped', customerNumber:242 },
    { orderNumber:10137, orderDate:'2003-07-10', requiredDate:'2003-07-20', shippedDate:'2003-07-14', status:'Shipped', customerNumber:353 },
    { orderNumber:10138, orderDate:'2003-07-07', requiredDate:'2003-07-16', shippedDate:'2003-07-13', status:'Shipped', customerNumber:496 },
    { orderNumber:10139, orderDate:'2003-07-16', requiredDate:'2003-07-23', shippedDate:'2003-07-21', status:'Shipped', customerNumber:282 },
    { orderNumber:10140, orderDate:'2003-07-24', requiredDate:'2003-08-02', shippedDate:'2003-07-30', status:'Shipped', customerNumber:161 },
    { orderNumber:10141, orderDate:'2003-08-01', requiredDate:'2003-08-09', shippedDate:'2003-08-04', status:'Shipped', customerNumber:334 },
    { orderNumber:10142, orderDate:'2003-08-08', requiredDate:'2003-08-16', shippedDate:'2003-08-13', status:'Shipped', customerNumber:124 },
    { orderNumber:10143, orderDate:'2003-08-10', requiredDate:'2003-08-18', shippedDate:'2003-08-12', status:'Shipped', customerNumber:321 },
    { orderNumber:10144, orderDate:'2003-08-13', requiredDate:'2003-08-21', shippedDate:'2003-08-14', status:'Shipped', customerNumber:381 },
    { orderNumber:10145, orderDate:'2003-08-25', requiredDate:'2003-09-02', shippedDate:'2003-08-31', status:'Shipped', customerNumber:205 },
    { orderNumber:10146, orderDate:'2003-09-03', requiredDate:'2003-09-13', shippedDate:'2003-09-06', status:'Shipped', customerNumber:447 },
    { orderNumber:10147, orderDate:'2003-09-05', requiredDate:'2003-09-12', shippedDate:'2003-09-09', status:'Shipped', customerNumber:379 },
    { orderNumber:10148, orderDate:'2003-09-11', requiredDate:'2003-09-21', shippedDate:'2003-09-15', status:'Shipped', customerNumber:276 },
    { orderNumber:10149, orderDate:'2003-09-12', requiredDate:'2003-09-18', shippedDate:'2003-09-17', status:'Shipped', customerNumber:487 },
    { orderNumber:10150, orderDate:'2003-09-19', requiredDate:'2003-09-27', shippedDate:'2003-09-21', status:'Shipped', customerNumber:148 },
    { orderNumber:10160, orderDate:'2003-10-11', requiredDate:'2003-10-17', shippedDate:'2003-10-17', status:'Shipped', customerNumber:114 },
    { orderNumber:10161, orderDate:'2003-10-17', requiredDate:'2003-10-25', shippedDate:'2003-10-20', status:'Shipped', customerNumber:167 },
    { orderNumber:10162, orderDate:'2003-10-18', requiredDate:'2003-10-26', shippedDate:'2003-10-19', status:'Shipped', customerNumber:321 },
    { orderNumber:10163, orderDate:'2003-10-20', requiredDate:'2003-10-27', shippedDate:'2003-10-24', status:'Shipped', customerNumber:424 },
    { orderNumber:10164, orderDate:'2003-10-21', requiredDate:'2003-10-30', shippedDate:'2003-10-23', status:'Shipped', customerNumber:452 },
    { orderNumber:10165, orderDate:'2003-10-22', requiredDate:'2003-10-31', shippedDate:'2003-12-26', status:'Shipped', customerNumber:148 },
    { orderNumber:10166, orderDate:'2003-10-21', requiredDate:'2003-10-30', shippedDate:'2003-10-27', status:'Shipped', customerNumber:462 },
    { orderNumber:10167, orderDate:'2003-10-23', requiredDate:'2003-10-30', shippedDate:'2003-10-29', status:'Cancelled', customerNumber:448 },
    { orderNumber:10168, orderDate:'2003-10-28', requiredDate:'2003-11-03', shippedDate:'2003-11-01', status:'Shipped', customerNumber:161 },
    { orderNumber:10169, orderDate:'2003-11-04', requiredDate:'2003-11-14', shippedDate:'2003-11-09', status:'Shipped', customerNumber:276 },
    { orderNumber:10170, orderDate:'2003-11-04', requiredDate:'2003-11-12', shippedDate:'2003-11-07', status:'Shipped', customerNumber:452 },
    { orderNumber:10171, orderDate:'2003-11-05', requiredDate:'2003-11-13', shippedDate:'2003-11-07', status:'Shipped', customerNumber:233 },
    { orderNumber:10172, orderDate:'2003-11-05', requiredDate:'2003-11-14', shippedDate:'2003-11-11', status:'Shipped', customerNumber:175 },
    { orderNumber:10173, orderDate:'2003-11-05', requiredDate:'2003-11-15', shippedDate:'2003-11-09', status:'Shipped', customerNumber:278 },
    { orderNumber:10174, orderDate:'2003-11-06', requiredDate:'2003-11-15', shippedDate:'2003-11-10', status:'Shipped', customerNumber:177 },
    { orderNumber:10175, orderDate:'2003-11-06', requiredDate:'2003-11-14', shippedDate:'2003-11-09', status:'Shipped', customerNumber:406 },
    { orderNumber:10176, orderDate:'2003-11-06', requiredDate:'2003-11-15', shippedDate:'2003-11-12', status:'Shipped', customerNumber:171 },
    { orderNumber:10177, orderDate:'2003-11-07', requiredDate:'2003-11-17', shippedDate:'2003-11-12', status:'Shipped', customerNumber:357 },
    { orderNumber:10178, orderDate:'2003-11-08', requiredDate:'2003-11-16', shippedDate:'2003-11-10', status:'Shipped', customerNumber:141 },
    { orderNumber:10179, orderDate:'2003-11-11', requiredDate:'2003-11-17', shippedDate:'2003-11-13', status:'Cancelled', customerNumber:496 },
    { orderNumber:10180, orderDate:'2003-11-11', requiredDate:'2003-11-19', shippedDate:'2003-11-14', status:'Shipped', customerNumber:286 },
    { orderNumber:10181, orderDate:'2003-11-12', requiredDate:'2003-11-19', shippedDate:'2003-11-15', status:'Shipped', customerNumber:344 },
    { orderNumber:10182, orderDate:'2003-11-12', requiredDate:'2003-11-18', shippedDate:'2003-11-14', status:'Shipped', customerNumber:124 },
    { orderNumber:10183, orderDate:'2003-11-13', requiredDate:'2003-11-22', shippedDate:'2003-11-15', status:'Shipped', customerNumber:339 },
    { orderNumber:10184, orderDate:'2003-11-14', requiredDate:'2003-11-22', shippedDate:'2003-11-17', status:'Shipped', customerNumber:484 },
    { orderNumber:10185, orderDate:'2003-11-14', requiredDate:'2003-11-21', shippedDate:'2003-11-20', status:'Shipped', customerNumber:320 },
    { orderNumber:10200, orderDate:'2004-01-05', requiredDate:'2004-01-12', shippedDate:'2004-01-09', status:'Shipped', customerNumber:141 },
    { orderNumber:10201, orderDate:'2004-01-09', requiredDate:'2004-01-15', shippedDate:'2004-01-11', status:'Shipped', customerNumber:124 },
    { orderNumber:10202, orderDate:'2004-01-20', requiredDate:'2004-01-26', shippedDate:'2004-01-22', status:'Shipped', customerNumber:114 },
    { orderNumber:10203, orderDate:'2004-01-22', requiredDate:'2004-01-30', shippedDate:'2004-01-27', status:'Shipped', customerNumber:186 },
    { orderNumber:10204, orderDate:'2004-02-02', requiredDate:'2004-02-08', shippedDate:'2004-02-04', status:'Shipped', customerNumber:151 },
    { orderNumber:10205, orderDate:'2004-02-11', requiredDate:'2004-02-20', shippedDate:'2004-02-16', status:'Shipped', customerNumber:141 },
    { orderNumber:10206, orderDate:'2004-02-20', requiredDate:'2004-02-28', shippedDate:'2004-02-24', status:'Shipped', customerNumber:131 },
    { orderNumber:10207, orderDate:'2004-03-01', requiredDate:'2004-03-10', shippedDate:'2004-03-04', status:'Shipped', customerNumber:121 },
    { orderNumber:10208, orderDate:'2004-03-12', requiredDate:'2004-03-22', shippedDate:'2004-03-15', status:'Shipped', customerNumber:145 },
    { orderNumber:10209, orderDate:'2004-03-22', requiredDate:'2004-03-30', shippedDate:'2004-03-25', status:'Shipped', customerNumber:124 },
    { orderNumber:10210, orderDate:'2004-04-05', requiredDate:'2004-04-14', shippedDate:'2004-04-09', status:'Shipped', customerNumber:166 },
    { orderNumber:10211, orderDate:'2004-04-15', requiredDate:'2004-04-25', shippedDate:'2004-04-18', status:'Shipped', customerNumber:167 },
    { orderNumber:10212, orderDate:'2004-04-26', requiredDate:'2004-05-04', shippedDate:'2004-04-29', status:'Shipped', customerNumber:141 },
    { orderNumber:10213, orderDate:'2004-05-03', requiredDate:'2004-05-12', shippedDate:'2004-05-06', status:'Shipped', customerNumber:114 },
    { orderNumber:10214, orderDate:'2004-05-10', requiredDate:'2004-05-17', shippedDate:'2004-05-12', status:'Shipped', customerNumber:172 },
    { orderNumber:10215, orderDate:'2004-05-15', requiredDate:'2004-05-23', shippedDate:'2004-05-19', status:'Shipped', customerNumber:124 },
    { orderNumber:10216, orderDate:'2004-05-20', requiredDate:'2004-05-27', shippedDate:'2004-05-24', status:'Shipped', customerNumber:148 },
    { orderNumber:10217, orderDate:'2004-06-01', requiredDate:'2004-06-10', shippedDate:'2004-06-04', status:'Shipped', customerNumber:131 },
    { orderNumber:10218, orderDate:'2004-06-10', requiredDate:'2004-06-18', shippedDate:'2004-06-14', status:'Shipped', customerNumber:151 },
    { orderNumber:10219, orderDate:'2004-06-20', requiredDate:'2004-06-28', shippedDate:'2004-06-23', status:'Shipped', customerNumber:112 },
    { orderNumber:10220, orderDate:'2004-07-01', requiredDate:'2004-07-10', shippedDate:'2004-07-05', status:'Shipped', customerNumber:141 },
    { orderNumber:10221, orderDate:'2004-07-05', requiredDate:'2004-07-14', shippedDate:'2004-07-08', status:'Shipped', customerNumber:186 },
    { orderNumber:10222, orderDate:'2004-07-15', requiredDate:'2004-07-24', shippedDate:'2004-07-18', status:'Shipped', customerNumber:114 },
    { orderNumber:10223, orderDate:'2004-08-01', requiredDate:'2004-08-10', shippedDate:'2004-08-05', status:'Shipped', customerNumber:124 },
    { orderNumber:10224, orderDate:'2004-08-15', requiredDate:'2004-08-24', shippedDate:'2004-08-18', status:'Shipped', customerNumber:121 },
    { orderNumber:10225, orderDate:'2004-09-01', requiredDate:'2004-09-10', shippedDate:'2004-09-05', status:'Shipped', customerNumber:141 },
    { orderNumber:10226, orderDate:'2004-09-15', requiredDate:'2004-09-24', shippedDate:'2004-09-18', status:'Shipped', customerNumber:145 },
    { orderNumber:10227, orderDate:'2004-10-01', requiredDate:'2004-10-10', shippedDate:'2004-10-05', status:'Shipped', customerNumber:146 },
    { orderNumber:10228, orderDate:'2004-10-15', requiredDate:'2004-10-24', shippedDate:'2004-10-18', status:'Shipped', customerNumber:173 },
    { orderNumber:10229, orderDate:'2004-11-01', requiredDate:'2004-11-10', shippedDate:'2004-11-04', status:'Shipped', customerNumber:112 },
    { orderNumber:10230, orderDate:'2004-11-15', requiredDate:'2004-11-24', shippedDate:'2004-11-18', status:'Shipped', customerNumber:128 },
    { orderNumber:10231, orderDate:'2004-12-01', requiredDate:'2004-12-10', shippedDate:'2004-12-04', status:'Shipped', customerNumber:114 },
    { orderNumber:10232, orderDate:'2004-12-15', requiredDate:'2004-12-22', shippedDate:'2004-12-18', status:'Shipped', customerNumber:141 },
    { orderNumber:10233, orderDate:'2005-01-10', requiredDate:'2005-01-18', shippedDate:'2005-01-13', status:'Shipped', customerNumber:124 },
    { orderNumber:10234, orderDate:'2005-01-20', requiredDate:'2005-01-28', shippedDate:'2005-01-22', status:'Shipped', customerNumber:186 },
    { orderNumber:10235, orderDate:'2005-02-05', requiredDate:'2005-02-14', shippedDate:'2005-02-08', status:'Shipped', customerNumber:131 },
    { orderNumber:10236, orderDate:'2005-02-15', requiredDate:'2005-02-22', shippedDate:'2005-02-19', status:'Shipped', customerNumber:141 },
    { orderNumber:10237, orderDate:'2005-03-05', requiredDate:'2005-03-12', shippedDate:'2005-03-08', status:'Shipped', customerNumber:112 },
    { orderNumber:10238, orderDate:'2005-03-15', requiredDate:'2005-03-24', shippedDate:'2005-03-18', status:'Shipped', customerNumber:145 },
    { orderNumber:10239, orderDate:'2005-04-01', requiredDate:'2005-04-10', shippedDate:'2005-04-05', status:'Shipped', customerNumber:114 },
    { orderNumber:10240, orderDate:'2005-04-20', requiredDate:'2005-04-28', shippedDate:'2005-04-24', status:'Shipped', customerNumber:141 },
    { orderNumber:10241, orderDate:'2005-05-10', requiredDate:'2005-05-18', shippedDate:'2005-05-12', status:'Shipped', customerNumber:124 },
  ];

  // Fix: add missing customers referenced by orders
  const extraCustomers = [
    { customerNumber:205, customerName:'Toys4GrownUps.com',         contactFirstName:'Larry',   contactLastName:'Tsai',      phone:'6265557265', city:'Pasadena',     country:'USA',       creditLimit:90700 },
    { customerNumber:216, customerName:'Enaco Distributors',        contactFirstName:'Eduardo',contactLastName:'Saavedra', phone:'(93) 203 4555',city:'Barcelona',   country:'Spain',     creditLimit:60300 },
    { customerNumber:233, customerName:'QuickStop',                 contactFirstName:'Horst',  contactLastName:'Kloss',    phone:'0372-555188', city:'Cunewalde',    country:'Germany',   creditLimit:0 },
    { customerNumber:242, customerName:'Alpha Cognac',              contactFirstName:'Daniel', contactLastName:'Da Silva', phone:'61.77.6555',  city:'Toulouse',     country:'France',    creditLimit:61100 },
    { customerNumber:250, customerName:'Lyon Souveniers',           contactFirstName:'Daniel', contactLastName:'Da Silva', phone:'61.77.6555',  city:'Paris',        country:'France',    creditLimit:68100 },
    { customerNumber:276, customerName:'Anna\'s Decorations, Ltd',  contactFirstName:'Anna',   contactLastName:'O\'Hara',  phone:'02 9936 8555',city:'North Sydney', country:'Australia', creditLimit:107800 },
    { customerNumber:278, customerName:'Rovelli Gifts',             contactFirstName:'Giovanni',contactLastName:'Rovelli', phone:'035-640555',  city:'Bergamo',      country:'Italy',     creditLimit:119600 },
    { customerNumber:282, customerName:'Souveniers And Things Co.', contactFirstName:'Thomas', contactLastName:'Smith',    phone:'+61 2 9495 8555',city:'Chatswood',  country:'Australia', creditLimit:93300 },
    { customerNumber:286, customerName:'Marta\'s Replicas Co.',     contactFirstName:'Marta',  contactLastName:'Hernandez',phone:'6175558555',  city:'Cambridge',    country:'USA',       creditLimit:123700 },
    { customerNumber:320, customerName:'Mini Creations Ltd.',       contactFirstName:'Valarie',contactLastName:'Thompson',phone:'(212) 555-1555',city:'NYC',          country:'USA',       creditLimit:94500 },
    { customerNumber:321, customerName:'Corporate Gift Ideas Co.',  contactFirstName:'Thomas', contactLastName:'Brown',    phone:'6505551386',  city:'San Francisco',country:'USA',       creditLimit:105000 },
    { customerNumber:323, customerName:'Down Under Souveniers',     contactFirstName:'Andy',   contactLastName:'Brown',    phone:'+64 9 312 5555',city:'Auckland',    country:'New Zealand',creditLimit:88000 },
    { customerNumber:324, customerName:'Stylish Desk Decors, Co.',  contactFirstName:'Wendy',  contactLastName:'Victorino',phone:'(171) 555-0297',city:'London',      country:'UK',        creditLimit:77900 },
    { customerNumber:334, customerName:'Suominen Souveniers',       contactFirstName:'Pirkko', contactLastName:'Koskitalo',phone:'+358 9 8045 555',city:'Espoo',      country:'Finland',   creditLimit:98800 },
    { customerNumber:339, customerName:'Classic Gift Ideas, Inc',   contactFirstName:'Brian',  contactLastName:'Chandler', phone:'2155554369',  city:'Philadelphia', country:'USA',       creditLimit:81100 },
    { customerNumber:344, customerName:'CAF Imports',               contactFirstName:'Peggy',  contactLastName:'Senger',   phone:'+34 913 728 555',city:'Madrid',    country:'Spain',     creditLimit:59600 },
    { customerNumber:350, customerName:'Marseille Mini Autos',      contactFirstName:'Jean',   contactLastName:'Citeaux',  phone:'91.24.4555',  city:'Marseille',    country:'France',    creditLimit:65000 },
    { customerNumber:353, customerName:'Reims Collectables',        contactFirstName:'Paul',   contactLastName:'Henriot',  phone:'26.47.1555',  city:'Reims',        country:'France',    creditLimit:81100 },
    { customerNumber:357, customerName:'GiftsForHim.com',           contactFirstName:'Mike',   contactLastName:'Saunders', phone:'6175557555',  city:'Glendale',     country:'USA',       creditLimit:77700 },
    { customerNumber:363, customerName:'Online Diecast Creations Co.',contactFirstName:'Valarie',contactLastName:'Franco',phone:'6175559555',  city:'Nashua',       country:'USA',       creditLimit:114200 },
    { customerNumber:379, customerName:'Collectables For Less Inc.',contactFirstName:'Peter',  contactLastName:'Nelson',   phone:'6175558555',  city:'Brickhaven',   country:'USA',       creditLimit:70700 },
    { customerNumber:381, customerName:'Royale Belge',              contactFirstName:'Pascale',contactLastName:'Cartrain', phone:'(071) 23 67 2555',city:'Charleroi',country:'Belgium',   creditLimit:23500 },
    { customerNumber:382, customerName:'Salzburg Collectables',     contactFirstName:'Georg',  contactLastName:'Pipps',    phone:'6562-9555',   city:'Salzburg',     country:'Austria',   creditLimit:71700 },
    { customerNumber:406, customerName:'Auto Canal+ Petit',         contactFirstName:'Dominique',contactLastName:'Lefebvre',phone:'(1) 47.55.6555',city:'Paris',     country:'France',    creditLimit:95000 },
    { customerNumber:424, customerName:'Classic Legends Inc.',      contactFirstName:'Mario',  contactLastName:'Oscars',   phone:'2125558493',  city:'NYC',          country:'USA',       creditLimit:67500 },
    { customerNumber:447, customerName:'Gift Ideas Corp.',          contactFirstName:'Renate', contactLastName:'Messner',  phone:'(089) 6547555',city:'Stuttgart',   country:'Germany',   creditLimit:49700 },
    { customerNumber:448, customerName:'Scandinavian Gift Ideas',   contactFirstName:'Jonas',  contactLastName:'Bergulfsen',phone:'0695-34 6555',city:'Bräcke',      country:'Sweden',    creditLimit:116400 },
    { customerNumber:452, customerName:'Mini Auto Werke',           contactFirstName:'Werner', contactLastName:'Mendel',   phone:'7675-3555',   city:'Graz',         country:'Austria',   creditLimit:45300 },
    { customerNumber:458, customerName:'Corrida Auto Replicas, Ltd',contactFirstName:'Lino',   contactLastName:'Rodriguez',phone:'(91) 555 22 82',city:'Madrid',     country:'Spain',     creditLimit:104600 },
    { customerNumber:462, customerName:'FunGiftIdeas.com',          contactFirstName:'Dorothy',contactLastName:'Young',    phone:'5765559555',  city:'Reggio Emilia',country:'Italy',     creditLimit:85800 },
    { customerNumber:484, customerName:'Iberia Gift Imports, Corp.',contactFirstName:'José Pedro',contactLastName:'Roel', phone:'(95) 555 82 82',city:'Sevilla',    country:'Spain',     creditLimit:65700 },
    { customerNumber:487, customerName:'Signal Collectibles Ltd.',  contactFirstName:'Taylor', contactLastName:'Sue',      phone:'4155554312',  city:'Brisbane',     country:'Australia', creditLimit:60300 },
    { customerNumber:496, customerName:'Kelly\'s Gift Shop',        contactFirstName:'Snowden',contactLastName:'Tony',     phone:'+64 9 5765556',city:'Auckland',    country:'New Zealand',creditLimit:110000 },
  ];
  await Customer.bulkCreate(extraCustomers);
  await Order.bulkCreate(ordersData);

  // ===== Order Details (generate realistic data) =====
  const productCodes = products.map(p => p.productCode);
  const details = [];
  let detailId = 1;
  for (const order of ordersData) {
    const numItems = 2 + Math.floor(Math.random() * 4);
    const usedProducts = new Set();
    for (let i = 0; i < numItems; i++) {
      let pc;
      do { pc = productCodes[Math.floor(Math.random() * productCodes.length)]; } while (usedProducts.has(pc));
      usedProducts.add(pc);
      const prod = products.find(p => p.productCode === pc);
      const qty = 10 + Math.floor(Math.random() * 50);
      const price = +(prod.MSRP * (0.6 + Math.random() * 0.35)).toFixed(2);
      details.push({
        id: detailId++,
        orderNumber: order.orderNumber,
        productCode: pc,
        quantityOrdered: qty,
        priceEach: price,
        orderLineNumber: i + 1,
      });
    }
  }
  await OrderDetail.bulkCreate(details);

  // ===== Payments =====
  const allCustomerNumbers = [...new Set(ordersData.map(o => o.customerNumber))];
  const payments = [];
  let payId = 1;
  for (const cn of allCustomerNumbers) {
    const customerOrders = ordersData.filter(o => o.customerNumber === cn);
    for (const ord of customerOrders) {
      const orderDetails = details.filter(d => d.orderNumber === ord.orderNumber);
      const total = orderDetails.reduce((s, d) => s + d.quantityOrdered * d.priceEach, 0);
      payments.push({
        id: payId++,
        customerNumber: cn,
        checkNumber: `HQ${336100 + payId}`,
        paymentDate: ord.orderDate,
        amount: +total.toFixed(2),
      });
    }
  }
  await Payment.bulkCreate(payments);

  console.log('✅ Database seeded successfully!');
  console.log(`   Products: ${products.length}`);
  console.log(`   Customers: ${customers.length + extraCustomers.length}`);
  console.log(`   Orders: ${ordersData.length}`);
  console.log(`   OrderDetails: ${details.length}`);
  console.log(`   Payments: ${payments.length}`);
}

seed().catch(console.error);
