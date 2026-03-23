export const initialState = {
  cart: [],
};

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const exists = state.cart.find(i => i.id === action.product.id);

      if (exists) {
        return {
          ...state,
          cart: state.cart.map(i =>
            i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.product, qty: 1 }],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(i => i.id !== action.id),
      };

    case "INCREASE_QTY":
      return {
        ...state,
        cart: state.cart.map(i =>
          i.id === action.id ? { ...i, qty: i.qty + 1 } : i
        ),
      };

    case "DECREASE_QTY":
      return {
        ...state,
        cart: state.cart
          .map(i => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i))
          .filter(i => i.qty > 0),
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
}