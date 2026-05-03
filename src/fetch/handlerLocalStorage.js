class HandlerLocalStorage {
  getItem(key) {
    return localStorage.getItem(key) || null;
  }
  setItem(key, value) {
    localStorage.setItem(key, value);
  }
  removeItem(key) {
    localStorage.removeItem(key);
  }
}
export const handlerLocalStorage = new HandlerLocalStorage();
