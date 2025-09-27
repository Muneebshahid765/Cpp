import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const updateuser = createAsyncThunk(
  'updateuser',
  async ({ id, name }) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      throw new Error('No authentication token found. Please log in.');
    }

    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }

    const response = await fetch(`http://localhost:5000/auth/update/${id}`, {
      method: 'PUT',
      headers: headers,
      body: JSON.stringify({ name }), // Properly stringify the name
    });
    
    if (!response.ok) {
      throw new Error('Failed to update user');
    }
    
    return await response.json();
  }
);

const updateUserSlice = createSlice({
  name: 'updateuser',
  initialState: {
    isLoading: false,
    data: null,
    isError: false,
    isSuccess: false,
  },
  reducers: {
    setuser: (state) => {
      state.isSuccess = false;
      state.isError = false;
      state.data = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(updateuser.pending, (state) => {
      state.isLoading = true;
      state.isSuccess = false;
      state.isError = false;
    });
    builder.addCase(updateuser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.data = action.payload;
    });
    builder.addCase(updateuser.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.error = action.error.message;
    });
  },
});

export const { setuser } = updateUserSlice.actions;
export default updateUserSlice.reducer;