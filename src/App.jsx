import './App.css'
import { useState } from 'react';
 
function App() {
  const [owed, setowed] = useState(0);
  const [given, setgiven] = useState(0);
  const [message, setMessage] = useState('$$$$');
  const [money, setmoney] = useState({
    dollars20: 0,
    dollars10: 0,
    dollars5: 0,
    dollars: 0,
    quarters: 0,
    dimes: 0,
    nickels: 0,
    pennies: 0,
    change: 0
})
  let errM = false;
  let changeM = 0;
  function handleClick() {
    if (owed === 0 || given === 0) return;
    const due = Number(owed);
const received = Number(given);
  let moneyAmount = {
    dollars20: 0,
    dollars10: 0,
    dollars5: 0,
    dollars: 0,
    quarters: 0,
    dimes: 0,
    nickels: 0,
    pennies: 0,
    change: 0
}
  console.log(received,due);
    if (due <= received) {
    let change = Math.round((received - due)* 100);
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
    moneyAmount.change = `$${Math.round((received - due)* 100)/100}`
   setmoney(moneyAmount);
    } else if (due > received) {
        setmoney({
    dollars20: 0,
    dollars10: 0,
    dollars5: 0,
    dollars: 0,
    quarters: 0,
    dimes: 0,
    nickels: 0,
    pennies: 0,
    change: 0
})
    setMessage(`Danger: Additional money owed is
Grid for Denominations`)
  } else if (due === received) {
     setmoney({
    dollars20: 0,
    dollars10: 0,
    dollars5: 0,
    dollars: 0,
    quarters: 0,
    dimes: 0,
    nickels: 0,
    pennies: 0,
    change: 0
})
setMessage(`$$$$`);
  } else {
      setmoney({
    dollars20: 0,
    dollars10: 0,
    dollars5: 0,
    dollars: 0,
    quarters: 0,
    dimes: 0,
    nickels: 0,
    pennies: 0,
    change: 0
})
    setMessage(`Error: Enter only a number Value`)
  }
   if (received > due && moneyAmount.change !== 0) {
     setMessage(
    `Success: Total change due is ${moneyAmount.change}`
  );
   }
  }
  return (
    <>
     <div id="all">
       <div id="sideBar">
      <div data-testid="twenties"><h3>Twenties: {money.dollars20}</h3></div>
      <div data-testid="tens"><h3>Tens: {money.dollars10}</h3></div>
      <div data-testid="fives"><h3>Fives: {money.dollars5}</h3></div>
      <div data-testid="ones"><h3>Ones: {money.dollars}</h3></div>
      <div data-testid="quarters"><h3>Quarters: {money.quarters}</h3></div>
      <div data-testid="dimes"><h3>Dimes: {money.dimes}</h3></div>
      <div data-testid="nickels"><h3>Nickels: {money.nickels}</h3></div>
      <div data-testid="pennies"><h3>Pennies: {money.pennies}</h3></div>
      </div>
     <div id="bigBody">
     <h1 id="header">Change Calculator</h1>
     <div id="bodyB">
     <h4>Input fields to see what you need!</h4>
      <div id="button-input">
        <div id="input">
     <div id="amountDueDiv">
     <label htmlFor="amountDue">How much is due?</label>
     <input
      id="amountDue"
      data-testid="amountDue"
     value={owed}
      onChange={(e) => setowed(e.target.value)}
     />
     </div>
     <div id="amountGivenDiv">
     <label htmlFor="amountGiven">How much was recieved?</label>
     <input
      id="amountGiven"
      data-testid="amountReceived"
      value={given}
      onChange={(e) => setgiven(e.target.value)}
     />
     </div>
     </div>
     <button id="calculateChange" onClick={handleClick}>Calculate</button>
     </div>
     <div id="text"><h2>{message}</h2></div>
      </div>
      </div>
      </div>
   </>
  );
}

export default App
