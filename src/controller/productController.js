import Product from "../module/productModel.js";
import { errRes, sucRes } from "../utils/response.js";

const addProduct = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    if (!title || !description || price === undefined) {
      return errRes(400, false, "all fields are required", res);
    }

    const product = new Product({ title, description, price });

    await product.save();

    return sucRes(201, true, "product added successfully", res);
  } catch (error) {
    return errRes(400, false, error.message, res);
  }
};

const getallProducts = async (req, res) => {
  try {
    const products = await Product.find();

    return sucRes(200, true, "Products fetched successfully", products, res);
  } catch (error) {
    return errRes(500, false, error.message, res);
  }
};

export { getallProducts, addProduct };
