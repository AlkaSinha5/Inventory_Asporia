const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getProducts, createProduct, updateProduct, deleteProduct, getProductById } = require('../controllers/Product');
const upload = require('../middleware/uploads');



router.get('/', auth, getProducts);
router.post("/", auth, upload.single("thumbnail"), createProduct);
router.get('/:id', auth, getProductById);
router.put("/:id",auth, upload.single("thumbnail"), updateProduct);
router.delete('/:id', auth, deleteProduct);

module.exports = router;
