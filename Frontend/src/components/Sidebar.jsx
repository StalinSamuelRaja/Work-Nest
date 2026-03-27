const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-base-100 shadow-md p-5">

      <h2 className="text-2xl font-bold mb-6">WorkNest 🚀</h2>

      <ul className="menu gap-2">

        <li>
          <a className="active">Dashboard</a>
        </li>

        <li>
          <a>Tasks</a>
        </li>

        <li>
          <a>Profile</a>
        </li>

        <li>
          <a
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
            className="text-red-500"
          >
            Logout
          </a>
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;