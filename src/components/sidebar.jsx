import React, { useState, useEffect } from "react";
import axios from "axios";

const Sidebar = () => {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(
    localStorage.getItem("selectedUser")
      ? JSON.parse(localStorage.getItem("selectedUser"))._id
      : null
  );

  const token = localStorage.getItem("token");

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/user/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUsers(response.data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleSelectUser = (user) => {
    setSelectedUserId(user._id);
    localStorage.setItem("selectedUser", JSON.stringify(user));
  };

  useEffect(() => {
    fetchUsers();
    const storedUser = localStorage.getItem("selectedUser");
    if (storedUser) {
      setSelectedUserId(JSON.parse(storedUser)._id);
    }
  }, []);

  return (
    <div className="w-64 h-full bg-gray-800 text-white flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-bold">Logged-in User</h2>
      </div>

      <h3 className="text-sm font-semibold mb-2 mt-4 ml-4">All Users</h3>

      <div className="p-4 border-t border-gray-700 overflow-y-auto">
        <ul>
          {users.length > 0 ? (
            users.map((user) => (
              <li
                key={user._id}
                onClick={() => handleSelectUser(user)}
                className={`p-2 rounded cursor-pointer transition-colors ${
                  selectedUserId === user._id
                    ? "bg-blue-600"
                    : "hover:bg-gray-700"
                }`}
              >
                {user.name} <br />
                <span className="text-gray-400 text-xs">{user.email}</span>
              </li>
            ))
          ) : (
            <li className="text-gray-400 text-sm">No users found</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
