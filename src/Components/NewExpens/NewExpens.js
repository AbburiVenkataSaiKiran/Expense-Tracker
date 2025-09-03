import { useState } from "react";
import Card from"../Card"
import "./NewExpens.css"

function NewExpens(props){
    const [title,setTitle]=useState('');
    const [amount,setAmount]=useState('');
    const [date,setDate]=useState('');
    const [isEditing, setIsEditing] = useState(false);

    function titleHandler(event){
        setTitle(event.target.value);   
    }
    function amountHandler(event){
        setAmount(event.target.value);   
    }
    function dateHandler(event){
        setDate(event.target.value);   
    }

    function submitedHandler(event){
        event.preventDefault();
        const expensedata={
            name:title,
            amt:amount,
            date:new Date(date)
        };
        props.onNewData(expensedata);
        setAmount('');
        setDate('');    
        setTitle('');
        setIsEditing(false);  // Close form after submission
    }

    function startEditingHandler() {
        setIsEditing(true);
    }

    function stopEditingHandler() {
        setIsEditing(false);
    }

    return (
        <Card className="new-expense">
            {!isEditing && (
                <div className="new-expense-btn">
                    <button onClick={startEditingHandler}>Add New Expense</button>
                </div>
            )}
            {isEditing && (
                <div>
                    <form onSubmit={submitedHandler}>
                        <div>
                            <label>Title:</label>
                            <input 
                                type="text" 
                                onChange={titleHandler} 
                                value={title}
                                required
                            />
                        </div>
                        <div>
                            <label>Amount:</label>
                            <input 
                                type="number" 
                                onChange={amountHandler} 
                                value={amount}
                                required
                            />
                        </div>
                        <div>
                            <label>Date:</label>
                            <input 
                                type="date" 
                                onChange={dateHandler} 
                                value={date} 
                                required
                            />
                        </div>
                        <div className="new-expense__actions">
                            <button type="button" onClick={stopEditingHandler} className="cancel">Cancel</button>
                            <button type="submit">Add Expense</button>
                        </div>
                    </form>
                </div>
            )}
        </Card>
    );
}

export default NewExpens;