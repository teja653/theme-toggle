const initialState = { theme: "light" };
export const TOGGLE_THEME = "TOGGLE_THEME";
export default function themeReducer(state = initialState, action) {
    switch (action.type) {
        case TOGGLE_THEME: return { ...state,
             theme: state.theme === "light" ? "dark" : "light" };
        default: 
        return state;
    }
}