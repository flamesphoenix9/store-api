const Product = require("../models/product");

const getProducts = async (req, res) => {
    const { featured, company,name,sort, fields } = req.query;
    const queryObject = {};
    if (featured) {
        queryObject.featured = featured === "true" ? true : false;
    } 
    if (company) {
        queryObject.company = company
    }
    if (name) {
        queryObject.name = {$regex:name, $options:"i"}
    }
    // console.log(queryObject);
    let result= Product.find(queryObject);
    if (fields) {
        const fieldlist = fields.split(",").join(" ");
        result = result.select(fieldlist);
    }
    if (sort) {
        const sortList = sort.split(",").join(" ");
        // console.log(sortList);
        result = result.sort(sortList);
    }
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page-1) * limit
    
    result = result.skip(skip).limit(limit);
    const products = await result;
    res.status(200).json({ msg: products });
}

const getProductsStatic = async (req, res) => {
    const products = await Product.find({})
    res.status(200).json({ msg: products })
}

module.exports = { getProducts, getProductsStatic }