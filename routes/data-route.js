var express = require("express")

var {getAlldatas,getSingledata,adddata,updatedata,deletedata} = require("../controllers/data-controller")

var router = express.Router()

router.get("/get", getAlldatas)

router.get("/get/:id", getSingledata)

router.post("/add", adddata)

router.put("/update/:id", updatedata)

router.delete("/delete/:id", deletedata)

module.exports = router 
