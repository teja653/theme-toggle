import { combineReducers } from "redux";
import themeReducer from "./themeReducer";
export default combineReducers({ themeState: themeReducer });