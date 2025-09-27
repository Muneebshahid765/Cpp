import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
export const updateitem = createAsyncThunk(
    'updateitem',
    async ({ id, formData }) => {

        const token = localStorage.getItem('token');
    
          if (!token) {
            return ('No authentication token found. Please log in.');
          }
    
      const headers = {
        
          'Authorization': `Bearer ${token}`
      }

        const response = await fetch(`http://localhost:5000/user/update/${id}`, {
            method: 'PUT',
            headers:headers,
            body: formData,
        });
        const json = await response.json();
        return json;
    }
);

const updateSlice = createSlice({
    name: 'updateitem',
    initialState: {
        isLoading: false,
        data: null,
        isError: false,
        isSuccess: false,
    },
    reducers: {
       setitem:(state)=>{
                    state.isSuccess = false;
                    state.isError = false;
                    state.data = null;
                }
    },
    extraReducers: (builder) => {
        builder.addCase(updateitem.pending, (state) => {
            state.isLoading = true;
            state.isSuccess = false;
        });
        builder.addCase(updateitem.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.data = action.payload;
        });
        builder.addCase(updateitem.rejected, (state) => {
            state.isLoading = false;
            state.isError = true;
        });
    },
});

export const { setitem } = updateSlice.actions;
export default updateSlice.reducer;