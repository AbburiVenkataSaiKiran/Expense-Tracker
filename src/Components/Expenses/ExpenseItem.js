import './ExpenseItem.css';
import ExpenseItemDate from './ExpenseItemDate';

function ExpenseItem(props){
    return(
        <div className="expenseItem">
            <ExpenseItemDate date={props.item.date}/>
            <div>{props.item.name}</div>
            <div className="amt">Rs.{props.item.amt}</div>
        </div>
    );
}
export default ExpenseItem;