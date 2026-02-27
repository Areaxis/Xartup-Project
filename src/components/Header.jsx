import { useSelector, useDispatch } from "react-redux";
import { logout } from "../utils/authSlice";
import MenuIcon from "@mui/icons-material/Menu";

const Header = ({ toggleSidebar }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const letters = "Xartup".split("");

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-4 sm:px-6 shrink-0">

      {/* LEFT */}
      <div className="flex items-center gap-3">

        {/* BURGER */}
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <MenuIcon fontSize="small" />
        </button>

        {/* LOGO */}
        <h2 className="flex items-center text-xl sm:text-2xl font-extrabold tracking-tight select-none leading-none">
          {letters.map((letter, index) => (
            <span
              key={index}
              className="inline-block logo-letter text-gray-900"
              style={{
                animationDelay: `${index * 0.08}s`
              }}
            >
              {letter}
            </span>
          ))}
        </h2>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 sm:gap-4">

        {user && (
          <>
            <img
              src={user.avatar}
              alt="avatar"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border"
            />

            <button
              onClick={() => dispatch(logout())}
              className="px-3 py-1 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              Logout
            </button>
          </>
        )}

      </div>
    </header>
  );
};

export default Header;