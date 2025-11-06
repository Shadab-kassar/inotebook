import './App.css';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import NoteState from './context/notes/noteState';
import Alert from './components/Alert';
import Login from './components/Login';
import Signup from './components/Signup';
import { useState } from 'react';

function App() {

  const [alert,setalert] = useState({color:"", message:""});

  const showalert=(message,color)=>{
    setalert({
      message:message,
      color: color
    }
    )
    setTimeout(()=>{
      setalert({message:"", color:""})
    },3000)
  }


  return (
    <NoteState>
    <BrowserRouter>
    <div>
        <Navbar/>
        <Alert message={alert.message} color={alert.color} />
        <Routes>
          <Route exact path='/' element={<Home showalert={showalert} />}></Route>
          <Route exact path='/about' element={<About/>}></Route>
          <Route exact path='/login' element={ <Login showalert={showalert} />} ></Route>
          <Route exact path='/signup' element={ <Signup showalert={showalert} />} ></Route>
        </Routes>
    </div>
    </BrowserRouter>
    </NoteState>
  );
}

export default App;
