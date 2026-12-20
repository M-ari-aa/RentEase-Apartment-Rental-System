const express = require('express');
const router = express.Router();

const {
    createRequest,
    getMyPropertyRequests
} = require('../controllers/requestController');

const {
    protect,
    allowRoles
} = require('../middleware/authMiddleware');

router.post('/', protect, allowRoles('Tenant'), createRequest);

router.get('/my-properties', protect, allowRoles('Landlord'), getMyPropertyRequests);

module.exports = router;