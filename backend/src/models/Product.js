const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true 
  },
  category: {
    type: String,
    enum: ['légumes', 'fruits', 'céréales', 'produits_laitiers', 'viandes'],
    required: true
  },
  price: { 
    type: Number, 
    required: true,
    min: 0
  },
  unit: { 
    type: String, 
    enum: ['kg', 'unité', 'litre', 'pièce'], 
    required: true 
  },
  stock: { 
    type: Number, 
    required: true,
    min: 0
  },
  imageUrl: { 
    type: String,
    default: null
  },
  description: { 
    type: String,
    default: ''
  },
  farmerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    default: null
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: [{
    userId: mongoose.Schema.Types.ObjectId,
    comment: String,
    rating: Number,
    date: { type: Date, default: Date.now }
  }],
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);
