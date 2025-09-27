import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const verifyCode = createAsyncThunk('verifyCode', async (data) => {
    const response = await fetch(`http://localhost:5000/auth/verify`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
    
    const code = await response.json();

    if (!response.ok) {
        // For rejected case, throw an error with the message
        throw new Error(code.message || 'Verification failed');
    }

     if (code.token) {
                localStorage.setItem('token', code.token);
            }
    return code;
});

const verifySlice = createSlice({
    name: "verify",
    initialState: {
        isLoading: false,
        isSuccess: false,
        isError: false,
        data: null,
        errorMessage: ''
    },
    reducers: {
        resetSignupState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.errorMessage = '';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(verifyCode.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.errorMessage = '';
            })
            .addCase(verifyCode.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isError = false;
                state.isSuccess = true;
                state.data = action.payload;
            })
            .addCase(verifyCode.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.isSuccess = false;
                state.errorMessage = action.error.message;
            });
    }
});

export const { resetSignupState } = verifySlice.actions;
export { verifyCode };
export default verifySlice.reducer;