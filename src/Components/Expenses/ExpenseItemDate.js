import './ExpenseItemDate.css';

function ExpenseItemDate(props){
    return(
        <div className="expenseItem_date">
            <div>{new Intl.DateTimeFormat("en-US", { month: "long" }).format(props.date)}</div>
            <div className='day'>{props.date.getDate()}</div>
            <div>{props.date.getFullYear()}</div>
        </div>
    );
}

export default ExpenseItemDate;