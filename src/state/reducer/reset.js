import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const resetUser = createAsyncThunk(
    'reset/password',
    // CORRECTED: Removed email from parameters
    async ({ password, token }, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:5000/auth/reset-password/${token}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                // CORRECTED: Body only contains the password now
                body: JSON.stringify({ password })
            });

            const data = await response.json();

            if (!response.ok) {
                return rejectWithValue(data.message || 'Password reset failed');
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const resetSlice = createSlice({
    name: 'reset',
    initialState: {
        isLoading: false,
        isSuccess: false,
        isError: false,
        error: null,
    },
    reducers: {
        resetState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(resetUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(resetUser.fulfilled, (state) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.isError = false;
                state.error = null;
            })
            .addCase(resetUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.error = action.payload;
            });
    }
});

export const { resetState } = resetSlice.actions;
export default resetSlice.reducer;