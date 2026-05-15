import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { del, get, post } from '@/api/base';
import { TaskRowData } from '@/app/component/ContactType';
interface ActivitiesState {
    activitiesData: any;
    dealerData: any;
    loading: 'idle' | 'pending' | 'fulfilled' | 'rejected';
    error: string | null;
    isLoader: boolean,
    pagination: number,
}

const initialState: ActivitiesState = {
    activitiesData: null,
    dealerData: null,
    loading: 'idle',
    error: null,
    isLoader: false,
    pagination: 0
};


export const getActivitiesData = createAsyncThunk(
    "getActivitiesData",
    async (date?: string) => {
        try {
            const response = await get<TaskRowData[]>(`activities${date ? `?${date}` : ''}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);
export const getActivitiesCapturedData = createAsyncThunk(
    "getActivitiesCapturedData",
    async () => {
        try {
            const response = await get<TaskRowData[]>(`activities?trackingType=captured`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const getActivitiesUserIDData = createAsyncThunk(
    "getActivitiesUserIDData",
    async (id: any) => {
        try {
            const response = await get<TaskRowData[]>(`activities?userId=${id}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);
export const getActivitiesDealerIdData = createAsyncThunk(
    "getActivitiesDealerIdData",
    async (id: any) => {
        try {
            const response = await get<TaskRowData[]>(`activities?dealerId=${id}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const addActivitiesData = createAsyncThunk(
    "/addActivitiesData", async (body: any) => {
        try {
            const response = await post('tasks', body);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);

export const deleteActivitiesData = createAsyncThunk(
    "/deleteActivitiesData", async (ids: any) => {
        try {
            const response = await del(`activities?ids=${ids}`);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);

const activitiesSlice = createSlice({
    name: 'activities',
    initialState,
    reducers: {
        setPagination: (state, action) => {
            state.pagination = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getActivitiesData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getActivitiesData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.activitiesData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getActivitiesData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getActivitiesCapturedData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getActivitiesCapturedData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.activitiesData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getActivitiesCapturedData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getActivitiesUserIDData.pending, (state) => {
                state.loading = 'pending';
                // state.isLoader = true;
            })
            .addCase(getActivitiesUserIDData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.activitiesData = action.payload;
                state.error = null;
                // state.isLoader = false;
            })
            .addCase(getActivitiesUserIDData.rejected, (state, action) => {
                // state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getActivitiesDealerIdData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getActivitiesDealerIdData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.dealerData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getActivitiesDealerIdData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(deleteActivitiesData.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(deleteActivitiesData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.error = null;
            })
            .addCase(deleteActivitiesData.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
    },
});

export const { setPagination } = activitiesSlice.actions;
export default activitiesSlice.reducer;