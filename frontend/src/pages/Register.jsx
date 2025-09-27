import { useForm } from "react-hook-form";
import API from "../api/api";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register, handleSubmit, formState:{errors} } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await API.post("/auth/register", data);
      dispatch(setUser(res.data));
      alert("Registered successfully!");
      navigate("/");
    } catch(err){
      alert(err.response?.data?.msg || "Error occurred");
    }
  };

  return (
    <div style={{maxWidth:"400px", margin:"50px auto"}}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Name" {...register("name",{required:true})} />
        {errors.name && <span>Name required</span>}<br/>
        <input type="email" placeholder="Email" {...register("email",{required:true, pattern:/^[^\s@]+@[^\s@]+\.[^\s@]+$/})}/>
        {errors.email && <span>Valid email required</span>}<br/>
        <input type="password" placeholder="Password" {...register("password",{required:true, minLength:6})}/>
        {errors.password && <span>Password min 6 chars</span>}<br/>
        <select {...register("role",{required:true})}>
          <option value="">Select Role</option>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
        {errors.role && <span>Role required</span>}<br/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
