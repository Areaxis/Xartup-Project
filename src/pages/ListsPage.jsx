import { useSelector, useDispatch } from "react-redux";
import {
  createList,
  deleteList,
  removeCompanyFromList
} from "../utils/listsSlice";
import { useState } from "react";
import mockCompanies from "../data/mockCompanies";

import DeleteIcon from "@mui/icons-material/Delete";

const ListsPage = () => {
  const { lists } = useSelector((state) => state.lists);
  const dispatch = useDispatch();

  const [name, setName] = useState("");

  const handleCreate = () => {
    if (!name.trim()) return;
    dispatch(createList(name.trim()));
    setName("");
  };

  return (
    <div className="space-y-6">

      {/* TITLE */}
      <div>
        <h1 className="text-2xl font-bold">Lists</h1>
        <p className="text-gray-500">Organize companies into research buckets</p>
      </div>

      {/* CREATE LIST */}
      <div className="flex gap-2 flex-wrap">
        <input
          className="border px-4 py-2 rounded-lg w-64 max-w-full"
          placeholder="New list name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Create
        </button>
      </div>

      {/* EMPTY STATE */}
      {lists.length === 0 && (
        <p className="text-gray-400 text-sm">No lists created yet</p>
      )}

      {/* LIST CARDS */}
      {lists.map((list) => {
        const companiesInList = mockCompanies.filter((company) =>
          list.companyIds.includes(company.id)
        );

        return (
          <div
            key={list.id}
            className="bg-white p-4 rounded-xl shadow border"
          >
            {/* HEADER */}
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-lg">{list.name}</h2>

              <button
                onClick={() => dispatch(deleteList(list.id))}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm 
                           bg-red-50 text-red-600 hover:bg-red-100 transition"
              >
                <DeleteIcon style={{ fontSize: 18 }} />
                Delete
              </button>
            </div>

            {/* COMPANY LIST */}
            <div className="space-y-2">
              {companiesInList.length === 0 ? (
                <p className="text-gray-400 text-sm">No companies yet</p>
              ) : (
                companiesInList.map((company) => (
                  <div
                    key={company.id}
                    className="flex justify-between items-center text-sm border-t pt-2"
                  >
                    <span className="font-medium text-gray-700">
                      {company.name}
                    </span>

                    <button
                      onClick={() =>
                        dispatch(
                          removeCompanyFromList({
                            listId: list.id,
                            companyId: company.id
                          })
                        )
                      }
                      className="p-1.5 rounded-md hover:bg-red-50 text-red-500 hover:text-red-700 transition"
                    >
                      <DeleteIcon style={{ fontSize: 18 }} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ListsPage;