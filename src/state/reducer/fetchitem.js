import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"

export const fetchitem = createAsyncThunk('fetchitem',async()=>{

    
     const response =await fetch('http://localhost:5000/user/fetchitems',{
        method:'GET',
        headers: { 
        'Content-Type': "application/json",
      },
     })
     const json= await response.json();
     console.log(json);
      return json;
})
const fetchSlice=createSlice({
   
        name:'fetchitem',

       initialState:{
        isLoading: false,
         data: null,
        isError: false,
        isSuccess: false
       },
        reducers:{
         setitem:(state)=>{
             state.isSuccess = false;
             state.isError = false;
             state.data = null;
         }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchitem.pending,(state)=>{
            state.isLoading=true,
            state.isSuccess=false,
            state.isError=false
        })
        builder.addCase(fetchitem.fulfilled,(state,action)=>{
            state.isLoading=false
            state.isSuccess=true
            state.data=action.payload
            state.isError=false
        })
        builder.addCase(fetchitem.rejected,(state)=>{
            state.isLoading=false
            state.isSuccess=false
            state.isError=true
        })
    }

})
export const {setitem}=fetchSlice.actions
export default fetchSlice.reducer