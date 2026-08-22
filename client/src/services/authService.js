import api from "./api";

export const loginUser = async (userData) => {
  try {
    console.log("Sending Login Request...");
    console.log("User Data:", userData);

    const response = await api.post("/login", userData);

    console.log("Backend Response:", response);

    return response.data;
  } catch (error) {
    console.log("Login Error:", error);

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);
    } else {
      console.log("No Response from Backend");
    }

    throw error;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await api.post("/register", userData);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
