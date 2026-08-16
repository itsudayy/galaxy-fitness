import Product from "../models/Product.js";

export async function getProducts(req, res, next) {
  try {
    const { category, minPrice, maxPrice } = req.query;
    const query = { active: true };

    if (category) query.category = category;

    const min = Number(minPrice);
    const max = Number(maxPrice);
    if (Number.isFinite(min) || Number.isFinite(max)) {
      query.price = {};
      if (Number.isFinite(min)) query.price.$gte = min;
      if (Number.isFinite(max)) query.price.$lte = max;
    }

    const products = await Product.find(query).sort({ order: 1 });
    res.json(products);
  } catch (err) {
    next(err);
  }
}
