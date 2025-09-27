import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
export const LoginUser = createAsyncThunk(
    'login', 
    async ({email, password}, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:5000/auth/login`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                },
                //  credentials: 'include',
                body: JSON.stringify({email, password })
            });
            
            const data = await response.json();

            
            if (!response.ok) {
               
                return rejectWithValue(data.message || 'Sign-up failed');
            }
            
            
            if (data.token) {
                localStorage.setItem('token', data.token);
            }
            
            return data; 
        } catch (error) {
            
            return rejectWithValue(error.message);
        }
    }
);

const LoginSlice = createSlice({
    name: 'login', 
    initialState: {
        isLoading: false,
        data: null, 
        isSuccess: false,
        isError: false,
        error: null, 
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
            .addCase(LoginUser.pending, (state) => {
                
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.error = null;
            })
            .addCase(LoginUser.fulfilled, (state, action) => {
                
                state.isLoading = false;
                state.isSuccess = true;
                state.data = action.payload; 
                state.isError = false;
            })
            .addCase(LoginUser.rejected, (state, action) => {
                
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true; 
                state.error = action.payload; 
            });
    }
});

export const { resetSignupState } = LoginSlice.actions;
export default LoginSlice.reducer;