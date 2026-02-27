import { useSelector, useDispatch } from "react-redux";
import { deleteSearch } from "../utils/savedSlice";
import { useNavigate } from "react-router-dom";

const SavedPage = () => {
  const { searches } = useSelector((state) => state.saved);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const applySearch = (searchObj) => {
    const params = new URLSearchParams();

    if (searchObj.search) params.append("search", searchObj.search);
    if (searchObj.categoryFilter) params.append("category", searchObj.categoryFilter);
    if (searchObj.sortField) params.append("sort", searchObj.sortField);

    navigate(`/?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Saved Searches</h1>

      {searches.length === 0 ? (
        <p className="text-gray-500">No saved searches yet</p>
      ) : (
        <div className="space-y-4">
          {searches.map((s) => (
            <div
              key={s.id}
              className="bg-white p-4 rounded-xl shadow flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 hover:shadow-md transition"
            >
              {/* LEFT */}
              <div>
                <p className="font-medium">
                  {s.search || "All companies"}
                </p>

                <p className="text-sm text-gray-500">
                  {s.categoryFilter || "All categories"} • sorted by {s.sortField}
                </p>
              </div>

              {/* RIGHT BUTTONS */}
              <div className="flex gap-2">
                <button
                  onClick={() => applySearch(s)}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm
                             transition transform hover:bg-blue-700 hover:scale-105 active:scale-95"
                >
                  Apply
                </button>

                <button
                  onClick={() => dispatch(deleteSearch(s.id))}
                  className="px-4 py-2 rounded-lg border border-red-300 text-red-500 text-sm
                             transition transform hover:bg-red-50 hover:scale-105 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedPage;