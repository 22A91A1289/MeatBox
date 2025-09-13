// Utility functions for handling product images

export const getProductImage = (product) => {
  // If product has an image, use it
  if (product.image || product.image_url) {
    return product.image || product.image_url;
  }
  
  // Otherwise, use category-based default images with optimized URLs
  const categoryName = product.category_name || product.category;
  
  switch (categoryName) {
    case 'Chicken':
      return 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=400&fit=crop&crop=center';
    case 'Mutton':
      return 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop&crop=center';
    case 'Eggs':
      return 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop&crop=center';
    case 'Seafood':
      return 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=400&fit=crop&crop=center';
    case 'Offal':
      return 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center';
    default:
      return 'https://via.placeholder.com/400x400?text=Meat+Product';
  }
};

export const getProductImages = (product) => {
  const imageUrl = getProductImage(product);
  return [imageUrl, imageUrl, imageUrl]; // Return array for image carousel
};
