import { createSlice } from "@reduxjs/toolkit";

const Counter=createSlice({
    name:"cart",
    initialState:{
        items:[],
        totalPrice:0,
    },
    reducers:{
        Addcart:(state,action)=>{
            const Data=action.payload
            state.items.push(Data)
        },
        removeCart:(state,action)=>{
            const itemindex=action.payload;
            state.items=state.items.filter((_,index)=> index!==itemindex)
        },
         calculatePrice:(state)=>{
            let price=0;
            state.items.forEach((item)=>{
                price +=item.price
            })
            state.totalPrice=price
        }
    }
})
export const {Addcart,removeCart,calculatePrice}=Counter.actions
export default Counter.reducer