var datas = require("../models/datas")

var getAlldatas = async(req,res)=>{
        var alldatas = await datas.find()
        res.status(200).json(alldatas)
    }

var getSingledata = async(req,res)=>{
        var dataid = req.params.id
        var onedata = await datas.findById(dataid)
        res.status(200).json(onedata)
    }

var adddata = async(req,res)=>{
        var data = req.body
        var newdata = await datas.create(data)
        if(newdata){
            res.status(200).json(newdata)
        }else{
            res.status(404).json({message : "cannot add data"})
        }
}
var updatedata = async(req,res)=>{
    var one = req.params.id
    var update = await datas.findByIdAndUpdate(one,update)
    if(update){
        res.status(201).json(update)
    }else{
        res.status(404).json({message : "cannot update data"})
    } 
}

var deletedata = async(req,res)=>{
    var one = req.params.id
    var deleteid = await datas.findByIdAndDelete(one)
    if(deleteid){
        res.status(201).json(deleteid)
    }else{
        res.status(404).json({message : "cannot delete data"})
    }
}

module.exports = { getAlldatas, getSingledata, adddata, updatedata, deletedata }
