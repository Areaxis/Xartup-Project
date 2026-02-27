import { useState, useMemo, useEffect } from "react";
import mockCompanies from "../data/mockCompanies";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addCompanyToList } from "../utils/listsSlice";
import { saveSearch } from "../utils/savedSlice";
import api from "../api/axios";

const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { lists } = useSelector((state) => state.lists);

  // READ URL PARAMS
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortField, setSortField] = useState("name");
  const [page, setPage] = useState(1);

  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showListPicker, setShowListPicker] = useState(false);
  const [enrichLoading, setEnrichLoading] = useState(null);

  const itemsPerPage = 5;

  // 🔥 APPLY URL PARAMS TO STATE
  useEffect(() => {
    const searchParam = searchParams.get("search") || "";
    const categoryParam = searchParams.get("category") || "";
    const sortParam = searchParams.get("sort") || "name";

    setSearch(searchParam);
    setCategoryFilter(categoryParam);
    setSortField(sortParam);
    setPage(1);
  }, [searchParams]);

  // ================= FILTER + SEARCH + SORT =================
  const filteredCompanies = useMemo(() => {
    let data = mockCompanies;

    if (search) {
      data = data.filter((company) =>
        company.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (categoryFilter) {
      data = data.filter(
        (company) => company.category === categoryFilter
      );
    }

    data = [...data].sort((a, b) => {
      if (a[sortField] < b[sortField]) return -1;
      if (a[sortField] > b[sortField]) return 1;
      return 0;
    });

    return data;
  }, [search, categoryFilter, sortField]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);

  const paginatedData = filteredCompanies.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  // ================= ADD TO LIST =================
  const openListSelector = (company) => {
    setSelectedCompany(company);
    setShowListPicker(true);
  };

  const handleAddToList = (listId) => {
    dispatch(addCompanyToList({ listId, companyId: selectedCompany.id }));
    setShowListPicker(false);
    setSelectedCompany(null);
  };

  // ================= SAVE SEARCH =================
  const handleSaveSearch = () => {
    dispatch(
      saveSearch({
        id: Date.now().toString(),
        search,
        categoryFilter,
        sortField
      })
    );
    alert("Search saved!");
  };

  // ================= ENRICH =================
  const handleEnrich = async (company) => {
    try {
      setEnrichLoading(company.id);

      const res = await api.post("/enrich", {
        url: company.website
      });

      alert(`Enriched: ${company.name}\n\nSummary: ${res.data.summary}`);
    } catch (err) {
      console.error(err);
      alert("Enrichment failed");
    } finally {
      setEnrichLoading(null);
    }
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Companies</h1>
        <p className="text-gray-500">Discover startups matching your thesis</p>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
        <input className="border rounded-lg px-4 py-2 w-full sm:w-64" />
        <select
          className="border rounded-lg px-4 py-2"
          value={categoryFilter}
          onChange={(e) => {
            setPage(1);
            setCategoryFilter(e.target.value);
          }}
        >
          <option value="">All Categories</option>
          <option value="Fintech">Fintech</option>
          <option value="SaaS">SaaS</option>
          <option value="Design">Design</option>
        </select>

        <select
          className="border rounded-lg px-4 py-2"
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
        >
          <option value="name">Sort by Name</option>
          <option value="employees">Sort by Employees</option>
          <option value="stage">Sort by Stage</option>
        </select>

        {/* SAVE SEARCH */}
        <button
          onClick={handleSaveSearch}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Save Search
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="min-w-[700px] w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Stage</th>
              <th className="px-4 py-3">Employees</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((company) => (
              <tr key={company.id} className="border-t hover:bg-gray-50">

                <td
                  className="px-4 py-3 font-medium text-blue-600 cursor-pointer"
                  onClick={() => navigate(`/companies/${company.id}`)}
                >
                  {company.name}
                </td>

                <td className="px-4 py-3">{company.category}</td>
                <td className="px-4 py-3">{company.location}</td>
                <td className="px-4 py-3">{company.stage}</td>
                <td className="px-4 py-3">{company.employees}</td>

                <td className="px-4 py-3 text-center space-x-2">

                  <button
                    onClick={() => openListSelector(company)}
                    className="px-3 py-1 text-xs rounded bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    Add to List
                  </button>

                  <button
                    onClick={() => handleEnrich(company)}
                    className="px-3 py-1 text-xs rounded bg-gray-200 hover:bg-gray-300"
                  >
                    {enrichLoading === company.id ? "..." : "Enrich"}
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex gap-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            className={`px-3 py-1 rounded ${
              page === index + 1 ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* LIST SELECT MODAL */}
      {showListPicker && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow w-80">
            <h2 className="font-bold mb-4">Add to List</h2>

            <div className="space-y-2">
              {lists.map((list) => (
                <button
                  key={list.id}
                  onClick={() => handleAddToList(list.id)}
                  className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100"
                >
                  {list.name}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowListPicker(false)}
              className="mt-4 text-sm text-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;