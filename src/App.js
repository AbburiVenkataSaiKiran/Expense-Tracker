import React, { useState } from "react";
import Expenses from "./Components/Expenses/Expenses";
import NewExpens from "./Components/NewExpens/NewExpens";
import {dummyExpenses} from "./Components/Expenses/DummyExpenses";



function App() {
  const [dummy_expenses,setDummyExpenses]=useState(dummyExpenses);

  function newdata(expensedata){
    setDummyExpenses((prevExpenses)=>{
      return [expensedata,...prevExpenses];
    });
  }

  return (
  <div className="exp">
    <NewExpens onNewData={newdata}/>
    
    <Expenses expenses={dummy_expenses}/>
  </div>
    
  );
}

export default App;
