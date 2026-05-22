import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    _id: "",
    name: "",
    email: "",
    role: "",
    image: "",
    isActive: false,
    lastLogin: "",
}

const userSlice = createSlice({
    name: "user",
    initialState: initialState,
    reducers: {
        login: (state, action) => {
            const { _id, name, email, role, image, isActive, lastLogin } = action.payload;
            state._id = _id || "";
            state.name = name || "";
            state.email = email || "";
            state.role = role || "";
            state.image = image || "";
            state.isActive = isActive || false;
            state.lastLogin = lastLogin || "";
        },
        
        logout: (state) => {
            state._id = "";
            state.name = "";
            state.email = "";
            state.role = "";
            state.image = "";
            state.isActive = false;
            state.lastLogin = "";
        },
        
        updateProfile: (state, action) => {
            const updates = action.payload;
            if (updates.name !== undefined) state.name = updates.name;
            if (updates.email !== undefined) state.email = updates.email;
            if (updates.role !== undefined) state.role = updates.role;
            if (updates.image !== undefined) state.image = updates.image;
            if (updates.isActive !== undefined) state.isActive = updates.isActive;
        },
        
    }
})

export const { 
    login, 
    logout, 
    updateProfile, 
} = userSlice.actions;

export default userSlice.reducer;