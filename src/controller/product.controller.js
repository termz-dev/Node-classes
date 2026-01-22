const ProductModel = require("../model/products")

const products = [
  { id: 1, name: "Product 1", description: "Description 1" },
  { id: 2, name: "Product 2", description: "Description 2" },
  { id: 3, name: "Product 3", description: "Description 3" },
];

async function getAllProducts(req, res) {
  try {
    const products = await ProductModel.find();
    res.json({products})
  } catch (error) {
    res.status(500).json({message: "internal sever error"})
  }

}

async function createProduct(req, res) {
  try {
    const newProduct = await ProductModel.create(req.body);
    res.status(201).json(newProduct)
  } catch (error) {
    res.status(500).json({message: "internal sever error"})  
  }
}

async function updateProduct(req, res) {
  try {
    const product = await ProductModel.findByIdAndUpdate(req.params.id, req.body, {new: true });
    if(!product) {
    return res.status(404).json({mesage: "product not found" });
  } 
  res.status(200).json({ message: "server Error", error });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error})
  }
}

async function getSingleProduct(req, res) {

  try {
    const product = await ProductModel.findById(req.params.id);
    if(!product) {
    return res.status(404).json({mesage: "product not found" });
  } console.log(product)
  res.status(200).json(product);
  } catch (error) {
    res.status(500).json({message: "Server Error", error});
  }
}

async function deleteProduct(req, res) {
  try {
    const product = await ProductModel.findByIdAndDelete(req.params.id);
    if(!product) {
    return res.status(404).json({mesage: "product not found" });
  } return res.status(200).send("product deleted Succesfully");
} catch (error) {
  res.status(500).json({message: "Server Error", error });
}
}

//commit

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  getSingleProduct,
  deleteProduct
};
