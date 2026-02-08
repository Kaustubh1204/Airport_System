const express = require("express");

const router = express.Router();


router.get("/info", (req, res) => {
    return res.json({
        msg:"This is version 2 of the API"
    })
})

module.exports = router;
