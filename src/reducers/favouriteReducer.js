export const initialState = JSON.parse(localStorage.getItem("favourites")) || [];

export const favouriteReducer = (state, action) => {
    switch (action.type) {
        case "TOGGLE_FAVOURITE": {
            const isAlreadyFav = state.includes(action.payload);
            const newState = isAlreadyFav
                ? state.filter((id) => id !== action.payload)
                : [...state, action.payload];

            localStorage.setItem("favourites", JSON.stringify(newState));
            return newState;
        }
        default:
            return state;
    }
};
