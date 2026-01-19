import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem('auth'));

  return loggedIn ? <Dashboard onLogout={()=>{localStorage.removeItem('auth');setLoggedIn(false)}}/> 
                  : <Login onLogin={()=>{localStorage.setItem('auth','true');setLoggedIn(true)}}/>;
}
