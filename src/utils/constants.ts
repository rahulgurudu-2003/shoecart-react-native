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
  },
  {
    id: 'SHOE-002',
    brand: 'Adidas',
    model: 'Modern Black Runner',
    price: 8999,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'Modern Black Runner.png',
    stock: 10,
  },
  {
    id: 'SHOE-003',
    brand: 'Timberland',
    model: 'Tan Leather Chelsea Boot',
    price: 6499,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'Tan-Leather-Chelsea-Boot.png',
    stock: 30,
  },
  {
    id: 'SHOE-004',
    brand: 'Puma',
    model: 'Chunky Retro Trainer',
    price: 4499,
    sizes: [6, 7, 8, 9, 10],
    imageUri: 'Chunky-Retro-Trainer.png',
    stock: 12,
  },
  {
    id: 'SHOE-005',
    brand: 'Converse',
    model: 'Classic Red High-Top',
    price: 6999,
    sizes: [5, 6, 7, 8, 9, 10, 11],
    imageUri: 'Classic Red High-Top.png',
    stock: 15,
  },
  {
    id: 'SHOE-006',
    brand: 'Caterpillar',
    model: 'Black Work Boot',
    price: 7999,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'Black Work Boot.png',
    stock: 8,
  },
  {
    id: 'SHOE-007',
    brand: 'Clarks',
    model: 'Brown Suede Desert Boot',
    price: 5499,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'Brown-Suede-Desert-Boot.png',
    stock: 14,
  },
  {
    id: 'SHOE-008',
    brand: 'Vans',
    model: 'Canvas Low Top',
    price: 3999,
    sizes: [5, 6, 7, 8, 9, 10],
    imageUri: 'Canvas-Low-Top.png',
    stock: 22,
  },
  {
    id: 'SHOE-009',
    brand: 'Jordan',
    model: 'High Top',
    price: 9999,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'High-Top.png',
    stock: 6,
  },
  {
    id: 'SHOE-010',
    brand: 'Gucci',
    model: 'Red Leather High-Top Sneaker',
    price: 12999,
    sizes: [5, 6, 7, 8, 9, 10, 11],
    imageUri: 'Red Leather High-Top Sneaker.png',
    stock: 5,
  },
  {
    id: 'SHOE-011',
    brand: 'Adidas',
    model: 'White Minimalist Sneaker',
    price: 4999,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    imageUri: 'White-Minimalist-Sneaker.png',
    stock: 18,
  },
  {
    id: 'SHOE-012',
    brand: 'Vans',
    model: 'Old Skool Classic Yellow',
    price: 4599,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 12,
  },
  {
    id: 'SHOE-013',
    brand: 'Jordan',
    model: 'Air Jordan 1 Retro Low Red Black',
    price: 11999,
    sizes: [7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1726133731483-d4b8bcabeb43?q=80&w=1065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 8,
  },
  {
    id: 'SHOE-014',
    brand: 'Clarks',
    model: 'Oxford Leather Dress Shoe',
    price: 6499,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?q=80&w=1731&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 10,
  },
  {
    id: 'SHOE-015',
    brand: 'Nike',
    model: 'Air Pegasus Zoom',
    price: 7999,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1577106435819-4fd235a025db?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 15,
  },
  {
    id: 'SHOE-016',
    brand: 'Puma',
    model: 'Suede Classic Platform',
    price: 5299,
    sizes: [6, 7, 8, 9, 10],
    imageUri: 'https://images.unsplash.com/photo-1616696038562-574c18066055?q=80&w=1540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 20,
  },
  {
    id: 'SHOE-017',
    brand: 'Adidas',
    model: 'Ultraboost Cloud White',
    price: 9999,
    sizes: [7, 8, 9, 10, 11, 12],
    imageUri: 'https://images.unsplash.com/photo-1631542204051-7927ce32b94e?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 12,
  },
  {
    id: 'SHOE-018',
    brand: 'New Balance',
    model: '990 Heritage Classic',
    price: 8499,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    imageUri: 'https://images.unsplash.com/photo-1747691875590-14db938e42d4?q=80&w=1065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 18,
  },
  {
    id: 'SHOE-019',
    brand: 'Reebok',
    model: 'Classic Retro Vintage',
    price: 4999,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1746206434527-b02438fc36af?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 25,
  },
  {
    id: 'SHOE-020',
    brand: 'Asics',
    model: 'Gel-Kayano Performance',
    price: 6799,
    sizes: [7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1602596532816-a5a81fd92c84?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 14,
  },
  {
    id: 'SHOE-021',
    brand: 'Nike',
    model: 'Dunks Special Edition',
    price: 9499,
    sizes: [6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1656335362192-2bc9051b1824?q=80&w=995&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 8,
  },
  {
    id: 'SHOE-022',
    brand: 'Vans',
    model: 'Checkerboard Slip-On Classic',
    price: 3799,
    sizes: [5, 6, 7, 8, 9, 10, 11],
    imageUri: 'https://images.unsplash.com/photo-1755194758286-a1f17c1fed17?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stock: 22,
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
