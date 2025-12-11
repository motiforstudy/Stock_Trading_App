import { stockMarket } from "../db.js";

export default function searchStock(identifier) {
    let listOfMatch = [];
    for (let stock of stockMarket["stocks"]) {
        if ((stock["id"] === identifier) || stock["name"] === identifier) {
            listOfMatch.push(stock)
        };
    };
    if (listOfMatch.length === 0) {
        console.log("no matches are found");
    };
    return listOfMatch;
};