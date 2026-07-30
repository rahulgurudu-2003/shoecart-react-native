export interface ShoeFormErrors {
  brand?: string;
  model?: string;
  price?: string;
  stock?: string;
  sizes?: string;
}

export const validateShoeForm = (values: {
  brand: string;
  model: string;
  price: string;
  stock: string;
  sizes: number[];
}): ShoeFormErrors => {
  const errors: ShoeFormErrors = {};

  if (!values.brand.trim()) {
    errors.brand = 'Brand name is required';
  }

  if (!values.model.trim()) {
    errors.model = 'Model name is required';
  }

  const priceNum = parseFloat(values.price);
  if (!values.price || isNaN(priceNum) || priceNum <= 0) {
    errors.price = 'Price must be a valid positive number';
  }

  const stockNum = parseInt(values.stock, 10);
  if (!values.stock || isNaN(stockNum) || stockNum < 0) {
    errors.stock = 'Stock must be a non-negative integer';
  }

  if (!values.sizes || values.sizes.length === 0) {
    errors.sizes = 'Select at least one available shoe size';
  }

  return errors;
};
