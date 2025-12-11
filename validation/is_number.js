export default function isNumber(userInput){
    let changeToNumber = Number(userInput)
    if (changeToNumber === NaN){
        return false
    }
    return changeToNumber
}