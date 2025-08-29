import { combineReducers, configureStore } from "@reduxjs/toolkit";
import Counter from "../reducer/count"
import Reponsive from "../reducer/responsive"
import storage from "redux-persist/lib/storage"
import { persistReducer } from "redux-persist";

const config={
    key:"root",
    storage
}
const allreducers=combineReducers({
    cart:Counter,
    isopen:Reponsive
})
const alldata=persistReducer(config,allreducers)

const Store=configureStore({
    reducer:alldata
})
export default Store