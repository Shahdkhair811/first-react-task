function Header() {
    return (
        <div style={{
            width: "100%",          
            backgroundColor: "teal",
            height: "100px",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "fixed",      // عشان يفضل ثابت فوق (اختياري)
            top: 0,                 // يبدأ من أول الصفحة
            left: 0,
            margin: 0,
            padding: 0,
            boxShadow:"0px 5px 13px rgba(0,0,0,0.4)",
            // marginBottom:"20px"

        }}>
            <h1>Trmeaze Academy</h1>
        </div>
    );
}

export default Header;
