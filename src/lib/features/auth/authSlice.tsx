import { get, post, postFormData } from '@/api/base';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface AuthState {
    user: any;
    singleUser: any;
    allUser: any;
    managerData: any;
    loading: 'idle' | 'pending' | 'fulfilled' | 'rejected';
    error: string | null;
    isLoader: boolean,
}

const initialState: AuthState = {
    user: null,
    singleUser: null,
    allUser: null,
    managerData: null,
    loading: 'idle',
    error: null,
    isLoader: false,
};

export const authLogin = createAsyncThunk(
    "/authLogin", async (body: any) => {
        try {
            const response = await post('users/login', body);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);

export const changePassword = createAsyncThunk(
    "/changePassword", async (body: any, { rejectWithValue }) => {
        try {
            const response = await post('users/passchange', body);
            return response;
        } catch (error: any) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const getUser = createAsyncThunk(
    "/getUser", async () => {
        try {
            const response = await get('users');
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);
export const getSingleUser = createAsyncThunk(
    "/getSingleUser", async (id: any) => {
        try {
            const response = await get(`users/${id}`);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);

export const roleWiseGetUser = createAsyncThunk(
    "/roleWiseGetUser", async (role: string) => {
        try {
            const response = await get(`users?role=${role}`);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);
export const getManagerData = createAsyncThunk(
    "/getManagerData", async () => {
        try {
            const response = await get(`users?role=manager`);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);

export const updateUserImage = createAsyncThunk(
    "/updateUserImage", async (body: any) => {
        try {
            const response = await postFormData('users/updateProfilePicture', body);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(authLogin.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(authLogin.fulfilled, (state, action) => {
                state.isLoader = false;
                state.loading = 'fulfilled';
                state.user = action.payload;
                state.error = null;
            })
            .addCase(authLogin.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(changePassword.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(changePassword.fulfilled, (state, action) => {
                state.isLoader = false;
                state.loading = 'fulfilled';
                state.error = null;
            })
            .addCase(changePassword.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getUser.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(getUser.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.allUser = action.payload;
                state.error = null;
            })
            .addCase(getUser.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getSingleUser.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(getSingleUser.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.singleUser = action.payload;
                state.error = null;
            })
            .addCase(getSingleUser.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(roleWiseGetUser.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(roleWiseGetUser.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.allUser = action.payload;
                state.error = null;
            })
            .addCase(roleWiseGetUser.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getManagerData.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(getManagerData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.managerData = action.payload;
                state.error = null;
            })
            .addCase(getManagerData.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(updateUserImage.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(updateUserImage.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.error = null;
            })
            .addCase(updateUserImage.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            });
    }
});


export default authSlice.reducer;
