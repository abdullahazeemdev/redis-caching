import express from "express";
import { addProduct, getallProducts,updateProducts } from "../controller/productController.js";

const productRoutes = express.Router()

productRoutes.post("/" , addProduct)
productRoutes.get("/" , getallProducts)
productRoutes.put("/" , updateProducts)

export default productRoutes