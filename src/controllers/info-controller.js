const info = (req, res) => {
    return res.json({
        success:true,
        messaage:'Api is live ',
        error: {},
        data: {}
    })
}


module.exports = {
    info
}