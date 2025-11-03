import express from "express"
import {createShop,createProduct} from "../CONTROLLERS/shopAndProduct.js"

const router = express.Router()

router.post('/createshop', createShop)
router.post('/create_product/:shopId', createProduct)

export default router
 