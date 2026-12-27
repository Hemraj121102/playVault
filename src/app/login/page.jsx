export default function Login(){
    return(
        <>
           <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4 py-8">

          <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white">
                        Welcome Back
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm">
                        Login to your account
                    </p>
                </div>

                {/* Form */}
                <form className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm font-medium text-gray-300">
                                Password
                            </label>
                            <a href="#" className="text-sm text-purple-400 hover:text-purple-300">
                                Forgot password?
                            </a>
                        </div>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                        />
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="remember"
                            className="accent-purple-500 w-4 h-4"
                        />
                        <label htmlFor="remember" className="text-sm text-gray-400">
                            Remember me
                        </label>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                        Login
                    </button>

                </form>

                {/* Register */}
                <p className="text-center text-gray-400 text-sm mt-7">
                    Don't have an account?
                    <a href="/signup" className="text-purple-400 font-semibold ml-1 hover:text-purple-300">
                        Sign up
                    </a>
                </p>

            </div>
        </div>
           
        </>
    )
}