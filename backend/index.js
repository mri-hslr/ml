const express=require ('express')
const mongoose =require('mongoose');
const {Image}=require('./db');
const cors=require('cors')
const app=express();
app.use(express.json())
app.use(cors());
//mongodb connection
mongoose.connect('mongodb+srv://hslrsharmasingh:323112rm@cluster0.skwiapv.mongodb.net/animal_images')
.then(()=>console.log('connected with database'))
.catch((err)=>console.log('connection unsuccessful'))
//upload images to database
app.post('/upload',async function(req,res){
    const image=new Image({
        name:req.body.name,
        url:req.body.url
    })
    try{
        const newImage= await image.save()
        res.status(201).json(newImage)//why?
    }catch(err){
        console.log('image is not saved')
    }
})
//get all images from the database
app.get('/images', async function(req,res){
    try{
        const image= await Image.find();
        res.json(image);
    }catch(err){
        res.status(500).json({message:err.message})
    }
})
// get random images from the database
app.get('/random',async function(req,res){
    try{
        const count=await Image.countDocuments()// to pick random image we should total images
        const random=Math.floor(Math.random()*count);
        const image=await Image.findOne().skip(random)//we can't access any random so we use skip method to skip first random(eg random=5) images
        res.json(image)
    }catch(err){
        res.status(500).json({ message: 'Error fetching random image', error: err.message });
    }
})
app.listen(4000)