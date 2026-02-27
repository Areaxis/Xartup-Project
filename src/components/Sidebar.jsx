import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ open, setOpen }) => {
  const location = useLocation();

  return (
    <>
      {/* OVERLAY (mobile only) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-full w-64 z-50
          transform transition-transform duration-300
          border-r border-gray-200
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="p-4">
          <h2 className="text-xl font-bold mb-6">Menu</h2>

          <nav className="flex flex-col gap-2">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg ${
                location.pathname === "/"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setOpen(false)}
            >
              Companies
            </Link>

            <Link
              to="/lists"
              className={`px-4 py-2 rounded-lg ${
                location.pathname === "/lists"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setOpen(false)}
            >
              Lists
            </Link>

            <Link
              to="/saved"
              className={`px-4 py-2 rounded-lg ${
                location.pathname === "/saved"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setOpen(false)}
            >
              Saved Searches
            </Link>
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;