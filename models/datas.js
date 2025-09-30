var mongoose = require("mongoose")

var dataSchema = new mongoose.Schema({
    name: String,
    education: String,
    district: String,
    city: String,
    country: String,
    isActive : Boolean
})

module.exports = mongoose.model("datas",dataSchema)