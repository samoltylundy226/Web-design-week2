import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 function ProfileIcon(){
  return(
    <div>

     
    </div>
  );
 }

 function Header(){
  return(
   <Header>
      <ProfileIcon />
   </Header>
  );
 }

function App() {
  const user = "Jonh Doe";
  
  return (
    <div>
      <Header />
    </div>
  );
}