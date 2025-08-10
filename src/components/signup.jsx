// components/Signup.jsx
import { useState } from "react";
import * as Yup from "yup";
import { Input } from "./ui/input";
import Error from "./Error";
import { BeatLoader } from "react-spinners";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import axios from "axios";

const Signup = () => {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",

  });

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: files ? files[0] : value,
    }));
  };
  const handleSignup = async () => {
    setErrors({});
    setLoading(true);
  
    try {
      const schema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
        password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
        // profile_pic: Yup.mixed().required("Profile picture is required"),
      });
  
      await schema.validate(formData, { abortEarly: false });
  
      // Create a FormData object to send file and data
      // const payload = new FormData();
      // payload.append("name", formData.name);
      // payload.append("email", formData.email);
      // payload.append("password", formData.password);
      // payload.append("profile_pic", formData.profile_pic);
  
      // Send form data to backend (make sure your backend can handle multipart/form-data)
      const response = await axios.post("http://localhost:3000/api/user/signup", formData);
  
      console.log("✅ Signup success:", response.data);
      // You can redirect or show a success message here
  
    } catch (error) {
      const newErrors = {};
      if (error?.inner) {
        error.inner.forEach((err) => {
          newErrors[err.path] = err.message;
        });
      } else if (error.response) {
        // API error
        newErrors.api = error.response.data.message || "Signup failed";
      } else {
        // Validation or unknown error
        newErrors.api = error.message;
      }
      setErrors(newErrors);
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <Card>
      <CardHeader>
        <CardTitle>Signup</CardTitle>
        <CardDescription>Create a new account if you haven’t already</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="space-y-1">
          <Input
            name="name"
            type="text"
            placeholder="Enter Name"
            onChange={handleInputChange}
          />
          {errors.name && <Error message={errors.name} />}
        </div>

        <div className="space-y-1">
          <Input
            name="email"
            type="email"
            placeholder="Enter Email"
            onChange={handleInputChange}
          />
          {errors.email && <Error message={errors.email} />}
        </div>

        <div className="space-y-1">
          <Input
            name="mobile"
            type="text"
            placeholder="Enter Mobile"
            onChange={handleInputChange}
          />
          {errors.mobile && <Error message={errors.mobile} />}
        </div>  

        <div className="space-y-1">
          <Input
            name="password"
            type="password"
            placeholder="Enter Password"
            onChange={handleInputChange}
          />
          {errors.password && <Error message={errors.password} />}
        </div>

        
      </CardContent>

      <CardFooter>
        <Button onClick={handleSignup} >
          {loading ? <BeatLoader size={10} color="#fff" /> : "Create Account"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Signup;
