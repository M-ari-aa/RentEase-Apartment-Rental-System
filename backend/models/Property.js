const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    landlord: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, { timestamps: true });

const Property = mongoose.model('Property', propertySchema);

module.exports = Property;