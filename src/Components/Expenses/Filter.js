function Filter(props){
    return(
        <div className="filter">
            <p>Filter By Year</p> 
            <select onChange={props.handler}>
                <option value="ALL" selected>All</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
            </select>
        </div>
    );
}
export default Filter;