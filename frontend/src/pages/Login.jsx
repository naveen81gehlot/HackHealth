import { useForm } from "react-hook-form";
import API, { setAuthToken } from "../api/api";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit, formState:{errors} } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await API.post("/auth/login", data);
      setAuthToken(res.data.token);
      dispatch(setUser(res.data));
      alert("Login successful!");
      if(res.data.user.role === "doctor") navigate("/doctor-dashboard");
      else navigate("/symptoms");
    } catch(err){
      alert(err.response?.data?.msg || "Error occurred");
    }
  };

  return (
    <div style={{maxWidth:"400px", margin:"50px auto"}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="email" placeholder="Email" {...register("email",{required:true})}/>
        {errors.email && <span>Email required</span>}<br/>
        <input type="password" placeholder="Password" {...register("password",{required:true})}/>
        {errors.password && <span>Password required</span>}<br/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
