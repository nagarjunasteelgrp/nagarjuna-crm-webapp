import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { del, get, post } from '@/api/base';

interface WhatsappState {
    templatesData: any;
    wpMessageData: any;
    groupData: any;
    loading: 'idle' | 'pending' | 'fulfilled' | 'rejected';
    error: string | null;
    isLoader: boolean,
}

const initialState: WhatsappState = {
    templatesData: null,
    wpMessageData: null,
    groupData: null,
    loading: 'idle',
    error: null,
    isLoader: false,
};


export const getTemplatesData = createAsyncThunk(
    "getTemplatesData",
    async () => {
        try {
            const response = await get(`whatsapp/templates`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const createTemplatesData = createAsyncThunk(
    "createTemplatesData",
    async (data: any) => {
        try {
            const response = await post(`whatsapp/templates`, data);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const deleteTemplatesData = createAsyncThunk(
    "deleteTemplatesData",
    async (data: any) => {
        try {
            const response = await del(`whatsapp/templates?name=${data}`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const getWpMessage = createAsyncThunk(
    "getWpMessage",
    async () => {
        try {
            const response = await get(`whatsapp/wpmessage`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const sendTempMsg = createAsyncThunk(
    "sendTempMsg",
    async (data: any) => {
        try {
            const response = await post(`whatsapp/send-temp-msg`, data);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const getGroup = createAsyncThunk(
    "getGroup",
    async () => {
        try {
            const response = await get(`group`);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const createGroup = createAsyncThunk(
    "createGroup",
    async (data: any) => {
        try {
            const response = await post(`group`, data);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

export const groupSend = createAsyncThunk(
    "groupSend",
    async (data: any) => {
        try {
            const response = await post(`group/send`, data);
            return response;
        } catch (error: any) {
            throw new Error(error.response.data);
        }
    }
);

const whatsappSlice = createSlice({
    name: 'whatsapp',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getTemplatesData.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getTemplatesData.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.templatesData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getTemplatesData.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getWpMessage.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getWpMessage.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.wpMessageData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getWpMessage.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
            .addCase(getGroup.pending, (state) => {
                state.loading = 'pending';
                state.isLoader = true;
            })
            .addCase(getGroup.fulfilled, (state, action) => {
                state.loading = 'fulfilled';
                state.groupData = action.payload;
                state.error = null;
                state.isLoader = false;
            })
            .addCase(getGroup.rejected, (state, action) => {
                state.isLoader = false;
                state.loading = 'rejected';
                state.error = action.payload as string;
            })
    },
});

export default whatsappSlice.reducer;