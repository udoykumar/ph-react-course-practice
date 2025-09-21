const getCartFormLocalStorage = () => {
  const storedCartString = localStorage.getItem("cart");
  if (storedCartString) {
    const storedCart = JSON.parse(storedCartString);
    return storedCart;
  }
  return [];
};

const saveCartToLocalStorage = (cart) => {
  const cartStringified = JSON.stringify(cart);
  localStorage.setItem("cart", cartStringified);
};

const addItemToCartLocalstorage = (id) => {
  const cart = getCartFormLocalStorage();
  cart.push(id);
  saveCartToLocalStorage(cart);
};

const removeFrom = (id) => {
  const storedCart = getCartFormLocalStorage();
  const remainingCart = storedCart.filter((storedId) => storedId != id);
  saveCartToLocalStorage(remainingCart);
};

export {
  getCartFormLocalStorage as getStoreCart,
  addItemToCartLocalstorage as addToStoreCart,
  removeFrom as removeFromCart,
};
