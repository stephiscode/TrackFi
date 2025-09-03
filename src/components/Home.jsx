import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();


  return (
    <div className="h-screen flex flex-col items-center justify-center bg-emerald-500 ">
        <h1 className="text-4xl font-bold text-white-400">TrackFi</h1>
            <p className="text-lg font-medium text-slate-200 mb-3">Smart tracking for smarter spending</p>
            <hr className="w-20 border-2 border-black rounded mb-6" />
            <button 
            onClick={() => navigate("/add-transaction")}
             className="bg-black text-slate-400 font-bold px-4 py-2 rounded-lg hover:bg-gray-800">Track</button>
    </div>
  )
}


export default Home;
