





export function calculateChange(amountDue,amountReceived) {
    if (amountDue <= amountReceived) {
    let change = Math.round((amountReceived - amountDue)* 100);
    moneyAmount.dollars20 = Math.floor(change / 2000)
    change-= moneyAmount.dollars20 * 2000;
     moneyAmount.dollars10 = Math.floor(change / 1000)
    change-= moneyAmount.dollars10 * 1000;
     moneyAmount.dollars5 = Math.floor(change / 500)
    change-= moneyAmount.dollars5 * 500;
    moneyAmount.dollars = Math.floor(change / 100)
    change -= moneyAmount.dollars * 100;
    moneyAmount.quarters = Math.floor(change / 25)
    change -= moneyAmount.quarters * 25;
    moneyAmount.dimes = Math.floor(change / 10)
    change -= moneyAmount.dimes * 10;
    moneyAmount.nickels = Math.floor(change / 5)
    change -= moneyAmount.nickels * 5;
    moneyAmount.pennies = change;
     return `$${Math.round((amountReceived - amountDue)* 100)}`
 } else {
   return "err"
 }
}
 