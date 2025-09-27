import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const signupUser = createAsyncThunk(
    'signup', 
    async ({ name, email, password, role}, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:5000/auth/sign`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password,role})
            });
            
            const data = await response.json();

            if (!response.ok) {
               
                return rejectWithValue(data.message || 'Sign-up failed');
            }
            
            
            // if (data.token) {
            //     localStorage.setItem('token', data.token);
            // }
            
            return data; 
        } catch (error) {
            
            return rejectWithValue(error.message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth', 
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
            .addCase(signupUser.pending, (state) => {
                
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.error = null;
            })
            .addCase(signupUser.fulfilled, (state, action) => {
                
                state.isLoading = false;
                state.isSuccess = true;
                state.data = action.payload; 
                state.isError = false;
            })
            .addCase(signupUser.rejected, (state, action) => {
                
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true; 
                state.error = action.payload; 
            });
    }
});

export const { resetSignupState } = authSlice.actions;
export default authSlice.reducer;