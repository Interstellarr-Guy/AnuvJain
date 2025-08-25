function Navbar(){

    return(
        <nav>
            <h1 id="test1">Welcome</h1>
            <button onClick={you}>Click Here</button>

            </nav>
    );
}

function you() {
    document.getElementById('test1').style.color="blue"
}
export default Navbar