import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const logoutCode = createAsyncThunk('logout', async (_, { rejectWithValue }) => {
    try {
        const response = await fetch("http://localhost:5000/auth/logout", {
            method: "POST",
        });
        
        const data = await response.json();

        if (!response.ok) {
            return rejectWithValue(data.message || 'Logout failed');
        }

        localStorage.removeItem('token');
        
        return data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

const logoutSlice = createSlice({
    name: "logout",
    initialState: {
        isLoading: false,
        isSuccess: false,
        isError: false,
        message: ''
    },
    reducers: {
        resetLogoutState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(logoutCode.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
            })
            .addCase(logoutCode.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.message = action.payload.message || 'Logout successful';
            })
            .addCase(logoutCode.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload || 'Logout failed';
            });
    }
});

export const { resetLogoutState } = logoutSlice.actions;
export default logoutSlice.reducer;