export const CROP_IMAGES = {
  'Tomato': 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80',
  'Maize': 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop&q=80',
  'Groundnut': 'https://images.unsplash.com/photo-1567892325624-95499292b3a0?w=600&auto=format&fit=crop&q=80',
  'Cotton': 'https://images.unsplash.com/photo-1594897030560-6927d6d7e2e5?w=600&auto=format&fit=crop&q=80',
  'Paddy (Rice)': 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=600&auto=format&fit=crop&q=80',
  'Paddy': 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=600&auto=format&fit=crop&q=80',
  'Red Chilli': 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600&auto=format&fit=crop&q=80',
  'Chilli': 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600&auto=format&fit=crop&q=80',
  'Onion': 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80',
  'Turmeric': 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80',
  'Soybean': 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&auto=format&fit=crop&q=80',
  'Bengal Gram (Chana)': 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=600&auto=format&fit=crop&q=80',
  'Sugarcane': 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=600&auto=format&fit=crop&q=80',
  'Mango (Banganapalli)': 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop&q=80',
  'default': 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&auto=format&fit=crop&q=80'
};

export const getCropImage = (cropName, customImage) => {
  if (customImage && typeof customImage === 'string' && customImage.startsWith('http')) {
    return customImage;
  }
  for (const [key, val] of Object.entries(CROP_IMAGES)) {
    if (cropName && cropName.toLowerCase().includes(key.toLowerCase())) {
      return val;
    }
  }
  return CROP_IMAGES[cropName] || CROP_IMAGES['default'];
};
