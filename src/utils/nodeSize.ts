export const getNodeRadius = (price: number): number => {
  if (price === 0) return 40;
  const minRadius = 20;
  const maxRadius = 50;
  const minPrice = 100;
  const maxPrice = 3500;
  const normalized = Math.min(Math.max((price - minPrice) / (maxPrice - minPrice), 0), 1);
  return minRadius + normalized * (maxRadius - minRadius);
};

export const getPriceLevel = (price: number): string => {
  if (price === 0) return '芯片组';
  if (price < 500) return '¥0-499';
  if (price < 1000) return '¥500-999';
  if (price < 2000) return '¥1000-1999';
  if (price < 3000) return '¥2000-2999';
  return '¥3000+';
};
