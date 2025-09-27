import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  return (
    <nav style={{padding:"10px", background:"#1976d2", color:"#fff", display:"flex", justifyContent:"space-between"}}>
      <div><Link to="/" style={{color:"#fff"}}>HealthCare AI</Link></div>
      <div>
        <Link to="/about" style={{margin:"0 10px", color:"#fff"}}>About</Link>
        <Link to="/faq" style={{margin:"0 10px", color:"#fff"}}>FAQ</Link>
        {!user && <>
          <Link to="/register" style={{margin:"0 10px", color:"#fff"}}>Register</Link>
          <Link to="/login" style={{margin:"0 10px", color:"#fff"}}>Login</Link>
        </>}
        {user && <>
          {user.role === "doctor" && <Link to="/doctor-dashboard" style={{margin:"0 10px", color:"#fff"}}>Dashboard</Link>}
          {user.role === "patient" && <Link to="/symptoms" style={{margin:"0 10px", color:"#fff"}}>Check Symptoms</Link>}
          <button onClick={()=>dispatch(logout())} style={{margin:"0 10px", color:"#fff", background:"transparent", border:"none"}}>Logout</button>
        </>}
      </div>
    </nav>
  );
};

export default Navbar;
