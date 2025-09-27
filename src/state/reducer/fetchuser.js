import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No authentication token found. Please log in.');
      }

      // Set token as cookie before making request
      document.cookie = `token=${token}; path=/; SameSite=Strict`;

      const response = await fetch("http://localhost:5000/auth/fetchUser/me", {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // This ensures cookies are sent
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to fetch user');
      }

      console.log('User data received:', data.user);
      return data.user || data;

    } catch (error) {
      return rejectWithValue(error.message || 'Network error');
    }
  }
);

const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        loading: false,
        error: null,
        success: false
    },
    reducers: {
        clearUser: (state) => {
            state.user = null;
            localStorage.removeItem('token');
            // Clear the cookie as well
            document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
            state.loading = false;
            state.error = null;
            state.success = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(fetchUser.fulfilled, (state, action) => {
                console.log('Payload received:', action.payload);
                state.loading = false;
                state.success = true;
                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;