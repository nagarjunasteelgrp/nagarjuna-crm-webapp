import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ContactData } from "@/app/component/ContactType";
import { del, get, post, put, putFormData } from "@/api/base";

interface ContactState {
  ContactData: any;
  ContactWpData: any;
  contact: any;
  loading: "idle" | "pending" | "fulfilled" | "rejected";
  error: string | null;
  isLoader: boolean;
  isdelLoader: boolean;
}

const initialState: ContactState = {
  ContactData: null,
  ContactWpData: null,
  contact: null,
  loading: "idle",
  error: null,
  isLoader: false,
  isdelLoader: false,
};

export const getContactData = createAsyncThunk(
  "getContactData",
  async (data?: any) => {
    try {
      const response = await get<ContactData[]>(
        `contacts${data ? `?${data}` : ""}`
      );
      return response;
    } catch (error: any) {
      // If an error occurs, return the error response data
      throw new Error(error.response.data);
    }
  }
);

export const getContactWpData = createAsyncThunk(
  "getContactWpData",
  async () => {
    try {
      const response = await get(
        `contacts/wp`
      );
      return response;
    } catch (error: any) {
      // If an error occurs, return the error response data
      throw new Error(error.response.data);
    }
  }
);
export const getSingleContact = createAsyncThunk(
  "getSingleContact",
  async (id: number) => {
    try {
      const response = await get<ContactData[]>(`contacts/${id}`);
      return response;
    } catch (error: any) {
      // If an error occurs, return the error response data
      throw new Error(error.response.data);
    }
  }
);

export const addContactData = createAsyncThunk(
  "/postContactDataData",
  async (body: any) => {
    try {
      const response = await post("contacts", body);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const updateContactData = createAsyncThunk(
  "/updateContactDataData",
  async (data: any) => {
    try {
      const response = await put(`contacts/${data?.id}`, data?.data);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const deleteContactsData = createAsyncThunk(
  "/deleteContactsData",
  async (ids: any) => {
    try {
      const response = await del(`contacts?ids=${ids}`);
      return response;
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data));
    }
  }
);
export const bulkUpdateData = createAsyncThunk(
  "/bulkUpdateData",
  async (body: any) => {
    try {
      const response = await post(`contacts/contactDataUpdate`, body);
      return response;
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data));
    }
  }
);

export const addRelatedContactData = createAsyncThunk(
  "/addRelatedContactData",
  async (body: any) => {
    try {
      const response = await post("related-contacts", body);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const updateContactImage = createAsyncThunk(
  "/updateContactImage",
  async (body: any) => {
    try {
      const response = await putFormData("contacts/updateDisplayPicture", body);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const addTask = createAsyncThunk("/addTask", async (body: any) => {
  try {
    const response = await post("tasks", body);
    return response;
  } catch (error: any) {
    throw new Error(error.response.data);
  }
});

export const addEmail = createAsyncThunk("/addEmail", async (body: any) => {
  try {
    const response = await post("mails/send", body);
    return response;
  } catch (error: any) {
    throw new Error(JSON.stringify(error.response.data));
  }
});

export const addMeeting = createAsyncThunk("/addMeeting", async (body: any) => {
  try {
    const response = await post("meetings/schedule", body);
    return response;
  } catch (error: any) {
    throw new Error(JSON.stringify(error.response.data));
  }
});

export const deleteRelatedContactsData = createAsyncThunk(
  "/deleteRelatedContactsData",
  async (ids: any) => {
    try {
      const response = await del(`related-contacts?ids=${ids}`);
      return response;
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data));
    }
  }
);

const contactSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getContactData.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getContactData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.ContactData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getContactData.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(getContactWpData.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getContactWpData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.ContactWpData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getContactWpData.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(getSingleContact.pending, (state) => {
        state.loading = "pending";
        // state.isLoader = true;
      })
      .addCase(getSingleContact.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.contact = action.payload;
        state.error = null;
        // state.isLoader = false;
      })
      .addCase(getSingleContact.rejected, (state, action) => {
        // state.isLoader = false;
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(addContactData.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(addContactData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(addContactData.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(addRelatedContactData.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(addRelatedContactData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(addRelatedContactData.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(updateContactImage.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(updateContactImage.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(updateContactImage.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(deleteContactsData.pending, (state) => {
        state.loading = "pending";
        state.isdelLoader = true;
      })
      .addCase(deleteContactsData.fulfilled, (state, action) => {
        state.isdelLoader = false;
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(deleteContactsData.rejected, (state, action) => {
        state.isdelLoader = false;
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(bulkUpdateData.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(bulkUpdateData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(bulkUpdateData.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(deleteRelatedContactsData.pending, (state) => {
        state.loading = "pending";
        state.isdelLoader = true;
      })
      .addCase(deleteRelatedContactsData.fulfilled, (state, action) => {
        state.isdelLoader = false;
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(deleteRelatedContactsData.rejected, (state, action) => {
        state.isdelLoader = false;
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(addTask.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(addTask.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(addEmail.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(addEmail.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(addEmail.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.payload as string;
      })
      .addCase(addMeeting.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(addMeeting.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        //state.ContactData = action.payload;
        state.error = null;
      })
      .addCase(addMeeting.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.payload as string;
      });
  },
});

export default contactSlice.reducer;
