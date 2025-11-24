const Product = require('../models/Product');



exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ createdBy: req.user.id });
    res.json(products);
  } catch (err) {
    next(err);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const productId = req.params.id;

    const product = await Product.findOne({
      _id: productId,
      createdBy: req.user.id,  
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};


exports.createProduct = async (req, res, next) => {
  try {
    const {
      title,
      description,
      price,
      category,
      brand,
      stock
    } = req.body;

    const thumbnail = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : null;

    const product = await Product.create({
      title,
      description,
      price,
      category,
      brand,
      thumbnail,
      stock,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (err) {
    next(err);
  }
};




exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

   
    const thumbnail = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : product.thumbnail; 

  
    product.title = req.body.title || product.title;
    product.description = req.body.description || product.description;
    product.price = req.body.price || product.price;
    product.category = req.body.category || product.category;
    product.brand = req.body.brand || product.brand;
    product.stock = req.body.stock || product.stock;
    product.thumbnail = thumbnail;

    await product.save();

    res.json({
      message: "Product updated successfully",
      product
    });

  } catch (err) {
    next(err);
  }
};



exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: 'Product not found' });

    if (product.createdBy.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });

    await product.deleteOne();

    res.json({ message: 'Product removed' });
  } catch (err) {
    next(err);
  }
};
