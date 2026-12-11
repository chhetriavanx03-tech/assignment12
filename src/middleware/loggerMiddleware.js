const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Action Dispatched:", action.type);

  console.log("Previous State:", store.getState());

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

export default loggerMiddleware;