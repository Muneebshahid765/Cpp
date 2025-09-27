import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"

export const deleteitem = createAsyncThunk('deleteitem',async(id)=>{
  
      const token = localStorage.getItem('token');

      if (!token) {
        return ('No authentication token found. Please log in.');
      }

  const headers = {
    
      'Authorization': `Bearer ${token}`
  }

     const response =await fetch(`http://localhost:5000/user/delete/${id}`,{
        method:'DELETE',
        headers:headers
        
     })
     const json= await response.json();
     console.log(json);
      return json;
})
const deleteSlice=createSlice({
   
        name:'deleteitem',

       initialState:{
        isLoading: false,
         data: null,
        isError: false,
        isSuccess: false
       },
        reducers:{
         delitem:(state)=>{
             state.isSuccess = false;
             state.isError = false;
             state.data = null;
         }
    },
    extraReducers:(builder)=>{
        builder.addCase(deleteitem.pending,(state)=>{
            state.isLoading=true,
            state.isSuccess=false,
            state.isError=false
        })
        builder.addCase(deleteitem.fulfilled,(state,action)=>{
            state.isLoading=false
            state.isSuccess=true
            state.data=action.payload
            state.isError=false
        })
        builder.addCase(deleteitem.rejected,(state)=>{
            state.isLoading=false
            state.isSuccess=false
            state.isError=true
        })
    }

})
export const {delitem}=deleteSlice.actions
export default deleteSlice.reducer