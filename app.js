require("dotenv").config();
require("express-async-errors")
// async errors

const express = require("express");
const app = express();

const notFound = require('./middleware/not-found');
const errorHandler = require("./middleware/error-handler");
const connectDB = require("./db/connect");
const productRouter =  require("./routes/products")


app.use(express.json())
app.use("/api/v1/products",productRouter)


app.get("/", (req, res) => {
res.status(200).send("Home")
})

// ERROR HANDLING
app.use(notFound);
app.use(errorHandler);


const port = process.env.PORT || 3000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        app.listen(port, console.log(`listening on port ${port}`));
    } catch (error) {
        console.log(error)   
    }
}

start();