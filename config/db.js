const mongoose = require("mongoose")

const connection = ()=>{
    try {
        mongoose.connect(process.env.MONGO_URL)
        console.log("veritabanı bağlantısı başarılı")
    } catch (error) {
        console.log("veritabanı bağlantısı hatası !!! : ",error)
    }
}

module.exports = connection