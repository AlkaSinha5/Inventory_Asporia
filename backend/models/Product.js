const mongoose = require('mongoose');


const ProductSchema = new mongoose.Schema({
title: { type: String, required: true },
description: { type: String },
price: { type: Number, required: true },
category: { type: String },
brand: { type: String },
thumbnail: { type: String },
stock: { type: Number, default: 0 },
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });


module.exports = mongoose.model('Product', ProductSchema);