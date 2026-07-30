import { Shoe } from './types';

export const INITIAL_SHOE_INVENTORY: Shoe[] = [
  {
    id: 'SHOE-001',
    brand: 'Nike',
    model: 'Technical Runner',
    price: 5999,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    imageUri: 'Technical-Runner.png',
    stock: 25,
    description: 'Engineered for high-performance track and street running. Features a lightweight, breathable mesh upper and dual-density foam midsoles for maximum responsive feedback.',
  },
  {
    id: 'SHOE-002',
    brand: 'Adidas',
    model: 'Modern Black Runner',
    price: 8999,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'Modern Black Runner.png',
    stock: 10,
    description: 'Sleek, minimalist design featuring responsive cushioning. The breathable knit upper conforms to your foot for a secure, adaptive fit, perfect for everyday running.',
  },
  {
    id: 'SHOE-003',
    brand: 'Timberland',
    model: 'Tan Leather Chelsea Boot',
    price: 6499,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'Tan-Leather-Chelsea-Boot.png',
    stock: 30,
    description: 'Crafted with premium water-resistant full-grain leather. Built with a robust rubber outsole and elastic side panels for a sophisticated yet rugged all-weather footwear option.',
  },
  {
    id: 'SHOE-004',
    brand: 'Puma',
    model: 'Chunky Retro Trainer',
    price: 4499,
    sizes: [6, 7, 8, 9, 10],
    imageUri: 'Chunky-Retro-Trainer.png',
    stock: 12,
    description: 'A bold throwback look inspired by 90s running styles. Constructed with a combination of suede and synthetic leather panels for comfort and a standout retro aesthetic.',
  },
  {
    id: 'SHOE-005',
    brand: 'Converse',
    model: 'Classic Red High-Top',
    price: 6999,
    sizes: [5, 6, 7, 8, 9, 10, 11],
    imageUri: 'Classic Red High-Top.png',
    stock: 15,
    description: 'The timeless silhouette that started it all. Features high-top canvas construction, contrast stitching, and the iconic star ankle patch on a durable vulcanized rubber sole.',
  },
  {
    id: 'SHOE-006',
    brand: 'Caterpillar',
    model: 'Black Work Boot',
    price: 7999,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'Black Work Boot.png',
    stock: 8,
    description: 'Heavy-duty industrial work boot designed for maximum durability. Built with Goodyear welt construction, steel toe protection, and a slip-resistant deep-lugged outsole.',
  },
  {
    id: 'SHOE-007',
    brand: 'Clarks',
    model: 'Brown Suede Desert Boot',
    price: 5499,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'Brown-Suede-Desert-Boot.png',
    stock: 14,
    description: 'The classic clean chukka style. Made with premium, soft suede leather and Clarks signature crepe rubber sole for ultimate natural underfoot cushioning and timeless style.',
  },
  {
    id: 'SHOE-008',
    brand: 'Vans',
    model: 'Canvas Low Top',
    price: 3999,
    sizes: [5, 6, 7, 8, 9, 10],
    imageUri: 'Canvas-Low-Top.png',
    stock: 22,
    description: 'An essential low-profile skate shoe. Features double-stitched canvas uppers, metal eyelets, padded collars, and the signature Vans waffle rubber outsole.',
  },
  {
    id: 'SHOE-009',
    brand: 'Jordan',
    model: 'High Top',
    price: 9999,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'High-Top.png',
    stock: 6,
    description: 'Premium athletic performance and cultural legacy. Constructed with support overlays, a padded collar, and Nike Air sole units in the heel for iconic comfort and grip.',
  },
  {
    id: 'SHOE-010',
    brand: 'Gucci',
    model: 'Red Leather High-Top Sneaker',
    price: 12999,
    sizes: [5, 6, 7, 8, 9, 10, 11],
    imageUri: 'Red Leather High-Top Sneaker.png',
    stock: 5,
    description: 'Luxury Italian craftsmanship meets high-end street fashion. Made from fine supple calfskin leather with polished hardware accents, signature stripe detailing, and comfortable rubber cupsoles.',
  },
  {
    id: 'SHOE-011',
    brand: 'Adidas',
    model: 'White Minimalist Sneaker',
    price: 4999,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    imageUri: 'White-Minimalist-Sneaker.png',
    stock: 18,
    description: 'Clean, crisp aesthetic designed for ultimate versatility. Features a smooth, easy-to-clean leather upper, low-top collar, and subtle branding for an everyday wardrobe essential.',
  },
  {
    id: 'SHOE-012',
    brand: 'Vans',
    model: 'Old Skool Classic Yellow',
    price: 4599,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 12,
    description: 'The legendary side stripe skate classic. Reimagined in a vibrant vintage yellow canvas and suede upper, with reinforced toe caps to withstand wear and tear.',
  },
  {
    id: 'SHOE-013',
    brand: 'Jordan',
    model: 'Air Jordan 1 Retro Low Red Black',
    price: 11999,
    sizes: [7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1726133731483-d4b8bcabeb43?q=80&w=1065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 8,
    description: 'The low-top edition of the legendary basketball shoe. Crafted with premium full-grain leather, bold contrast color blocking, and encapsulated Air-Sole cushioning.',
  },
  {
    id: 'SHOE-014',
    brand: 'Clarks',
    model: 'Oxford Leather Dress Shoe',
    price: 6499,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?q=80&w=1731&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 10,
    description: 'Sophisticated dress footwear for formal occasions. Features a polished premium leather upper, clean blind-eyelet lacing, and a cushioned OrthoLite footbed for comfort.',
  },
  {
    id: 'SHOE-015',
    brand: 'Nike',
    model: 'Air Pegasus Zoom',
    price: 7999,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1577106435819-4fd235a025db?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 15,
    description: 'A highly responsive running shoe built for daily mileage. Combines Nike React foam with a forefoot Zoom Air unit for a bouncy, energetic ride with every stride.',
  },
  {
    id: 'SHOE-016',
    brand: 'Puma',
    model: 'Suede Classic Platform',
    price: 5299,
    sizes: [6, 7, 8, 9, 10],
    imageUri: 'https://images.unsplash.com/photo-1616696038562-574c18066055?q=80&w=1540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 20,
    description: 'A fashionable twist on the iconic Puma Suede. Built with a rich suede upper, gold-foil branding, and a thick platform rubber outsole for added height and style.',
  },
  {
    id: 'SHOE-017',
    brand: 'Adidas',
    model: 'Ultraboost Cloud White',
    price: 9999,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'https://images.unsplash.com/photo-1631542204051-7927ce32b94e?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 12,
    description: 'High-performance athletic running shoe. Features a Primeknit upper made from recycled ocean plastics and a responsive Boost midsole for energy return.',
  },
  {
    id: 'SHOE-018',
    brand: 'New Balance',
    model: '990 Heritage Classic',
    price: 8499,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    imageUri: 'https://images.unsplash.com/photo-1747691875590-14db938e42d4?q=80&w=1065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 18,
    description: 'The gold standard in premium running and lifestyle shoes. Made with pigskin suede overlays, breathability mesh, and ENCAP midsole cushioning for ultimate support.',
  },
  {
    id: 'SHOE-019',
    brand: 'Reebok',
    model: 'Classic Retro Vintage',
    price: 4999,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1746206434527-b02438fc36af?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 25,
    description: 'A timeless silhouette with retro appeal. Crafted with soft garment leather uppers, EVA midsoles, and a durable rubber outsole for comfortable all-day wear.',
  },
  {
    id: 'SHOE-020',
    brand: 'Asics',
    model: 'Gel-Kayano Performance',
    price: 6799,
    sizes: [7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1602596532816-a5a81fd92c84?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 14,
    description: 'Premium stability shoe engineered for overpronation control. Equipped with FlyteFoam technology and rearfoot GEL technology cushioning to absorb impact.',
  },
  {
    id: 'SHOE-021',
    brand: 'Nike',
    model: 'Dunks Special Edition',
    price: 9499,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1656335362192-2bc9051b1824?q=80&w=995&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 8,
    description: 'An iconic court classic transformed for the streets. Features leather panels in a special-edition colorway, padded tongue, and supportive rubber cupsoles.',
  },
  {
    id: 'SHOE-022',
    brand: 'Vans',
    model: 'Checkerboard Slip-On Classic',
    price: 3799,
    sizes: [5, 6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1755194758286-a1f17c1fed17?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 22,
    description: 'The iconic canvas slip-on featuring the classic checkerboard print. Built with elastic side accents, padded collars, and signature waffle outsoles for laidback style.',
  },
];
export const AVAILABLE_SIZES = [5, 6, 7, 8, 9, 10, 11, 12];
export const DEFAULT_SHIPPING_ADDRESS = '1-2-908, Kukatpally, Hyderabad, Telangana 50018';

// Static asset mapping for local shoe images
export const getShoeImageSource = (imageUri: string | null) => {
  if (!imageUri) {
    return require('../../assets/icon.png');
  }

  // Fallback redirects from old cached Unsplash URLs or old JPG filenames
  let resolvedUri = imageUri;
  if (imageUri.includes('542291026-7eec264c27ff')) {
    resolvedUri = 'Technical-Runner.png';
  } else if (imageUri.includes('595950653106-6c9ebd614d3a')) {
    resolvedUri = 'White-Minimalist-Sneaker.png';
  } else if (imageUri.includes('582588678413-dbf45f4823e9')) {
    resolvedUri = 'Tan-Leather-Chelsea-Boot.png';
  } else if (imageUri.includes('539185441755-769473a23570')) {
    resolvedUri = 'Chunky-Retro-Trainer.png';
  } else if (imageUri.includes('1607522370275-f14206abe5d3')) {
    resolvedUri = 'Classic Red High-Top.png';
  } else if (imageUri === 'Performance Runner.jpg') {
    resolvedUri = 'Technical-Runner.png';
  } else if (imageUri === 'Classic White Sneaker.jpg') {
    resolvedUri = 'White-Minimalist-Sneaker.png';
  } else if (imageUri === 'Chelsea Boot.jpg') {
    resolvedUri = 'Tan-Leather-Chelsea-Boot.png';
  } else if (imageUri === 'Leather Loafer.jpg') {
    resolvedUri = 'Chunky-Retro-Trainer.png';
  } else if (imageUri === 'Red High-Top.jpg') {
    resolvedUri = 'Classic Red High-Top.png';
  }

  // Local assets mapping switch
  switch (resolvedUri) {
    case 'Black Work Boot.png':
      return require('../../assets/Black Work Boot.png');
    case 'Brown-Suede-Desert-Boot.png':
      return require('../../assets/Brown-Suede-Desert-Boot.png');
    case 'Canvas-Low-Top.png':
      return require('../../assets/Canvas-Low-Top.png');
    case 'Chunky-Retro-Trainer.png':
      return require('../../assets/Chunky-Retro-Trainer.png');
    case 'Classic Red High-Top.png':
      return require('../../assets/Classic Red High-Top.png');
    case 'High-Top.png':
      return require('../../assets/High-Top.png');
    case 'Modern Black Runner.png':
      return require('../../assets/Modern Black Runner.png');
    case 'Red Leather High-Top Sneaker.png':
      return require('../../assets/Red Leather High-Top Sneaker.png');
    case 'Tan-Leather-Chelsea-Boot.png':
      return require('../../assets/Tan-Leather-Chelsea-Boot.png');
    case 'Technical-Runner.png':
      return require('../../assets/Technical-Runner.png');
    case 'White-Minimalist-Sneaker.png':
      return require('../../assets/White-Minimalist-Sneaker.png');
    default:
      // Fallback for user custom photos or web URLs
      if (
        resolvedUri.startsWith('http') ||
        resolvedUri.startsWith('file://') ||
        resolvedUri.startsWith('content://') ||
        resolvedUri.startsWith('data:')
      ) {
        return { uri: resolvedUri };
      }
      return require('../../assets/icon.png');
  }
};
