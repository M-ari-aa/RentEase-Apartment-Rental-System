const Property = require('../models/Property.js');

const getProperties = async (req, res) => {
    try {
        const properties = await Property.find()
            .populate('landlord', 'name email');

        res.status(200).json(properties);

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching properties',
            error: error.message
        });
    }
};

const addProperty = async (req, res) => {
    try {
        const { title, location, price } = req.body;

        if (!title || !location || price === undefined) {
            return res.status(400).json({
                message: 'Please fill all fields'
            });
        }

        const property = await Property.create({
            title,
            location,
            price,
            landlord: req.user.id
        });

        res.status(201).json({
            message: 'Property added successfully',
            property
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error adding property',
            error: error.message
        });
    }
};

module.exports = {
    getProperties,
    addProperty
};