// components/Login.jsx
import { useState } from "react";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import axios from 'axios';
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [formData, setFormData] = useState({ emailormobile: "", password: "" });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:3000/api/user/login', formData);
      console.log("✅ Login success:", response.data);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/chat");
      
  
    } catch (error) {
      if (error.response) {
        console.error("❌ Login error:", error.response.data.message);
      
      } else {
        console.error("❌ Login error:", error.message);
      }
    }
  
    console.log("📤 Login form data:", formData);
  };
  

  return (
    <Card>
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Login to your account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="space-y-1">
          <Input
            name="emailormobile"
            type="text"
            placeholder="Enter Email or Mobile"
            onChange={handleInputChange}
          />
        </div>
        <div className="space-y-1">
          <Input
            name="password"
            type="password"
            placeholder="Enter Password"
            onChange={handleInputChange}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleLogin}>Login</Button>
      </CardFooter>
    </Card>
  );
};

export default Login;
