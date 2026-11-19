<<<<<<< HEAD
const mongoose = require("mongoose");

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to Database");
    } catch (err) {
        console.error("Database connection failed:", err.message);
        throw err;
    }
}

module.exports = connectToDB;

=======
const mongoose = require("mongoose")



async function connectToDB() {

    try {
        await mongoose.connect(process.env.MONGO_URI)

        console.log("Connected to Database")
    }
    catch (err) {
        console.log(err)
    }
}

module.exports = connectToDB
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
