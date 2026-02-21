import {connect} from "mongoose";
import {config} from "./index.js"
export async function database(){
    try {
        await connect(config.MONGO_URI);
        console.log("Database connect db");
        
    } catch (error) {
        console.log("Error not connecting to the database",error);
        
    }
}