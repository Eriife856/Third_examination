import Login from "./Login";
import SignUp from "./SignUp";
import Dashboard from "./Dashboard";
import StateCard from "./StateCard"
import "./App.css";
import { Routes, Route } from "react-router-dom";

function App(){
  return(
    <div>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
         <Route path="/dashboard" element={<Dashboard/>}/>
           <Route path="/dashboard" element={<StateCard/>}/>
      </Routes>
    </div>
  );

}
export default App;