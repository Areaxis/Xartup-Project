import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

const Dashboard = () => {
  const { id } = useParams();

  const [company, setCompany] = useState(null);
  const [enriched, setEnriched] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCompany();
  }, [id]);

  const fetchCompany = async () => {
    try {
      const res = await api.get(`/companies/${id}`);
      setCompany(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleEnrich = async () => {
    try {
      setLoading(true);

      const res = await api.post("/enrich", {
        url: company.website,
      });

      setEnriched(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  if (!company) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{company.name}</h1>
        <p className="text-gray-500">{company.website}</p>
      </div>

      <button
        onClick={handleEnrich}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        {loading ? "Enriching..." : "Enrich Company"}
      </button>

      {enriched && (
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <div>
            <h2 className="font-semibold text-lg">Summary</h2>
            <p className="text-gray-700">{enriched.summary}</p>
          </div>

          <div>
            <h2 className="font-semibold text-lg">What they do</h2>
            <ul className="list-disc ml-6 text-gray-700">
              {enriched.whatTheyDo.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-lg">Keywords</h2>
            <div className="flex flex-wrap gap-2">
              {enriched.keywords.map((k, i) => (
                <span
                  key={i}
                  className="bg-gray-200 px-2 py-1 rounded text-sm"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;