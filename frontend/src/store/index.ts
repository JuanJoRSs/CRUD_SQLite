import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice'; // Importa el reducer que acabamos de crear

// 1. Configura y crea la 'store'
export const store = configureStore({
  reducer: {
    authenticator: authReducer, // Registra nuestro 'slice'
  },
});

// 2. Exporta los tipos de TypeScript (para que funcionen los hooks)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;