function Navbar() {
    const style = {
    backgroundColor: "#3498db",
    // padding: "10px",
    color: "white",
    textAlign: "center",
    // display:"flex",
    width:"100%",
    padding: "20px 0",
    position: "fixed",
    // position: "relative",
    top: "0",
    left:"0",

  }

  return (
    
    <nav>
      <h1 style={style}>Tarmeez Academy</h1>
    </nav>
  );
}

export default Navbar;
