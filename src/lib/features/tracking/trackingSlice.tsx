import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TrackingRowData } from '@/app/component/ContactType';
import { del, get } from '@/api/base';

interface TrackingState {
    TrackingData: any;
    TrackingDetailData: any;
    loading: 'idle' | 'pending' | 'fulfilled' | 'rejected';
    error: string | null;
    isLoader: boolean,
}

const initialState: TrackingState = {
    TrackingData: null,
    TrackingDetailData: null,
    loading: 'idle',
    error: null,
    isLoader: false,
};


export const getTackingData = createAsyncThunk(
    "getTackingData",
    async () => {
        try {
            const response = await get<TrackingRowData[]>(`sales-person/tracking`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const getTackingDetailData = createAsyncThunk(
    "getTackingDetailData",
    async (id: any) => {
        try {
            const response = await get<TrackingRowData[]>(`sales-person/tracking/user/${id}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const deleteTackingData = createAsyncThunk(
    "/deleteTackingData", async (ids: any) => {
        try {
            const response = await del(`activities?ids=${ids}`);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);

const trackingSlice = createSlice({
    name: 'tracking',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getTackingData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getTackingData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.TrackingData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getTackingData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getTackingDetailData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getTackingDetailData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.TrackingDetailData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getTackingDetailData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(deleteTackingData.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(deleteTackingData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.error = null;
            })
            .addCase(deleteTackingData.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
    },
});

export default trackingSlice.reducer;