import {useEffect, useReducer} from "react";
import './App.css';
import react from './images/react.png';

function Header({name, year}){
  return(
    <header>
      <h1>{name}'s Lab</h1>
      <p>copyright {year}</p>
    </header>
  )
}
const items = [
  "React Fundamentals",
  "Creating React Elements",
  "Writing React Components",
  "Handling State in a react project"
];

const dishObjects = items.map((dish, i) => ({
  id:i,
  title: dish
}));

function Main({dishes, openStatus, onStatus}){
  return(
    <>
      <div>
        <button onClick={() => onStatus(true)}>I want to be open</button>
        <h2>Welcome to this beautiful lab! {" "}
          {openStatus ? "Open" : "Closed"}
        </h2>
      </div>
      <main>
        <img src ={react} height={200} alt ="A photo of a symbol of React"/>
        <ul>
          {dishes.map((dish)=>(
            <li key={dish.id} style ={{listStyleType:'none'}}>{dish.title}</li>
          )
          )}
        </ul>
      </main>
    </>
  );
}

function App() {

  const[status, toggle] = useReducer(
    (status)=>!status,
    true
  );  

  useEffect(()=>{
    console.log('The lab is ${status ? "open": "close"}.')
  },[status])
  return(
    <div>
      <h1>The lab is currently {status ? "open": "close"}.</h1>
      
      <button onClick={toggle}>
        {status ? "close": "open"} lab
      </button>
      <Header name="Xin" year={new Date().getFullYear()}/>
      <Main 
        dishes = {dishObjects} 
        openStatus ={status} 
        onStatus ={toggle}/>
    </div>
  )
}

export default App;
