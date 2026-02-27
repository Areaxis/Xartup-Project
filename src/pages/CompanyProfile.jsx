import { useParams } from "react-router-dom";
import { useState } from "react";
import mockCompanies from "../data/mockCompanies";
import api from "../api/axios";

const CompanyProfile = () => {
  const { id } = useParams();

  const company = mockCompanies.find(c => c.id === id);

  const [enrichment, setEnrichment] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!company) {
    return <p className="text-red-500">Company not found</p>;
  }

  const handleEnrich = async () => {
    try {
      setLoading(true);

      const res = await api.post("/enrich", {
        url: company.website
      });

      setEnrichment(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to enrich company");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">{company.name}</h1>
        <p className="text-gray-500">{company.website}</p>
      </div>

      {/* ENRICH BUTTON */}
      <button
        onClick={handleEnrich}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        {loading ? "Enriching..." : "Enrich"}
      </button>

      {/* ENRICHMENT RESULTS */}
      {enrichment && (
        <div className="bg-white p-6 rounded-xl shadow space-y-4">

          <div>
            <h2 className="font-semibold">Summary</h2>
            <p>{enrichment.summary}</p>
          </div>

          <div>
            <h2 className="font-semibold">What they do</h2>
            <ul className="list-disc ml-5">
              {enrichment.whatTheyDo?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Keywords</h2>
            <div className="flex gap-2 flex-wrap">
              {enrichment.keywords?.map((k, i) => (
                <span key={i} className="bg-gray-200 px-2 py-1 rounded">
                  {k}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-semibold">Signals</h2>
            <ul className="list-disc ml-5">
              {enrichment.signals?.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Sources</h2>
            <ul className="text-blue-600 underline text-sm">
              {enrichment.sources?.map((s, i) => (
                <li key={i}>
                  <a href={s} target="_blank">{s}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      )}
    </div>
  );
};

export default CompanyProfile;