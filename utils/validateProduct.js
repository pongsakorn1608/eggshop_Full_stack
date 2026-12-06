module.exports = function validateProduct(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const rawPrice = body.price;
  const rawStock = body.stock;
  const price = Number(rawPrice);
  const stock = Number(rawStock);
  const category = body.category === undefined ? 'ข้าวไข่ข้น' : body.category;
  const description = body.description === undefined ? '' : body.description;
  const imageUrl = body.imageUrl === undefined
    ? 'https://placehold.co/600x400/F59E0B/FFFFFF?text=Egg+Menu'
    : body.imageUrl;

  if (
    !name ||
    rawPrice === '' || rawPrice === null || !Number.isFinite(price) || price < 0 ||
    rawStock === '' || rawStock === null || !Number.isInteger(stock) || stock < 0 ||
    typeof category !== 'string' ||
    typeof description !== 'string' ||
    typeof imageUrl !== 'string'
  ) {
    return null;
  }

  return {
    name,
    category: category.trim(),
    price,
    stock,
    description: description.trim(),
    imageUrl: imageUrl.trim()
  };
};
