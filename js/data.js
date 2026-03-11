// ============================================================
// partnerHub — Central Mock Data Store
// ============================================================
const PH = {

  categories: ['Apparel','Electronics','Footwear','Accessories','Home Goods','Sporting Goods','Toys & Games','Beauty & Care','Stationery','Furniture'],

  productTypes: ['Finished Good','Raw Material','Consumable','Spare Part','Promotional'],

  uoms: ['PCS','BOX','CTN','SET','KG','MTR','LTR','PAR','PKT','ROL'],

  countries: ['United Arab Emirates','Saudi Arabia','Kuwait','Bahrain','Oman','Qatar'],

  regions: ['Downtown Dubai','Al Barsha','Deira','Bur Dubai','Jumeirah','Business Bay','Dubai Marina','Al Quoz','Mirdif','Silicon Oasis','Al Qusais','Karama'],

  orderStatuses: ['inprogress','allocated','ready_to_ship','dispatched','delivered'],

  stores: [
    { code:'DXB-001', name:'Dubai Mall Flagship', city:'Dubai', region:'Downtown Dubai' },
    { code:'DXB-002', name:'Mall of Emirates', city:'Dubai', region:'Al Barsha' },
    { code:'DXB-003', name:'Ibn Battuta Mall', city:'Dubai', region:'Jebel Ali' },
    { code:'DXB-004', name:'City Centre Deira', city:'Dubai', region:'Deira' },
    { code:'DXB-005', name:'BurJuman Centre', city:'Dubai', region:'Bur Dubai' },
    { code:'DXB-006', name:'Mirdif City Centre', city:'Dubai', region:'Mirdif' },
    { code:'DXB-007', name:'Dubai Festival City', city:'Dubai', region:'Festival City' },
    { code:'DXB-008', name:'Dragon Mart', city:'Dubai', region:'International City' },
  ],

  items: [
    { id:'ITM-001', sku:'APR-WHT-L-001', displayNo:'D-10001', shortDesc:'Classic White Polo', longDesc:'Premium cotton polo shirt with embroidered logo. Suitable for corporate gifting and promotional events. Machine washable.', productType:'Finished Good', specialPacking:'Yes', barcode:'6291041500213', sapCode:'SAP-10001', storeCode:'DXB-001', category:'Apparel', subCategory:'Polo Shirts', uom:'PCS', hsCode:'61051000', style:'Polo', weight:0.35, length:40, width:30, height:3, colorCode:'WHT', sizeCode:'L', sizeDesc:'Large (Chest 42")', stock:245, images:['https://picsum.photos/seed/polo1/400/400','https://picsum.photos/seed/polo2/400/400'] },
    { id:'ITM-002', sku:'FTW-BLK-42-001', displayNo:'D-10002', shortDesc:'Safety Work Boots', longDesc:'Steel-toe safety boots meeting UAE safety standards. Anti-slip sole, oil resistant. Suitable for warehouse and construction environments.', productType:'Finished Good', specialPacking:'No', barcode:'6291041500214', sapCode:'SAP-10002', storeCode:'DXB-002', category:'Footwear', subCategory:'Safety Boots', uom:'PAR', hsCode:'64011000', style:'Lace-Up', weight:1.2, length:32, width:14, height:15, colorCode:'BLK', sizeCode:'42', sizeDesc:'EU 42 / UK 8', stock:89, images:['https://picsum.photos/seed/boot1/400/400','https://picsum.photos/seed/boot2/400/400'] },
    { id:'ITM-003', sku:'ELC-USH-001', displayNo:'D-10003', shortDesc:'USB-C Hub 7-Port', longDesc:'Industrial-grade 7-port USB-C hub with HDMI output, SD card reader, and 100W PD charging. Aluminum housing for durability.', productType:'Electronics', specialPacking:'Yes', barcode:'6291041500215', sapCode:'SAP-10003', storeCode:'DXB-003', category:'Electronics', subCategory:'Peripherals', uom:'PCS', hsCode:'84717090', style:'Desktop', weight:0.18, length:12, width:5, height:2, colorCode:'SLV', sizeCode:'UNI', sizeDesc:'Universal', stock:156, images:['https://picsum.photos/seed/hub1/400/400'] },
    { id:'ITM-004', sku:'ACC-BAG-001', displayNo:'D-10004', shortDesc:'Executive Laptop Bag', longDesc:'Premium leather executive laptop bag with padded 15.6" compartment, organizer pockets, and luggage trolley strap. Corporate branding available.', productType:'Finished Good', specialPacking:'No', barcode:'6291041500216', sapCode:'SAP-10004', storeCode:'DXB-004', category:'Accessories', subCategory:'Bags', uom:'PCS', hsCode:'42021200', style:'Briefcase', weight:0.85, length:42, width:32, height:8, colorCode:'BRN', sizeCode:'15.6', sizeDesc:'Fits 15.6" Laptop', stock:67, images:['https://picsum.photos/seed/bag1/400/400','https://picsum.photos/seed/bag2/400/400'] },
    { id:'ITM-005', sku:'HMG-MUG-001', displayNo:'D-10005', shortDesc:'Ceramic Coffee Mug 350ml', longDesc:'Premium bone china coffee mug with full-colour sublimation print. Dishwasher safe. Ideal for corporate gifts and promotional merchandise.', productType:'Promotional', specialPacking:'Yes', barcode:'6291041500217', sapCode:'SAP-10005', storeCode:'DXB-005', category:'Home Goods', subCategory:'Drinkware', uom:'PCS', hsCode:'69120010', style:'Classic', weight:0.32, length:12, width:9, height:11, colorCode:'WHT', sizeCode:'350ML', sizeDesc:'350 Millilitres', stock:512, images:['https://picsum.photos/seed/mug1/400/400'] },
    { id:'ITM-006', sku:'SPT-BTL-001', displayNo:'D-10006', shortDesc:'Stainless Steel Water Bottle', longDesc:'Double-wall vacuum insulated stainless steel water bottle. Keeps beverages cold 24h or hot 12h. BPA free. 500ml capacity.', productType:'Promotional', specialPacking:'No', barcode:'6291041500218', sapCode:'SAP-10006', storeCode:'DXB-006', category:'Sporting Goods', subCategory:'Hydration', uom:'PCS', hsCode:'73239300', style:'Slim', weight:0.29, length:7, width:7, height:25, colorCode:'SLV', sizeCode:'500ML', sizeDesc:'500 Millilitres', stock:320, images:['https://picsum.photos/seed/bottle1/400/400'] },
    { id:'ITM-007', sku:'APR-JKT-M-001', displayNo:'D-10007', shortDesc:'Corporate Fleece Jacket', longDesc:'Premium anti-pill fleece jacket with full-zip front, two side pockets, and elasticated cuffs. Available in multiple colours with embroidery service.', productType:'Finished Good', specialPacking:'Yes', barcode:'6291041500219', sapCode:'SAP-10007', storeCode:'DXB-007', category:'Apparel', subCategory:'Jackets', uom:'PCS', hsCode:'61013000', style:'Full-Zip', weight:0.65, length:45, width:35, height:4, colorCode:'NVY', sizeCode:'M', sizeDesc:'Medium (Chest 38")', stock:143, images:['https://picsum.photos/seed/jacket1/400/400','https://picsum.photos/seed/jacket2/400/400'] },
    { id:'ITM-008', sku:'STN-NBK-001', displayNo:'D-10008', shortDesc:'Hardcover Notebook A5', longDesc:'Premium PU leather hardcover notebook, A5 size, 200 pages, dot-grid ruling. Elastic band closure, ribbon bookmark, expandable inner pocket.', productType:'Promotional', specialPacking:'No', barcode:'6291041500220', sapCode:'SAP-10008', storeCode:'DXB-008', category:'Stationery', subCategory:'Notebooks', uom:'PCS', hsCode:'48201000', style:'Hardcover', weight:0.42, length:21, width:14, height:2, colorCode:'BLK', sizeCode:'A5', sizeDesc:'A5 (148×210mm)', stock:780, images:['https://picsum.photos/seed/notebook1/400/400'] },
    { id:'ITM-009', sku:'ELC-PNK-001', displayNo:'D-10009', shortDesc:'Wireless Power Bank 20000mAh', longDesc:'Qi wireless charging power bank with 20000mAh capacity, dual USB-A + USB-C output, LED power indicator. Supports fast charging 18W PD.', productType:'Electronics', specialPacking:'Yes', barcode:'6291041500221', sapCode:'SAP-10009', storeCode:'DXB-001', category:'Electronics', subCategory:'Power', uom:'PCS', hsCode:'85076000', style:'Flat', weight:0.38, length:16, width:8, height:2, colorCode:'BLK', sizeCode:'UNI', sizeDesc:'Universal', stock:204, images:['https://picsum.photos/seed/powerbank1/400/400'] },
    { id:'ITM-010', sku:'ACC-PEN-001', displayNo:'D-10010', shortDesc:'Luxury Metal Ballpoint Pen', longDesc:'Twist-action ballpoint pen in brushed metal finish. Smooth oil-based ink. Gift-boxed. Perfect for executive gifts and brand promotions.', productType:'Promotional', specialPacking:'Yes', barcode:'6291041500222', sapCode:'SAP-10010', storeCode:'DXB-002', category:'Accessories', subCategory:'Writing Instruments', uom:'PCS', hsCode:'96081000', style:'Twist', weight:0.06, length:14, width:1, height:1, colorCode:'GLD', sizeCode:'UNI', sizeDesc:'Universal', stock:950, images:['https://picsum.photos/seed/pen1/400/400'] },
    { id:'ITM-011', sku:'FRN-CHR-001', displayNo:'D-10011', shortDesc:'Ergonomic Office Chair', longDesc:'Adjustable lumbar support, mesh backrest, 360° swivel, height-adjustable armrests. Supports up to 120kg. Assembly required.', productType:'Finished Good', specialPacking:'No', barcode:'6291041500223', sapCode:'SAP-10011', storeCode:'DXB-003', category:'Furniture', subCategory:'Seating', uom:'PCS', hsCode:'94013000', style:'Ergonomic', weight:14.5, length:65, width:65, height:120, colorCode:'BLK', sizeCode:'STD', sizeDesc:'Standard Size', stock:28, images:['https://picsum.photos/seed/chair1/400/400'] },
    { id:'ITM-012', sku:'BTY-KIT-001', displayNo:'D-10012', shortDesc:'Corporate Wellness Kit', longDesc:'Premium wellness gift set including hand sanitiser (100ml), moisturising lotion (75ml), lip balm SPF15, and drawstring pouch. Branded packaging available.', productType:'Promotional', specialPacking:'Yes', barcode:'6291041500224', sapCode:'SAP-10012', storeCode:'DXB-004', category:'Beauty & Care', subCategory:'Gift Sets', uom:'SET', hsCode:'33049990', style:'Gift Set', weight:0.45, length:20, width:12, height:8, colorCode:'WHT', sizeCode:'UNI', sizeDesc:'Universal', stock:175, images:['https://picsum.photos/seed/wellness1/400/400'] },
  ],

  addresses: [
    { id:'ADR-001', managerName:'Ahmed Al Rashid', email:'ahmed.rashid@partnerhub.ae', watcherEmail:'ops.dxb001@partnerhub.ae', storeName:'Dubai Mall Flagship', storeCode:'DXB-001', address:'Level 2, Fashion Avenue, Dubai Mall, Financial Centre Road', city:'Dubai', country:'United Arab Emirates', region:'Downtown Dubai', phone:'+971 4 234 5678' },
    { id:'ADR-002', managerName:'Fatima Al Zaabi', email:'fatima.zaabi@partnerhub.ae', watcherEmail:'ops.dxb002@partnerhub.ae', storeName:'Mall of Emirates', storeCode:'DXB-002', address:'Shop 214, Level 2, Mall of Emirates, Sheikh Zayed Road', city:'Dubai', country:'United Arab Emirates', region:'Al Barsha', phone:'+971 4 345 6789' },
    { id:'ADR-003', managerName:'Mohammed Hassan', email:'m.hassan@partnerhub.ae', watcherEmail:'ops.dxb003@partnerhub.ae', storeName:'Ibn Battuta Mall', storeCode:'DXB-003', address:'Ground Floor, Ibn Battuta Mall, Sheikh Zayed Road', city:'Dubai', country:'United Arab Emirates', region:'Jebel Ali', phone:'+971 4 456 7890' },
    { id:'ADR-004', managerName:'Sara Al Mansoori', email:'sara.mansoori@partnerhub.ae', watcherEmail:'ops.dxb004@partnerhub.ae', storeName:'City Centre Deira', storeCode:'DXB-004', address:'Shop 312, Level 3, City Centre Deira, Al Maktoum Road', city:'Dubai', country:'United Arab Emirates', region:'Deira', phone:'+971 4 567 8901' },
    { id:'ADR-005', managerName:'Khalid Al Shamsi', email:'khalid.shamsi@partnerhub.ae', watcherEmail:'ops.dxb005@partnerhub.ae', storeName:'BurJuman Centre', storeCode:'DXB-005', address:'Level 1, BurJuman Mall, Trade Centre Road', city:'Dubai', country:'United Arab Emirates', region:'Bur Dubai', phone:'+971 4 678 9012' },
    { id:'ADR-006', managerName:'Noor Al Amiri', email:'noor.amiri@partnerhub.ae', watcherEmail:'ops.dxb006@partnerhub.ae', storeName:'Mirdif City Centre', storeCode:'DXB-006', address:'Shop 115, Ground Floor, Mirdif City Centre, Mirdif', city:'Dubai', country:'United Arab Emirates', region:'Mirdif', phone:'+971 4 789 0123' },
    { id:'ADR-007', managerName:'Omar Al Falasi', email:'omar.falasi@partnerhub.ae', watcherEmail:'ops.dxb007@partnerhub.ae', storeName:'Dubai Festival City', storeCode:'DXB-007', address:'Level 2, Dubai Festival City Mall, Festival City', city:'Dubai', country:'United Arab Emirates', region:'Festival City', phone:'+971 4 890 1234' },
    { id:'ADR-008', managerName:'Hessa Al Nuaimi', email:'hessa.nuaimi@partnerhub.ae', watcherEmail:'ops.dxb008@partnerhub.ae', storeName:'Dragon Mart', storeCode:'DXB-008', address:'Block B, Dragon Mart 1, International City', city:'Dubai', country:'United Arab Emirates', region:'International City', phone:'+971 4 901 2345' },
  ],

  orders: [
    { id:'ORD-2024-001', status:'delivered', store:'DXB-001', storeName:'Dubai Mall Flagship', contactName:'Rania El-Sayed', contactPhone:'+971 55 123 4567', pickupDate:'2024-11-10', deliveryDate:'2024-11-12', orderType:'store_order', remarks:'Handle with care - fragile items', createdAt:'2024-11-08', items:[{id:'ITM-001',name:'Classic White Polo',qty:50,sku:'APR-WHT-L-001'},{id:'ITM-010',name:'Luxury Metal Ballpoint Pen',qty:50,sku:'ACC-PEN-001'}] },
    { id:'ORD-2024-002', status:'dispatched', store:'DXB-002', storeName:'Mall of Emirates', contactName:'James Carter', contactPhone:'+971 50 234 5678', pickupDate:'2024-11-14', deliveryDate:'2024-11-16', orderType:'pickup_order', remarks:'', createdAt:'2024-11-12', items:[{id:'ITM-003',name:'USB-C Hub 7-Port',qty:20,sku:'ELC-USH-001'},{id:'ITM-009',name:'Wireless Power Bank',qty:25,sku:'ELC-PNK-001'}] },
    { id:'ORD-2024-003', status:'ready_to_ship', store:'DXB-003', storeName:'Ibn Battuta Mall', contactName:'Layla Al-Khoury', contactPhone:'+971 52 345 6789', pickupDate:'2024-11-18', deliveryDate:'2024-11-20', orderType:'store_order', remarks:'Deliver to loading bay B', createdAt:'2024-11-15', items:[{id:'ITM-007',name:'Corporate Fleece Jacket',qty:30,sku:'APR-JKT-M-001'},{id:'ITM-008',name:'Hardcover Notebook A5',qty:100,sku:'STN-NBK-001'}] },
    { id:'ORD-2024-004', status:'allocated', store:'DXB-004', storeName:'City Centre Deira', contactName:'David Thompson', contactPhone:'+971 54 456 7890', pickupDate:'2024-11-22', deliveryDate:'2024-11-24', orderType:'store_order', remarks:'Priority order - VIP client', createdAt:'2024-11-18', items:[{id:'ITM-004',name:'Executive Laptop Bag',qty:15,sku:'ACC-BAG-001'},{id:'ITM-010',name:'Luxury Metal Ballpoint Pen',qty:15,sku:'ACC-PEN-001'}] },
    { id:'ORD-2024-005', status:'inprogress', store:'DXB-005', storeName:'BurJuman Centre', contactName:'Sarah Mitchell', contactPhone:'+971 56 567 8901', pickupDate:'2024-11-26', deliveryDate:'2024-11-28', orderType:'pickup_order', remarks:'', createdAt:'2024-11-20', items:[{id:'ITM-005',name:'Ceramic Coffee Mug',qty:200,sku:'HMG-MUG-001'},{id:'ITM-012',name:'Corporate Wellness Kit',qty:50,sku:'BTY-KIT-001'}] },
    { id:'ORD-2024-006', status:'inprogress', store:'DXB-006', storeName:'Mirdif City Centre', contactName:'Hassan Al-Mutawa', contactPhone:'+971 58 678 9012', pickupDate:'2024-11-28', deliveryDate:'2024-11-30', orderType:'store_order', remarks:'New store opening merchandise', createdAt:'2024-11-22', items:[{id:'ITM-001',name:'Classic White Polo',qty:80,sku:'APR-WHT-L-001'},{id:'ITM-006',name:'Stainless Steel Water Bottle',qty:80,sku:'SPT-BTL-001'}] },
    { id:'ORD-2024-007', status:'allocated', store:'DXB-007', storeName:'Dubai Festival City', contactName:'Emma Rodriguez', contactPhone:'+971 50 789 0123', pickupDate:'2024-12-02', deliveryDate:'2024-12-04', orderType:'store_order', remarks:'Brand event setup materials', createdAt:'2024-11-25', items:[{id:'ITM-002',name:'Safety Work Boots',qty:10,sku:'FTW-BLK-42-001'},{id:'ITM-011',name:'Ergonomic Office Chair',qty:5,sku:'FRN-CHR-001'}] },
    { id:'ORD-2024-008', status:'ready_to_ship', store:'DXB-008', storeName:'Dragon Mart', contactName:'Ali Al-Zahrawi', contactPhone:'+971 52 890 1234', pickupDate:'2024-12-05', deliveryDate:'2024-12-07', orderType:'pickup_order', remarks:'', createdAt:'2024-11-28', items:[{id:'ITM-008',name:'Hardcover Notebook A5',qty:500,sku:'STN-NBK-001'},{id:'ITM-005',name:'Ceramic Coffee Mug',qty:300,sku:'HMG-MUG-001'}] },
  ],

  cart: [],

  // Utility helpers
  getItemById: (id) => PH.items.find(i => i.id === id),
  getAddressById: (id) => PH.addresses.find(a => a.id === id),
  getAddressByCode: (code) => PH.addresses.find(a => a.storeCode === code),
  getOrderById: (id) => PH.orders.find(o => o.id === id),

  statusConfig: {
    inprogress:      { label:'In Progress',    cls:'status-inprogress',   icon:'bi-hourglass-split', color:'#F59E0B' },
    allocated:       { label:'Allocated',       cls:'status-allocated',    icon:'bi-check-circle',    color:'#6366F1' },
    ready_to_ship:   { label:'Ready to Ship',   cls:'status-ready',        icon:'bi-box-seam',        color:'#0EA5E9' },
    dispatched:      { label:'Dispatched',      cls:'status-dispatched',   icon:'bi-truck',           color:'#10B981' },
    delivered:       { label:'Delivered',       cls:'status-delivered',    icon:'bi-patch-check-fill',color:'#059669' },
  },

  nextOrderId: () => {
    const nums = PH.orders.map(o => parseInt(o.id.split('-')[2]));
    return 'ORD-2024-' + String(Math.max(...nums) + 1).padStart(3,'0');
  }
};
