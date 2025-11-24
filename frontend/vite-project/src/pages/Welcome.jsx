import Navbar from "../components/Navbar";

export default function Welcome() {
    return (
      <>
      <Navbar/>
       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-6">
        <div className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-10 max-w-lg w-full text-center border border-white/20">
  
        
          <h1 className="text-4xl font-extrabold text-white drop-shadow mb-4">
            Welcome to Admin
          </h1>
  
     
          <p className="text-white/80 text-lg mb-8">
            Manage products, users, and dashboard controls with ease.
          </p>
  
  
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/login"
              className="px-6 py-3 rounded-xl bg-white text-blue-700 font-semibold shadow-lg 
                         hover:bg-blue-50 active:scale-95 transition-all cursor-pointer"
            >
              Login
            </a>
  
            <a
              href="/products"
              className="px-6 py-3 rounded-xl bg-transparent border border-white text-white font-semibold 
                         shadow-lg hover:bg-white hover:text-blue-700 active:scale-95 transition-all cursor-pointer"
            >
              View Products
            </a>
          </div>
  
        </div>
      </div>
      </>
     
    );
  }
  