import './App.css';
// import Header from "./All_Components/Header";
import Header from "./All_Components/Header.jsx";
import Posts from "./All_Components/Posts.jsx";
import SideMenue from "./All_Components/SideMenue.jsx";






function App() {

  return (
    <>

    <Header />
    <div style={{display:"flex",justifyContent:"center"}}>


    {/* post  && sid meanue container */}
    <div style={{display:"flex"}}>
      {/* post container */}
      <div style={{width:"50vw"}}>
     <Posts />
      <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />
     <Posts />

      </div>
      {/* SideMenue  */}
      <div style={{width:"30vw"}}>
        <SideMenue />
      </div>

    </div>
    </div>








    </>
  );
}

export default App;
