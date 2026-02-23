import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export const PostImage = ({ url }) => {
  if (!url) return <div className="img-wrapper" style={{ background: "gray" }} />;
  return <div className="img-wrapper"><img src={url} alt="post" /></div>;
};