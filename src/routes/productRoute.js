import express from "express";
import { addProduct, getallProducts } from "../controller/productController.js";

const productRoutes = express.Router()

productRoutes.post("/" , addProduct)
productRoutes.get("/" , getallProducts)

export default productRoutes