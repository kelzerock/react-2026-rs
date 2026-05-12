class HandlerLocalStorage {
  getItem(key: string) {
    return localStorage.getItem(key) || null;
  }

  setItem(key: string, value: string) {
    localStorage.setItem(key, value);
  }

  removeItem(key: string) {
    localStorage.removeItem(key);
  }
}

export const handlerLocalStorage = new HandlerLocalStorage();
