
import { useState } from "react";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      text: "Hi! 👋 I'm Aakash's portfolio assistant. Ask me about his skills, projects, or experience.",
      sender: "bot",
    },
  ]);

  const getReply = (question) => {
    const q = question.toLowerCase();

    if (q.includes("skill") || q.includes("technology")) {
      return "Aakash works with HTML, CSS, JavaScript, React, Tailwind CSS, Node.js, Express.js and MongoDB. He is also learning Generative AI.";
    }

    if (q.includes("project")) {
      return "Aakash has worked on projects including Job Finder, Movie Ticket Booking, Weather App and his personal portfolio. Visit his GitHub: https://github.com/Aakash76k";
    }

    if (
      q.includes("experience") ||
      q.includes("internship")
    ) {
      return "Aakash completed a frontend internship at Sketchcom, where he worked with HTML, CSS and JavaScript.";
    }

    if (
      q.includes("contact") ||
      q.includes("hire") ||
      q.includes("email")
    ) {
      return "You can contact Aakash through his Contact page or connect with him on GitHub: https://github.com/Aakash76k";
    }

    if (q.includes("who") || q.includes("about")) {
      return "Aakash is a Computer Engineering graduate focused on Full Stack Development and Generative AI.";
    }

    return "I can tell you about Aakash's skills, projects, experience and contact details. Try asking about one of these! 😊";
  };

  const handleSend = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { text: userMessage, sender: "user" },
      { text: getReply(userMessage), sender: "bot" },
    ]);

    setMessage("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[430px] w-[min(350px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-gray-700 bg-gray-950 shadow-2xl shadow-cyan-500/10">

          {/* Header */}
          <div className="flex items-center justify-between bg-cyan-600 p-4 text-white">
            <div>
              <h3 className="font-bold">Aakash AI Assistant</h3>
              <p className="text-xs text-cyan-100">
                Portfolio Support
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl hover:text-gray-200"
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-xl px-3 py-2 text-sm leading-6 ${
                    msg.sender === "user"
                      ? "bg-cyan-600 text-white"
                      : "bg-gray-800 text-gray-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="flex gap-2 border-t border-gray-800 p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me something..."
              className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-500"
            />

            <button
              type="submit"
              className="rounded-lg bg-cyan-600 px-4 py-2 font-semibold text-white transition hover:bg-cyan-700"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500 text-2xl text-gray-950 shadow-lg shadow-cyan-500/30 transition hover:scale-110 hover:bg-cyan-400"
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? "×" : "💬"}
      </button>

    </div>
  );
};

export default Chatbot;
