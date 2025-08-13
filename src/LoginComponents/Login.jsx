import forbg from "../icons/forbg.jpg";

const Login = () => {
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${forbg})` }}
    >
      
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Login
        </h2>

        <form>
          {/* Username */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Username"
              className="w-full px-4 py-3 rounded-full bg-gray-100 text-gray-800 placeholder-gray-500 outline-none border border-gray-300 focus:border-purple-500"
            />
            <span className="absolute right-4 top-3.5 text-gray-500">
              <i className="fas fa-user"></i>
            </span>
          </div>

          {/* Password */}
          <div className="relative mb-4">
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-full bg-gray-100 text-gray-800 placeholder-gray-500 outline-none border border-gray-300 focus:border-purple-500"
            />
            <span className="absolute right-4 top-3.5 text-gray-500">
              <i className="fas fa-lock"></i>
            </span>
          </div>

          {/* Remember me + Forgot password */}
          <div className="flex items-center justify-between text-sm mb-6">
            <label className="flex items-center text-gray-600">
              <input type="checkbox" className="mr-2" /> Remember me
            </label>
            <a href="#" className="text-purple-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Login button */}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-purple-600 text-white font-semibold shadow-md hover:bg-purple-700 transition"
          >
            Login
          </button>

          {/* Register link */}
          <p className="text-center text-gray-600 mt-6 text-sm">
            Don’t have an account?{" "}
            <a href="#" className="text-purple-600 hover:underline">
              Register
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
