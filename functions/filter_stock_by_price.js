import { stockMarket } from "../db.js";

export default function filterStocksByPrice(givenPrice, above){
    let listOfMatch = [];
    for (let stock of stockMarket["stocks"]){
        if (above){
            if (stock["currentPrice"] > givenPrice){
                listOfMatch.push(stock);
            };
        } else {
            if (stock["currentPrice"] < givenPrice){
                listOfMatch.push(stock);
            }
        }
    };
    if (listOfMatch.length === 0) {
        console.log("no matches are found");
    };
    return listOfMatch;
};