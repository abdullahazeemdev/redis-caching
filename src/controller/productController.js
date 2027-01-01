import client from "../config/redis.js";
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

    return sucRes(201, true, "product added successfully", product, res);
  } catch (error) {
    return errRes(400, false, error.message, res);
  }
};

const getallProducts = async (req, res) => {
  try {
    const cashekey = "product";

    const casheData = await client.get(cashekey);

    if (casheData) {
      console.log("cache hit");

      return sucRes(
        200,
        true,
        "Products fetched from cache",
        JSON.parse(casheData),
        res,
      );
    }

    console.log("cache miss");

    const products = await Product.find();

    await client.set(cashekey, JSON.stringify(products), {
      EX: 60,
    });

    return sucRes(200, true, "Products fetched successfully", products, res);
  } catch (error) {
    return errRes(500, false, error.message, res);
  }
};


const updateProducts = async (req, res) => {
  try {
    
    return sucRes(200, true, "Products update successfully", res);
  } catch (error) {
    return errRes(500, false, error.message, res);
  }
};

export { getallProducts, addProduct, updateProducts };
