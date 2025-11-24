import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();

  return (
    <div className="bg-gray-800 text-white p-4 flex justify-between">
      <div className="text-xl font-bold">Inventory App</div>

      <div className="space-x-4">
        <Link to="/products">Products</Link>
        <button onClick={() => dispatch(logout())}>Logout</button>
      </div>
    </div>
  );
}
