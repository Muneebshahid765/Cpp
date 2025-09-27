import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const forgotUser = createAsyncThunk(
    'forgot',
    async ({ email }, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:5000/auth/forgot-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok) {
                return rejectWithValue(data.message || 'Forgot password request failed');
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const forgotSlice = createSlice({
    name: 'forgot',
    initialState: {
        isLoading: false,
        isSuccess: false,
        isError: false,
        error: null,
        // Removed 'data' and 'token' as they are not needed and insecure to handle here
    },
    reducers: {
        resetSignupState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(forgotUser.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.error = null;
            })
            .addCase(forgotUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                 state.data=action.payload
            })
            .addCase(forgotUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.error = action.payload;
            });
    }
});

export const { resetSignupState } = forgotSlice.actions;
export default forgotSlice.reducer;