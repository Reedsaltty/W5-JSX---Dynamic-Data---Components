function Time() {
    let date = new Date()
    let time = date.toLocaleTimeString();
    return(
        <h2>
            {time}
        </h2>
    );
}

export default Time;