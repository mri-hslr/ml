const mongoose=require('mongoose');
const imageschema=new mongoose.Schema({
    name:String,
    url:String
})
const Image=mongoose.model('Image',imageschema);
module.exports={Image};