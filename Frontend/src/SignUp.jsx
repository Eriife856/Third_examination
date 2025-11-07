import { useState } from "react";
import { NavLink } from "react-router-dom";

function SignUp(){
    const [userData, setUserData]= useState({
        name: "",
        email: "",
        password:""
    });
    const [errors, setErrors]= useState({});
    const [submitted, setSubmitted]= useState(false);
    const [loading , setLoading] =useState(false);
    const [apiError, setApiError]= useState("");
    const[successMsg, setSuccessMsg]=useState ("");



    function handleChange(e) {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value
    });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    setApiError("");
  }

  function validate() {
    const newErrors = {};

    if (!userData.name) {
      newErrors.name = "Name is required";
    } else if (userData.name.length < 2) {
      newErrors.name = "Name must have at least 2 characters";
    }

    if (!userData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(userData.email)) {
      newErrors.email = "Invalid Email";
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

      const response = await fetch("http://localhost:8000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Signup Unsuccessful. Please try again.");
      }

      setSubmitted(true);
      setSuccessMsg("Registration successful! You can now log in.");
      setUserData({ name: "", email: "", password: "" });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }


    return(
        <div>
        
          <form onSubmit={handleSubmit} className="signupcontainer">
             <div><h2>SignUp</h2>
                <label >Full Name</label>
             <input 
            type="Name"
            name="name"
            placeholder="Enter your Full Name"
            value={userData.name}
            onChange={handleChange}
            />{errors.name && <span className="error-text">{errors.name}</span>}
            </div>
           
           
            <div> <label >Email</label>
             <input 
            type="email"
            name="email"
            placeholder="Enter your email"
            value={userData.email}
            onChange={handleChange}
             />
              {errors.email && <span className="error-text">{errors.email}</span>}
             </div>
            <div> <label >Password</label>
             <input 
            type="password"
            name="password"
            placeholder="Input your password"
            value={userData.password}
            onChange={handleChange}
            />
             {errors.password && (
            <span className="error-text">{errors.password}</span>
            )}
            </div>
            {apiError && <p className="error-text">{apiError}</p>}
        {successMsg && <p className="success-message">{successMsg}</p>}
            <button className="SignUpbtn">SignUp</button>

            <p>Already have an account <NavLink to="/">Login</NavLink></p>
            </form>  
        </div>
    );
}
export default SignUp;