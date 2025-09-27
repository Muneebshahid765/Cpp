import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './components/Home';
import Navbar from './components/Navbar';
import Uplod from './components/Uplod';
import Allitem from './components/Allitem';
import Sign from './components/Sign';
import Otp from './components/Otp';
import Login from './components/Login';
import Forgot from './components/Forgot';
import Reset from './components/Reset';
import Succes from './components/Succes';
import ProfilePage from './components/ProfilePage';
import YellowAtomicLoader from './components/Loader';

function App() {
    return (
        <BrowserRouter>
            <div id='header'>
                <Navbar />
            </div>
            <div className='container'>
                <Routes>
                    <Route exact path="/" element={<Home />} />
                      {/* <Route exact path="/" element={<YellowAtomicLoader />} /> */}
                    <Route exact path="/product" element={<Allitem />} />
                    <Route exact path="/additem" element={<Uplod />} />
                    <Route exact path="/sign" element={<Sign />} />
                    <Route exact path="/verify" element={<Otp />} />
                    <Route exact path="/login" element={<Login />} />
                    <Route exact path="/forgot-password" element={<Forgot />} />
                    {/* CORRECTED: The path parameter must be dynamic (using a colon) */}
                    <Route exact path="/reset-password/:token" element={<Reset />} />
                     <Route exact path="/success" element={<Succes/>} />
                     <Route exact path="/profile" element={<ProfilePage/>} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App;