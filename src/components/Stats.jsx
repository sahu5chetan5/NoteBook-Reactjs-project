function Stats({total, showing}){
    return (
        <div className="stats">
            <p>Total Notes:{total}</p>
            <p>Showing: {showing}</p>
        </div>
    )
}
export default Stats