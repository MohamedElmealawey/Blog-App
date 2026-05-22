const { default: mongoose } = require("mongoose")


exports.connectDB=async()=>{
    try{
        await mongoose.connect(process.env.DB_URL).then(()=>{
            console.log("DB connectd")
        })
    }catch(error){
        console.log(e.message);
    }
}