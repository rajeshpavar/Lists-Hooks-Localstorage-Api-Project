import { createSlice } from "@reduxjs/toolkit";

const CountSlicer=createSlice({
    name:'counter',
    initialState:{
        num:0
    },
    reducers:{
        add:(state)=>{
          state.num+=1
        },
          remove: (state) => {
      state.num -= 1;
    }

    }

 

})

export const {add,remove}=CountSlicer.actions;
export default CountSlicer.reducer;
