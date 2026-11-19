const multer = require("multer")


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
<<<<<<< HEAD
        fileSize: 5 * 1024 * 1024 // 5MB
=======
        fileSize: 3 * 1024 * 1024 // 3MB
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
    }
})


module.exports = upload