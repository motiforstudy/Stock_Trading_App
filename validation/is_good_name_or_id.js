import { stockMarket } from "../db.js";

export default function isGoodNameOrId(userInput){
    for (let stock of stockMarket["stocks"]){
        if ((stock["name"] === userInput) || (stock["id"] === userInput)){
            return true
        };
    };
    return false;
};