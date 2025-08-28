import { useEffect, useState } from "react";
import { getOverview } from "../utils/api";

const OverviewPage = () => {
  const [overview, setOverview] = useState([]);

  useEffect(() => {
    getOverview()
      .then(res => setOverview(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {overview.map((item) => (
          <div key={item._id} className="bg-purple-600 text-white p-4 rounded-xl shadow-lg">
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverviewPage;
