import input from "analiza-sync";
import isNumber from "../validation/is_number.js";
import { stockMarket } from "../db.js";

export default function OperateOnStock(operation, identifier){
    let howManyStocks = input(`how many stocks do you want to ${operation}: `);
    let isGoodNumber = isNumber(howManyStocks);
    while (!isGoodNumber){
        console.log("please enter a number");
        howManyStocks = input(`how many stocks do you want to ${operation}: `);
        isGoodNumber = isNumber(howManyStocks);
    };
    for (let stock of stockMarket["stocks"]){
        if ((stock["name"] === identifier) || (stock["id"] === identifier)){
            if (operation === "buy"){
                stock["availableStocks"] -= isGoodNumber;
                stock["previousPrices"].push(stock["currentPrice"]);
                let increase5Precent = stock["currentPrice"] * 1.05;
                stock["currentPrice"] = increase5Precent;
                console.log(stock);
                for (let stockWithSameCategory of stockMarket["stocks"]){
                    if (stock["category"] === stockWithSameCategory["category"]){
                        if ((stockWithSameCategory["name"] !== identifier) && (stockWithSameCategory["id"] !== identifier)){
                            stockWithSameCategory["previousPrices"].push(stockWithSameCategory["currentPrice"])
                            let increase1Precent = stockWithSameCategory["currentPrice"] * 1.01
                            stockWithSameCategory["currentPrice"] = increase1Precent
                            console.log(stockWithSameCategory);
                        }
                    }
                }
            } else {
                stock["availableStocks"] += isGoodNumber;
                stock["previousPrices"].push(stock["currentPrice"]);
                let decrease5Precent = stock["currentPrice"] * 0.95;
                stock["currentPrice"] = decrease5Precent;
                console.log(stock);
                for (let stockWithSameCategory of stockMarket["stocks"]){
                    if (stock["category"] === stockWithSameCategory["category"]){
                        if ((stockWithSameCategory["name"] !== identifier) && (stockWithSameCategory["id"] !== identifier)){
                            stockWithSameCategory["previousPrices"].push(stockWithSameCategory["currentPrice"])
                            let decrease1Precent = stockWithSameCategory["currentPrice"] * 0.99
                            stockWithSameCategory["currentPrice"] = decrease1Precent
                            console.log(stockWithSameCategory);
                        }
                    }
                };
            };
        };
    };
    return
};