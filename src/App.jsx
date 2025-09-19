import React, { useEffect } from 'react'
import Home from './pages/Home/Home'
import { Routes,Route, useNavigate } from 'react-router-dom'
import Login from './pages/Login/login'
import Player from './pages/Player/Player'
import { auth, login } from './firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'


const App = () => {

  const navigate = useNavigate();

useEffect(()=>{onAuthStateChanged(auth,async(user)=>{
  if(user){
    console.log("Logged in");
    navigate('/');
  }else{
    console.log("Logged out");
    navigate('/login');
  }
})},[])

  return (
    <div>
      <ToastContainer theme='dark' />
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/login'element={<Login/>}/>
        <Route path='/player/:id'element={<Player/>}/>
      </Routes>
      
    </div>
  )
}

export default App

// import React, { useEffect, useState } from 'react';
// import { Routes, Route, useNavigate } from 'react-router-dom';
// import Home from './pages/Home/Home';
// import Login from './pages/Login/login';
// import Player from './pages/Player/Player';
// import { auth } from './firebase';
// import { onAuthStateChanged } from 'firebase/auth';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css'

// const App = () => {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) {
//         console.log("✅ Logged in");
//         navigate('/');
//       } else {
//         console.log("❌ Logged out");
//         navigate('/login');
//       }
//       setLoading(false);
//     });

//     // Cleanup listener on unmount
//     return () => unsubscribe();
//   }, [navigate]);

//   if (loading) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <ToastContainer theme='dark' />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/player/:id" element={<Player />} />
//       </Routes>
//     </div>
//   );
// };

// export default App;