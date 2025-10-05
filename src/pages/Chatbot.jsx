import React, { useState } from "react";
import axios from "axios";
import { ArrowUp } from "lucide-react";

function Chatbot() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setChat((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", { message: input });
      const botMessage = { sender: "emmuai", text: res.data.reply };
      setChat((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage = { sender: "emmuai", text: "Server error" };
      setChat((prev) => [...prev, errorMessage]);
    }

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-gray-100">
      {/* Header */}
      <header className="sticky top-0 bg-gray-900/90 backdrop-blur-md z-20 shadow-md py-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 drop-shadow-lg">
          EmmuAI 🤖
        </h1>
        <p className="text-gray-400 mt-1">Your AI Assistant</p>
      </header>

      {/* Chat container */}
      <div className="flex-1 w-full max-w-3xl mx-auto p-6 flex flex-col gap-4 overflow-y-auto">
        {chat.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`px-5 py-3 max-w-[70%] break-words rounded-2xl shadow-md transition-all duration-300
                ${msg.sender === "user"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                  : "bg-gray-800 text-gray-100"}`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Sticky input */}
      <div className="sticky bottom-0 w-full bg-gray-900/80 backdrop-blur-md p-4 shadow-inner flex justify-center">
        <div className="flex gap-3 w-full max-w-3xl">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask anything..."
            className="flex-1 px-5 py-3 rounded-full bg-gray-800/70 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-md transition-all duration-300"
          />
          <button
            onClick={sendMessage}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-blue-500 hover:to-cyan-500 shadow-lg transition-transform transform hover:scale-110"
          >
            <ArrowUp className="text-white" size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
