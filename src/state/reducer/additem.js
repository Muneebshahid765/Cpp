import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const additem = createAsyncThunk('additem', async (formData) => {
  
   const token = localStorage.getItem('token');

      // 2. Check if the token exists. If not, the user is not logged in.
      if (!token) {
        return ('No authentication token found. Please log in.');
      }

  const headers={
      'Authorization': `Bearer ${token}`
  }
  const response = await fetch('http://localhost:5000/user/addItem', {
    method: 'POST',
    headers: headers,
    body: formData
  });
  
  if (!response.ok) {
    throw new Error('Add item failed');
  }
  
  const json = await response.json(); // Added await
  console.log('Success', json);
  return json; // Return the data to be stored in state
});

const addSlice = createSlice({
name: 'additem',
  initialState: {
    isLoading: false,
    data: null,
    isError: false,
    isSuccess: false
  },
  reducers: { // Changed from 'reducer' to 'reducers'
    resetSignupState: (state) => {
      state.isSuccess = false;
      state.isError = false;
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(additem.pending, (state) => {
      state.isLoading = true; // Fixed case
      state.isError = false;
      state.isSuccess = false;
    });
    builder.addCase(additem.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.isError = false; // Fixed property name
      state.isSuccess = true;
    });
    builder.addCase(additem.rejected, (state, action) => {
      state.isError = true;
      state.isLoading = false;
      state.isSuccess = false; 
      state.error = action.error.message; 
    });
  }
});

export const { resetSignupState } = addSlice.actions; 
export default addSlice.reducer;