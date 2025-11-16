import { createSlice } from '@reduxjs/toolkit';

// 1. Define el tipo de datos que guardaremos
export interface AuthState {
  isAutenticated: boolean;
  userName: string;
  userRol: string;
}

// 2. Define el estado inicial (cuando nadie ha hecho login)
const initialAuthState: AuthState = {
  isAutenticated: false,
  userName: "",
  userRol: "",
};

// 3. Crea el 'Slice' (la lógica)
const authSlice = createSlice({
  name: 'authentication',
  initialState: initialAuthState,
  reducers: {
    // Esta es la acción 'login'
    login(state, action) {
      const userData = action.payload; // Recoge los datos (nombre y rol)
      state.isAutenticated = true;
      state.userName = userData.name;
      state.userRol = userData.rol;
    },
    // Esta es la acción 'logout'
    logout(state) {
      state.isAutenticated = false;
      state.userName = "";
      state.userRol = "";
    },
  },
});

// 4. Exporta las acciones para que otros archivos puedan usarlas
export const authActions = authSlice.actions;
// 5. Exporta el reducer para la store
export default authSlice.reducer;