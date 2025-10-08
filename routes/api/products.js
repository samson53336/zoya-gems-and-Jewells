import express from 'express';
const router = express.Router();
import { getProducts, addProduct } from '../../controllers/productController.js';

router.get('/', getProducts);
router.post('/', addProduct);

export default router;
