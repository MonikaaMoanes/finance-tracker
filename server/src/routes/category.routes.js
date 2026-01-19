const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const categoryController = require('../controllers/category.controller');

// all category routes are protected
router.use(authMiddleware);

router.post('/', categoryController.createCategory);
router.get('/', categoryController.getCategories);
router.put('/:id', categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
