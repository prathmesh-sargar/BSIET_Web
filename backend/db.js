const mongoose = require('mongoose');

const mongodb= "mongodb+srv://sargarprathmesh007_db_user:UDIYQa67Z0sYJVMP@cluster0.hiouhum.mongodb.net/";

const connectToMongo = async () =>{
    await mongoose.connect(mongodb,{
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
    console.log("connected");
}

module.exports = connectToMongo;