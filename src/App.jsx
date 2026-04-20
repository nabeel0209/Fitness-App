import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  const fetchApiData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/dbUsers");
      setData(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchApiData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg font-medium text-gray-900">Users</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              All registered users from database
            </p>
          </div>
          <span className="text-xs font-medium bg-blue-50 text-blue-600 px-3 py-1 rounded-md">
            {data.length} records
          </span>
        </div>

        {/* Form */}

        <form method="POST"></form>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Age
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Password
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3.5 flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-medium shrink-0">
                      {user.name?.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="font-medium text-gray-900">
                      {user.name}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-gray-500">{user.age}</td>
                  <td className="px-4 py-3.5 text-gray-500">{user.email}</td>
                  <td className="px-4 py-3.5">
                    <span className="font-mono text-xs bg-gray-100 text-gray-400 px-2 py-0.5 rounded border border-gray-200">
                      ••••••••
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
