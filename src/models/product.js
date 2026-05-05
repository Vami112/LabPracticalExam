const mongoose = require ("mongoose");
const productSchema = new mongoose.Schema({
    "name":String,
    "price":Number,
    "instock":Boolean

});
module.exports=mongoose.model("product",productSchema);

