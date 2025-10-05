import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Chatbot from "./pages/chatbot";
import About from "./pages/about";
import Contact from "./pages/contact";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Chatbot />} /> {/* Default route */}
        <Route path="About" element={<About />} />
        <Route path="Contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
