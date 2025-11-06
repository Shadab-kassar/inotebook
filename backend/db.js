const mongoose = require('mongoose')

const mongoUri = "mongodb://localhost:27017/inotebook?readPreference=primary"

const connectToMongo=()=>{
    mongoose.connect(mongoUri)
    .then(() => {
      console.log("Connected to Mongo Successfully");
    })
    .catch((error) => {
      console.error("Error connecting to MongoDB:", error);
    });
}

module.exports = connectToMongo;