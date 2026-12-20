const express = require('express');
const router = express.Router();

const {
    getProperties,
    addProperty
} = require('../controllers/propertyController');

const {
    protect,
    allowRoles
} = require('../middleware/authMiddleware');

router.get('/', getProperties);

router.post('/', protect, allowRoles('Landlord'), addProperty);

module.exports = router;