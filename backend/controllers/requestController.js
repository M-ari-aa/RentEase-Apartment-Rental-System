const RentalRequest = require('../models/RentalRequest');
const Property = require('../models/Property');

const createRequest = async (req, res) => {
    try {
        const { propertyId } = req.body;

        if (!propertyId) {
            return res.status(400).json({
                message: 'Property ID is required'
            });
        }

        const property = await Property.findById(propertyId);

        if (!property) {
            return res.status(404).json({
                message: 'Property not found'
            });
        }

        const existingRequest = await RentalRequest.findOne({
            tenant: req.user.id,
            property: propertyId
        });

        if (existingRequest) {
            return res.status(400).json({
                message: 'You have already requested this property'
            });
        }

        const rentalRequest = await RentalRequest.create({
            tenant: req.user.id,
            property: propertyId
        });

        res.status(201).json({
            message: 'Rental request submitted successfully',
            rentalRequest
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error creating rental request',
            error: error.message
        });
    }
};

const getMyPropertyRequests = async (req, res) => {
    try {
        const properties = await Property.find({
            landlord: req.user.id
        });

        const propertyIds = properties.map(property => property._id);

        const requests = await RentalRequest.find({
            property: { $in: propertyIds },
            status: 'Pending'
        })
        .populate('tenant', 'name email')
        .populate('property', 'title location price');

        res.status(200).json(requests);

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching rental requests',
            error: error.message
        });
    }
};


module.exports = {
    createRequest,
    getMyPropertyRequests
};