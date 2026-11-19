<<<<<<< HEAD
=======
// require("dotenv").config()
// const app = require("./src/app")
// const connectToDB = require("./src/config/database")

// connectToDB()


// app.listen(3000, () => {
//     console.log("Server is running on port 3000")
// })


>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
require("dotenv").config();

const app = require("./src/app");
const connectToDB = require("./src/config/database");

const PORT = process.env.PORT || 3000;

<<<<<<< HEAD
connectToDB();

app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}`);
});

=======
const startServer = async () => {
    try {
        await connectToDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
