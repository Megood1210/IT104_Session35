import { configureStore } from "@reduxjs/toolkit";
import countSlice from "./slices/countSlice";
import randomSlice from "./slices/randomSlice";
import colorSlice from "./slices/colorSlice";
import viewSlice from "./slices/viewSlice";
import menuSlice from "./slices/menuSlice";
import languageSlice from "./slices/languageSlice";
const store = configureStore({
    reducer: {
        // users: userSlice
        // count: countSlice
        // random: randomSlice
        // color: colorSlice
        // view: viewSlice
        // menu: menuSlice
        language: languageSlice,
    }
})
export default store;