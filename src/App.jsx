import { useState } from "react"
import {Dashboard} from "./components/Dashboard"
import {Home} from "./components/Home"
import {Login} from "./components/Login"
import { BrowserRouter,Routes,Link,Route} from "react-router-dom"
function App() {
  const[txt,setTxt]=useState("");
  const changeText=(event)=>{
    setTxt(event.target.value);
  }
  return (
    <>
      <BrowserRouter>
      <nav>
        <Link to={"/"}>Home</Link> |{" "}
        <Link to={"/Login"}>Login</Link> |{" "}
        <Link to={"/Dashboard"}>Dashboard</Link>
      </nav>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/Login" element={<Login/>} />
          <Route path="/Dashboard" element={<Dashboard/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
