import { NavLink, useNavigate } from "react-router-dom";

import { useState } from "react";

function Login(){
   
    
    const navigate = useNavigate();
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    setApiError("");
  }

  function validate() {
    const newErrors = {};

    if (!userData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(userData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!userData.password) {
      newErrors.password = "Password is required";
    } else if (userData.password.length < 6) {
      newErrors.password = "Password must have at least 6 characters";
    }

    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      setApiError("");
      setSuccessMsg("");

      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Invalid email or password");
      }

      setSuccessMsg("Login successful!");
      navigate("/dashboard");
      console.log("User data:", data);

    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  }

  
    return(
        <div>
            <form onSubmit={handleSubmit} className="formcontainer">
             <div>
                <h2>Login</h2>
             <label >Email address</label>
             <input 
            type="email"
            name="email"
            placeholder="Enter your email"
            value={userData.email}
            onChange={handleChange}
                
             />
              {errors.email && <p className="error-text">{errors.email}</p>}
             </div>
            <div>
                 <label >Password</label>
             <input 
            type="password"
            name="password"
            placeholder="Input your password"
            value={userData.password}
            onChange={handleChange}
            />
              {errors.password && <p className="error-text">{errors.password}</p>}
            </div>
            <button className="loginbtn" onClick={handleSubmit}>Login</button>

             {apiError && <p className="error-text">{apiError}</p>}
        {successMsg && <p className="success-text">{successMsg}</p>}

            <p>Don't have an account <NavLink to="/signup">SignUp</NavLink></p>
            </form>
        </div>
    );
}
export default Login;