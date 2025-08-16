import { configureStore } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { persistStore } from 'redux-persist';
import allReducer from './reducer'; 

const allPersistConfig = {
  key: 'all',
  storage: storage,
};

const rootReducer = {
  all: persistReducer(allPersistConfig, allReducer),
};

const store = configureStore({
  reducer: rootReducer,
});

const persistor = persistStore(store);

export { store, persistor };