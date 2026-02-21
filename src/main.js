import express from "express"
import {config} from "./config/index.js"
import {database} from "./config/db.js"
import router from "./routers/index.route.js"

const app=express()
app.use(express.json());
const PORT=config.PORT;

await database()
app.use("/api",router);


app.listen(PORT, ()=>console.log("Server running on port",PORT)
)

