import React, { useState, useEffect } from "react";
import axios from "axios";

const Chat = () => {
  const [formData, setFormData] = useState({ content: "" });
  const [messages, setMessages] = useState([]);
  const token = localStorage.getItem("token");
  const selectedUser = localStorage.getItem("selectedUser")
    ? JSON.parse(localStorage.getItem("selectedUser"))
    : null;
    console.log(selectedUser);

  const fetchMessages = async () => {
    if (!selectedUser) return;
    try {
      const response = await axios.get(
        `http://localhost:3000/api/massage/${selectedUser._id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessages(response.data.messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const handleSend = async () => {
    if (!formData.content.trim()) return;
    try {
      await axios.post(
        "http://localhost:3000/api/massage/create",
        {
          receiver: selectedUser._id,
          sender: JSON.parse(localStorage.getItem("user"))._id,
          content: formData.content,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setFormData({ content: "" });
      fetchMessages(); // refresh immediately after sending
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };
  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, [selectedUser]);

  return (
    <div className="flex flex-col w-full h-full bg-white">
      <div className="flex-1 p-4 overflow-y-auto">
        {selectedUser ? (
          <>
            <h2 className="text-lg font-bold mb-4">
              Chat with {selectedUser.name}
            </h2>
            <div className="space-y-2">
              {messages.map((msg) => (
                <div
                  key={msg._id}
                  className={`p-2 rounded max-w-xs ${
                    msg.sender === selectedUser._id
                      ? "bg-gray-200 text-black self-start"
                      : "bg-blue-500 text-white self-end"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-gray-500">
            Select a user to start a conversation
          </p>
        )}
      </div>

      {selectedUser && (
        <div className="p-4 border-t border-gray-300 flex">
          <input
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, content: e.target.value }))
            }
            value={formData.content}
            type="text"
            name="content"
            placeholder="Type your message..."
            className="flex-1 p-2 border border-gray-300 rounded"
          />
          <button
            onClick={handleSend}
            className="ml-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
};

export default Chat;
