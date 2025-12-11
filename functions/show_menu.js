import input from "analiza-sync";
import searchStock from "./search_stock.js";
import filterStocksByPrice from "./filter_stock_by_price.js";
import isNumber from "../validation/is_number.js";
import isAbove from "../validation/is_above.js";
import OperateOnStock from "./operate_on_stock.js";
import IsBuyOrSell from "../validation/is_buy_or_sell.js";
import isGoodNameOrId from "../validation/is_good_name_or_id.js";

export default function showMenu(){
    let isWantExit = false
    while (!isWantExit){
    console.log("1: Search for a stock by name or id");
    console.log("2: Show all stocks above or below a given price");
    console.log("3: Buy or sell a stock");
    console.log("0: exit");
    let userChoice = input("whitch action do you want to do: ")
        switch (userChoice){
            case "1":
                let userInput = input("please write the name or the id that you want to looking for: ")
                console.log(searchStock(userInput));
                break
            case "2":
                let userGivenNumber = input("please write your given number: ");
                let goodNumber = isNumber(userGivenNumber)
                while (!goodNumber){
                    console.log("please enter number");
                    userGivenNumber = input("please write your given number: ");
                    goodNumber = isNumber(userGivenNumber);
                };
                console.log("do you want above that number or under?");
                let userIsAbove = input("if you want above taht number enter y, if you want under enter n: ");
                let goodAboveValue = isAbove(userIsAbove);
                while (!goodAboveValue){
                    console.log("please enter good letter");
                    let userIsAbove = input("if you want above taht number enter y, if you want under enter n: ");
                    goodAboveValue = isAbove(userIsAbove);
                };
                let wantAbove = true
                if (userIsAbove === "n"){
                    wantAbove = false
                }           
                console.log(filterStocksByPrice(goodNumber, wantAbove));
                break;
            case "3":
                console.log("please write what do you want to do");
                let userChooseOperation = input("if you want buy stocks write buy, if you want sell some stocks write sell: ");
                let isGoodOperation = IsBuyOrSell(userChooseOperation)
                while (!isGoodOperation){
                    console.log("please enter one of the two option");
                    userChooseOperation = input("if you want buy stocks write buy, if you want sell some stocks write sell: ");
                    isGoodOperation = IsBuyOrSell(userChooseOperation)
                };
                let userInputNameOrId = input("please write the name or the id that you want to looking for: ");
                let isGood = isGoodNameOrId(userInputNameOrId);
                while (!isGood){
                    console.log("please enter existing name or id");
                    userInputNameOrId = input("please write the name or the id that you want to looking for: ");
                    isGood = isGoodNameOrId(userInputNameOrId);
                }
                OperateOnStock(userChooseOperation, userInputNameOrId)
                break;
            case "0":
                isWantExit = true;
                break;
            default:
                console.log("please enter good option");
        };
    };
};