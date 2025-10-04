import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

import {BrowserRouter as Router , Routes , Route} from "react-router-dom";
import LandingPage from './pages/LandingPage';
import Authentication from './pages/Authentication';
import { AuthProvider } from './context/AuthContexts';
import VideoMeet from './pages/VideoMeet';
import Home from './pages/Home';


function App() {

  return (
     <Router> 
       <AuthProvider>
        < Routes> 
          <Route path='/' element={<LandingPage />} />
          <Route path='/auth' element={<Authentication />} />
          <Route path='/home's element={<Home />} />
          <Route path='/:url' element={<VideoMeet />} />
        </Routes>
        </AuthProvider>
     </Router>
  )
}

export default App;
