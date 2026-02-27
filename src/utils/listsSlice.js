import { createSlice } from "@reduxjs/toolkit";

const loadFromStorage = () => {
  const data = localStorage.getItem("xartup_lists");
  return data ? JSON.parse(data) : [];
};

const saveToStorage = (lists) => {
  localStorage.setItem("xartup_lists", JSON.stringify(lists));
};

const listSlice = createSlice({
  name: "lists",
  initialState: {
    lists: loadFromStorage()
  },
  reducers: {
    createList: (state, action) => {
      const newList = {
        id: Date.now().toString(),
        name: action.payload,
        companyIds: []
      };
      state.lists.push(newList);
      saveToStorage(state.lists);
    },

    deleteList: (state, action) => {
      state.lists = state.lists.filter(l => l.id !== action.payload);
      saveToStorage(state.lists);
    },

    addCompanyToList: (state, action) => {
      const { listId, companyId } = action.payload;
      const list = state.lists.find(l => l.id === listId);
      if (!list.companyIds.includes(companyId)) {
        list.companyIds.push(companyId);
        saveToStorage(state.lists);
      }
    },

    removeCompanyFromList: (state, action) => {
      const { listId, companyId } = action.payload;
      const list = state.lists.find(l => l.id === listId);
      list.companyIds = list.companyIds.filter(id => id !== companyId);
      saveToStorage(state.lists);
    }
  }
});

export const {
  createList,
  deleteList,
  addCompanyToList,
  removeCompanyFromList
} = listSlice.actions;

export default listSlice.reducer;