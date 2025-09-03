import { useState  } from "react"
import Card from "../Card"
import ExpenseItem from "./ExpenseItem"
import Filter from "./Filter"
import './Expenses.css'
import ExpensesChart from "./ExpensesChart"



function Expenses(props){
    const [expenses, setExpenses]=useState(props.expenses);

    function filterItemHandler(event){
        const year=event.target.value;
        if(year==='ALL'){
            setExpenses(props.expenses);
        }
        else{
            const filterd=props.expenses.filter((expenense)=>{
                return expenense.date.getFullYear().toString()===year;
            });
            setExpenses(filterd);
        }

    }

    let expensesContent=<p style={{textAlign:'center', fontWeight:'bolder', color:'black'}}>No Expenses Found</p>;

    if(expenses.length>0){
        expensesContent=expenses.map((expense)=>{
            return <ExpenseItem item={expense} key={Math.random()}/>
        });
    }

    return(
        <Card className="expenses"> 

            <Filter handler={filterItemHandler}/>
            <ExpensesChart expenses={expenses}/>
            {expensesContent}
            
        </Card>
    );
}
export default Expenses; 