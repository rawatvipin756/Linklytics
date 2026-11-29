import {useState} from "react";
import {useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Dashboard=()=> {
  const [urls, setUrls] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const filteredUrls = urls.filter((url) => {
  return (
    url.originalUrl.toLowerCase().includes(searchTerm.toLowerCase()) ||
    url.shortCode.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const sortedUrls = [...filteredUrls].sort((a, b) => {
    if (sortBy === "clicks") {
      return b.clicks - a.clicks;
    }

    if (sortBy === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sortBy === "oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }

    return 0;
  });

  const totalUrls = urls.length;

const totalClicks = urls.reduce(
  (total, url) => total + url.clicks,
  0
);

const averageClicks = totalUrls > 0
  ? (totalClicks / totalUrls).toFixed(1)
  : 0;

  useEffect(()=> {
    const fetchUrls=async()=> {
      try{
        const token=localStorage.getItem("token");
        const response=await axios.get(
          "https://linklytics-qqbz.onrender.com/api/urls",{
            headers:{
              Authorization:`Bearer ${token}`
            }
          }
        );
        setUrls(response.data.urls);
      }catch(error){
        console.error("Error fetching URLs:",error);
      }finally {
        setLoading(false);
      }
    };
    fetchUrls();
  },[]);

  const handleDelete=async(id)=> {
    const confirmDelete=window.confirm(
      "Are you sure you want to delete this URL?"
    );
    if(!confirmDelete){
      return;
    }
    setDeletingId(id);
    try{
      const token=localStorage.getItem("token");
      const response = await axios.delete(
        `https://linklytics-qqbz.onrender.com/api/urls/${id}`,{
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );
      setUrls((prevUrls)=> 
        prevUrls.filter((url)=>url._id!==id)
      );
      toast.success("URL deleted successfully!");
    }catch(error){
      console.error("Error deleting URL:",error);
      toast.error("Failed to delete URL!");
    }finally{
      setDeletingId(null);
    }
  };

  const handleCopy=async(shortCode)=> {
    const shortUrl = `https://linklytics-qqbz.onrender.com/${shortCode}`;
    try{
      await navigator.clipboard.writeText(shortUrl);
      toast.success("URL copied successfully!");
    }catch(error) {
      console.error("Error copying URL:", error);
      toast.error("Failed to copy URL!");
    }
  }

  
return (
  <div className="min-h-screen bg-slate-950 text-white">
    <main className="max-w-5xl w-full mx-auto px-6 py-10">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 mb-10">
  <div>
    <h2 className="text-3xl font-bold">Dashboard</h2>
    <p className="text-slate-400 mt-2">
      Manage and track your shortened URLs
    </p>
  </div>

  <button
    onClick={() => navigate("/")}
    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-medium transition"
  >
    + Create URL
  </button>
</header>

<section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

  <div className="flex justify-between items-center mb-6">
    <div>
      <h3 className="text-xl font-semibold">Your URLs</h3>
      <p className="text-slate-400 text-sm mt-1">
        Manage and track your shortened links
      </p>
    </div>
    <span className="text-sm text-slate-400">
      {totalUrls} links
    </span>
  </div>

  {loading ? (
    <p className="text-slate-400 py-8 text-center">
      Loading URLs...
    </p>
  ) : urls.length === 0 ? (
    <div className="text-center py-12">
      <p className="text-slate-300 text-lg font-medium">
        No URLs found
      </p>
      <p className="text-slate-500 text-sm mt-2">
        Create your first short URL to get started!
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-5 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
      >
        Create URL
      </button>
      
    </div>
    
  ) : (
    
    <div className="overflow-x-auto">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* Search bar */}
        <input
          type="text"
          placeholder="Search by original URL or short code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:flex-1 px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
        />

        {/* Sorting dropdown */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full md:w-48 px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="clicks">Most Clicks</option>
        </select>
      </div>

      {urls.length === 0 ? (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
    <div className="text-5xl mb-4">🔗</div>

    <h2 className="text-2xl font-bold text-white mb-3">
      No URLs Yet!
    </h2>

    <p className="text-slate-400 mb-6">
      Start shortening your long URLs and track their performance.
    </p>

    <Link
      to="/"
      className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium"
    >
      Create Your First Short URL
    </Link>
  </div>
) : (
  <>
    {/* Keep your existing search bar and sorting dropdown here */}

    {/* Keep your existing table here */}
    <div className="w-full overflow-x-auto rounded-xl">
    <table className="w-full text-left min-w-187.5">
        <thead>
          <tr className="text-slate-400 text-sm border-b border-slate-700">
            <th className="py-4 px-3 font-medium">Original URL</th>
            <th className="py-4 px-3 font-medium">Short URL</th>
            <th className="py-4 px-3 font-medium">Clicks</th>
            <th className="py-4 px-3 font-medium">Created</th>
            <th className="py-4 px-3 font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredUrls.length===0?(
            <tr>
              <td colSpan="5" className="text-center py-8 text-slate-400">
                No URLs found.
              </td>
            </tr>
          ):(
            sortedUrls.map((url) => (
            <tr
              key={url._id}
              className="border-b border-slate-800 hover:bg-slate-800/60 transition"
            >
              <td className="py-5 px-3 max-w-55">
                <p className="text-slate-200 truncate" title={url.originalUrl}>
                  {url.originalUrl}
                </p>
              </td>

              <td className="py-5 px-3">
                <a
                  href={`https://linklytics-qqbz.onrender.com/${url.shortCode}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:text-blue-300"
                >
                  {url.shortCode}
                </a>
              </td>

              <td className="py-5 px-3">
                <span className="bg-blue-950 text-blue-300 px-3 py-1 rounded-full text-sm">
                  {url.clicks}
                </span>
              </td>

              <td className="py-5 px-3 text-slate-400 text-sm">
                {new Date(url.createdAt).toLocaleDateString()}
              </td>

              <td className="py-5 px-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(url.shortCode)}
                    className="bg-emerald-600 hover:bg-emerald-700 px-3 py-2 rounded-lg text-sm"
                  >
                    Copy
                  </button>

                  <button
                    onClick={() => navigate(`/analytics/${url.shortCode}`)}
                    className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleDelete(url._id)}
                    disabled={deletingId === url._id}
                    className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-3 py-2 rounded-lg text-sm"
                  >
                    {deletingId === url._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </td>
            </tr>
          )))}
        </tbody>

      </table>
      </div>
  </>
)}

      
    </div>
  )}

</section>


    </main>
  </div>
);

}

export default Dashboard;