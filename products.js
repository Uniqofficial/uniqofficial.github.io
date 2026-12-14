// =====================================================================
//  UNIQ PRODUCTS  (yahan products badlo: naam, price, MRP, stock)
// =====================================================================
//  id        : chhota naam, bina space. Photo ka naam bhi yahi:  img/<id>.jpg
//  category  : trend | gadget | home | beauty | kids | fit | health | gift
//  name      : product ka naam
//  detail    : chhoti line (size, pack, colour)
//  price     : bechne ka price (Rs)
//  mrp       : MRP (price se zyada ho to "% off" dikhega; same rakho to nahi)
//  tag       : chhota label jaise 'Bestseller' (na chahiye to '' rakho)
//  trending  : true = "Trending" section mein bhi dikhega
//  inStock   : false = "Out of stock" dikhega, koi order nahi kar paayega
//
//  Naya product: kisi ek line ko copy karke neeche paste karo aur badlo.
//  Har line ke end mein comma ( , ) zaroor rakhna.
// =====================================================================
window.PRODUCTS = [
  { id: 'lamp', category: 'trend', name: 'Sunset projection lamp', detail: '1 unit · USB', price: 599, mrp: 899, tag: 'Uniq pick', trending: true, inStock: true },
  { id: 'strip', category: 'trend', name: 'RGB LED strip with remote', detail: '5 m · App + music sync', price: 349, mrp: 349, tag: 'Viral on reels', trending: true, inStock: true },
  { id: 'fan', category: 'trend', name: 'Bladeless neck fan', detail: '1 unit · 3 speeds', price: 549, mrp: 799, tag: '', trending: true, inStock: true },
  { id: 'buds', category: 'gadget', name: 'Wireless earbuds, 40h', detail: '1 pair · ENC mic', price: 899, mrp: 1499, tag: 'Bestseller', trending: true, inStock: true },
  { id: 'watch', category: 'gadget', name: 'Smart watch with calling', detail: '1.9-inch · 7-day battery', price: 1299, mrp: 1999, tag: '', trending: false, inStock: true },
  { id: 'power', category: 'gadget', name: '10000 mAh power bank', detail: 'Fast charging · Type-C', price: 699, mrp: 699, tag: '', trending: false, inStock: true },
  { id: 'chop', category: 'home', name: 'Pull-string veg chopper', detail: '500 ml · 3 blades', price: 199, mrp: 299, tag: 'Kitchen hit', trending: true, inStock: true },
  { id: 'spray', category: 'home', name: 'Oil spray bottle', detail: '200 ml · glass', price: 149, mrp: 149, tag: '', trending: false, inStock: true },
  { id: 'sensor', category: 'home', name: 'Motion sensor night light', detail: 'Rechargeable · pack of 2', price: 299, mrp: 449, tag: 'Back in stock', trending: false, inStock: true },
  { id: 'brush', category: 'beauty', name: 'Hair straightener brush', detail: 'Ceramic · 5 heat levels', price: 799, mrp: 1199, tag: '', trending: true, inStock: true },
  { id: 'roller', category: 'beauty', name: 'Ice face roller', detail: 'Stainless steel', price: 249, mrp: 249, tag: '', trending: false, inStock: true },
  { id: 'nail', category: 'beauty', name: 'Nail care kit', detail: '12 tools · travel case', price: 299, mrp: 399, tag: '', trending: false, inStock: true },
  { id: 'cube', category: 'kids', name: 'Speed cube 3x3', detail: 'Smooth turning · 6+ yrs', price: 150, mrp: 150, tag: '', trending: true, inStock: true },
  { id: 'tablet', category: 'kids', name: 'LCD drawing tablet', detail: '8.5-inch · 3+ yrs', price: 249, mrp: 399, tag: 'Kids love it', trending: false, inStock: true },
  { id: 'bubble', category: 'kids', name: 'Bubble gun with lights', detail: 'Battery operated', price: 299, mrp: 299, tag: '', trending: false, inStock: true },
  { id: 'mat', category: 'fit', name: 'Anti-slip yoga mat', detail: '6 mm · with strap', price: 499, mrp: 699, tag: 'New', trending: false, inStock: true },
  { id: 'rope', category: 'fit', name: 'Skipping rope, counter', detail: 'Adjustable · digital count', price: 199, mrp: 199, tag: '', trending: false, inStock: true },
  { id: 'shaker', category: 'fit', name: 'Protein shaker bottle', detail: '700 ml · BPA free', price: 179, mrp: 249, tag: '', trending: false, inStock: true },
  { id: 'pill', category: 'health', name: 'Weekly pill organiser', detail: '7 days · AM/PM', price: 149, mrp: 149, tag: '', trending: false, inStock: true },
  { id: 'massager', category: 'health', name: 'Electric neck massager', detail: 'Heat + 6 modes', price: 999, mrp: 1599, tag: 'Parents ke liye', trending: true, inStock: true },
  { id: 'scale', category: 'health', name: 'Digital weighing scale', detail: 'Glass top · up to 180 kg', price: 599, mrp: 899, tag: '', trending: false, inStock: true },
  { id: 'diary', category: 'gift', name: 'Aesthetic diary + pen set', detail: 'A5 · 200 pages', price: 260, mrp: 260, tag: '', trending: false, inStock: true },
  { id: 'organiser', category: 'gift', name: 'Desk organiser', detail: 'Wooden · 5 slots', price: 349, mrp: 499, tag: '', trending: false, inStock: true },
  { id: 'hamper', category: 'gift', name: 'Mini gift hamper', detail: 'For birthdays and festivals', price: 599, mrp: 599, tag: 'Gift ready', trending: false, inStock: true },
];
