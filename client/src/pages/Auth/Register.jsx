import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/common/Footer";

import { registerUser } from "../../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await registerUser(formData);

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      console.log(error);

      alert("Registration Failed");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-12">

        {/* Background Blur */}
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl"></div>

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"></div>

        <Card>

          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-white">
              Create Account
            </h1>

            <p className="mt-2 text-gray-400">
              Join AI Interview Agent 🚀
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-2">

            <Input
              label="Name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />

            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />

            <div className="pt-3">
              <Button type="submit">
                Register
              </Button>
            </div>

          </form>

          <p className="mt-6 text-center text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-500 hover:text-blue-400"
            >
              Login
            </Link>
          </p>

        </Card>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default Register;