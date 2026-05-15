import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { get } from "@/api/base";

interface TaskState {
  salesRevenueTrendData: any;
  salesRevenueTrendDataQty: any;
  salesRevenueDisData: any;
  salesRevenueReport: any;
  salesRevenueQtyData: any;
  loading: "idle" | "pending" | "fulfilled" | "rejected";
  error: string | null;
  isLoader: boolean;
}

const initialState: TaskState = {
  salesRevenueTrendData: null,
  salesRevenueTrendDataQty: null,
  salesRevenueDisData: null,
  salesRevenueReport: null,
  salesRevenueQtyData: null,
  loading: "idle",
  error: null,
  isLoader: false,
};

export const getSalesRevenueTrend = createAsyncThunk(
  "masterDashSlice/getSalesRevenueTrend",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-revenue-trend?year=${data?.year ? data?.year : ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const getSalesRevenueReport = createAsyncThunk(
  "masterDashSlice/getSalesRevenueReport",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-revenue-trend?year=${data?.year ? data?.year : ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const getSalesRevenueTrendQty = createAsyncThunk(
  "masterDashSlice/getSalesRevenueTrendQty",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-revenue-qty?year=${data?.year ? data?.year : ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const getSalesRevenueDis = createAsyncThunk(
  "masterDashSlice/getSalesRevenueDis",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-revenue-distribution?month=${data?.month ? data?.month : ""}&year=${data?.year ? data?.year : ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const getSalesRevenueQty = createAsyncThunk(
  "masterDashSlice/getSalesRevenueQty",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-revenue-qty-distribution?month=${data?.month ? data?.month : ""}&year=${data?.year ? data?.year : ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getOverallRevenue = createAsyncThunk(
  "masterDashSlice/getOverallRevenue",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-overall-revenue-distribution?year=${data?.year ?? ""}&month=${data?.month ?? ""}&slpCode=${data?.slpCode ?? ""}&cluster=${data?.cluster ?? ""}&project=${data?.project ?? ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const getOverallSales = createAsyncThunk(
  "masterDashSlice/getOverallSales",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-overall-revenue-qty-distribution?year=${data?.year ?? ""}&month=${data?.month ?? ""}&slpCode=${data?.slpCode ?? ""}&cluster=${data?.cluster ?? ""}&brand=${data?.brand ?? ""}&project=${data?.project ?? ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getOverallTopRevenue = createAsyncThunk(
  "masterDashSlice/getOverallTopRevenue",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-top-performance?year=${data?.year ?? ""}&month=${data?.month ?? ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getOverallTopSales = createAsyncThunk(
  "masterDashSlice/getOverallTopSales",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/sales-top-qty-performance?year=${data?.year ?? ""}&month=${data?.month ?? ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const getClusterCollection = createAsyncThunk(
  "masterDashSlice/getClusterCollection",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/cluster-wise-total-target-vs-achieved-collection?year=${data?.year ?? ""}&month=${data?.month ?? ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getClusterQty = createAsyncThunk(
  "masterDashSlice/getClusterQty",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/cluster-wise-total-target-vs-achieved-qty?year=${data?.year ?? ""}&month=${data?.month ?? ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getsalesPerson = createAsyncThunk(
  "masterDashSlice/getsalesPerson",
  async (data?: any) => {
    try {
      const response = await get(`master-dashbord/drops?year=${data?.year ?? ""}&month=${data?.month ?? ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);


const masterDashSlice = createSlice({
  name: "masterDash",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSalesRevenueTrend.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getSalesRevenueTrend.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.salesRevenueTrendData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getSalesRevenueTrend.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getSalesRevenueReport.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getSalesRevenueReport.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.salesRevenueReport = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getSalesRevenueReport.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getSalesRevenueTrendQty.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getSalesRevenueTrendQty.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.salesRevenueTrendDataQty = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getSalesRevenueTrendQty.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getSalesRevenueDis.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getSalesRevenueDis.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.salesRevenueDisData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getSalesRevenueDis.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getSalesRevenueQty.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getSalesRevenueQty.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.salesRevenueQtyData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getSalesRevenueQty.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })

  },
});

export default masterDashSlice.reducer;
