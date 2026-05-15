import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { AttendanceRowData } from '@/app/component/ContactType';
import { del, get } from '@/api/base';

interface AttandanceState {
    AttendanceData: any;
    AttendanceDetail: any;
    loading: 'idle' | 'pending' | 'fulfilled' | 'rejected';
    error: string | null;
    isLoader: boolean,
}

const initialState: AttandanceState = {
    AttendanceData: null,
    AttendanceDetail: null,
    loading: 'idle',
    error: null,
    isLoader: false,
};


export const getAttendanceData = createAsyncThunk(
    "getAttendanceData",
    async (data?:any) => {
        try {
            const response = await get<AttendanceRowData[]>(`attendance${data? `?${data}`:""}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const getAttendanceDetailData = createAsyncThunk(
    "getAttendanceDetailData",
    async (id: any) => {
        try {
            const response = await get<AttendanceRowData[]>(`attendance/user/${id}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);
export const getAttendanceIdData = createAsyncThunk(
    "getAttendanceIdData",
    async (id: any) => {
        try {
            const response = await get<AttendanceRowData[]>(`attendance/user/${id}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const deleteAttendanceData = createAsyncThunk(
    "/deleteAttendanceData", async (ids: any) => {
        try {
            const response = await del(`attendance?ids=${ids}`);
            return response;
        } catch (error: any) {
            throw new Error(JSON.stringify(error.response.data));
        }
    }
);


const attendanceSlice = createSlice({
    name: 'attendance',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAttendanceData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getAttendanceData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.AttendanceData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getAttendanceData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getAttendanceIdData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getAttendanceIdData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.AttendanceData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getAttendanceIdData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getAttendanceDetailData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getAttendanceDetailData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.AttendanceData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getAttendanceDetailData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(deleteAttendanceData.pending, (state) => {
                state.loading = 'pending';
            })
            .addCase(deleteAttendanceData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.error = null;
            })
            .addCase(deleteAttendanceData.rejected, (state, action) => {
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
    },
});

export default attendanceSlice.reducer;