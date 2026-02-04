import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import RegisterForm from './components/RegisterForm';
import Home from './Pages/Home';
import About from './Pages/About';
import Welcome from './Pages/Welcome';
import User1 from './Pages/User1';
import PageNotFound from './Pages/PageNotFound';
import WebDev from './Routes/WebDev';
import AppDev from './Routes/AppDev';
import UseCallBack from './useCallBack/UseCallBack';
import { APIInte } from './components/APIInte';
import { API } from './components/API';
import { CRED } from './components/CRED';
function App() {
  return (
    <>
      {/* <BrowserRouter>
        <nav>
          <Link to="/" className='link'>Home</Link>
          <Link to="/register" className='link'>Register</Link>
          <Link to="/about" className='link'>About</Link>
          <Link to='/user/1' className='link'>User1</Link>
          <Link to='/user/2' className='link'>User2</Link>
          <Link to='/user/3' className='link'>User3</Link>
          <Link to='/user/4' className='link'>User4</Link>
          <Link to='/user/5' className='link'>User5</Link>
          <Link to='/user/6' className='link'>User6</Link>
        </nav>
        <Routes>
          <Route path="*" element={<PageNotFound />} />
          <Route path="/" element={<Home />} />

          
          <Route path='/register' element={<RegisterForm />}>
            <Route path='webdev' element={<WebDev />} />
            <Route path='appdev' element={<AppDev />} />
          </Route>

          <Route path="/about" element={<About />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/user/:id" element={<User1 />} />

        </Routes>
      </BrowserRouter>
      <UseCallBack /> */}

      <APIInte />
      <About />
      <API />
      <CRED />
    </>
  )
}
export default App
