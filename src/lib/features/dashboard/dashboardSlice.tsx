// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { get, post } from "@/api/base";
// interface TaskState {
//   attendanceCount: any;
//   notes: any;
//   reportData: any;
//   newEnrollmentData: any;
//   overAllEnrollment: any;
//   myEmployees: any;
//   communicationData: any;
//   taskData: any;
//   messageData: any;
//   loading: "idle" | "pending" | "fulfilled" | "rejected";
//   error: string | null;
//   isLoader: boolean;
// }

// const initialState: TaskState = {
//   attendanceCount: null,
//   notes: null,
//   reportData: null,
//   newEnrollmentData: null,
//   overAllEnrollment: null,
//   myEmployees: null,
//   communicationData: null,
//   taskData: null,
//   messageData: null,
//   loading: "idle",
//   error: null,
//   isLoader: false,
// };

// export const getAttendanceCount = createAsyncThunk(
//   "getAttendanceCount",
//   async () => {
//     try {
//       const response = await get(`attendance/count`);
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// export const createCommunication = createAsyncThunk(
//   "createCommunication",
//   async (data: any) => {
//     try {
//       const response = await post(`communications`, data);
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );
// export const createTasks = createAsyncThunk(
//   "createTasks",
//   async (data: any) => {
//     try {
//       const response = await post(`tasks/bulk`, data);
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// export const getCommunication = createAsyncThunk(
//   "getCommunication",
//   async () => {
//     try {
//       const response = await get(`communications`);
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// export const getTasks = createAsyncThunk(
//   "getTasks",
//   async () => {
//     try {
//       const response = await get(`tasks`);
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );
// export const getMessage = createAsyncThunk(
//   "getMessage",
//   async () => {
//     try {
//       const response = await get(`messages`);
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// export const getNote = createAsyncThunk(
//   "getNote",
//   async () => {
//     try {
//       const response = await get(`notes`);
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// export const getReport = createAsyncThunk("getReport", async (date: any) => {
//   try {
//     const response = await get(
//       `web-statistics/report?userId=${date?.id}&fromDate=${date?.fromDate}&toDate=${date?.toDate}`
//     );
//     return response;
//   } catch (error: any) { 
//     throw new Error(error.response.data);
//   }
// });

// export const getNewEnrollment = createAsyncThunk(
//   "getNewEnrollment",
//   async (data: any) => {
//     try {
//       const response = await get(
//         `web-statistics/new-enrollment?filter=${data}`
//       );
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// export const getOverAllEnrollment = createAsyncThunk(
//   "getOverAllEnrollment",
//   async (data: any) => {
//     try {
//       const response = await get(
//         `web-statistics/over-all-enrollment?period=${data.period}${data?.userId ? `&userId=${data?.userId}`:''}${data?.teamName ? `&teamName=${data?.teamName}`:''}${data?.managerId ? `&managerId=${data?.managerId}`:''}`
//       );
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// export const getMyEmployees = createAsyncThunk(
//   "getMyEmployees",
//   async (data: any) => {
//     try {
//       const response = await get(
//         `web-statistics/my-employees?period=${data}`
//       );
//       return response;
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

// const dashboardSlice = createSlice({
//   name: "dashboard",
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(getAttendanceCount.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getAttendanceCount.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.attendanceCount = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getAttendanceCount.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getNote.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getNote.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.notes = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getNote.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getReport.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getReport.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.reportData = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getReport.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getNewEnrollment.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getNewEnrollment.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.newEnrollmentData = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getNewEnrollment.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getOverAllEnrollment.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getOverAllEnrollment.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.overAllEnrollment = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getOverAllEnrollment.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getMyEmployees.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getMyEmployees.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.myEmployees = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getMyEmployees.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(createCommunication.pending, (state) => {
//         state.loading = "pending";
//       })
//       .addCase(createCommunication.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.error = null;
//       })
//       .addCase(createCommunication.rejected, (state, action) => {
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(createTasks.pending, (state) => {
//         state.loading = "pending";
//       })
//       .addCase(createTasks.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.error = null;
//       })
//       .addCase(createTasks.rejected, (state, action) => {
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getCommunication.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getCommunication.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.communicationData = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getCommunication.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getTasks.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getTasks.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.taskData = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getTasks.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       })
//       .addCase(getMessage.pending, (state) => {
//         state.loading = "pending";
//         state.isLoader = true;
//       })
//       .addCase(getMessage.fulfilled, (state, action) => {
//         state.loading = "fulfilled";
//         state.messageData = action.payload;
//         state.error = null;
//         state.isLoader = false;
//       })
//       .addCase(getMessage.rejected, (state, action) => {
//         state.isLoader = false;
//         state.loading = "rejected";
//         state.error = action.payload as string;
//       });
//   },
// });

// export default dashboardSlice.reducer;








import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { del, get, post, put } from "@/api/base";
import { toast } from "react-toastify";


interface TaskState {
  attendanceCount: any;
  notes: any;
  reportData: any;
  newEnrollmentData: any;
  overAllEnrollment: any;
  myEmployees: any;
  users: any;
  communicationData: any;
  taskData: any;
  messageData: any;
  followUpsData: any;
  loading: "idle" | "pending" | "fulfilled" | "rejected";
  error: string | null;
  isLoader: boolean;
}

const initialState: TaskState = {
  attendanceCount: null,
  notes: null,
  reportData: null,
  newEnrollmentData: null,
  overAllEnrollment: null,
  myEmployees: null,
  users: null,
  communicationData: null,
  taskData: null,
  messageData: null,
  followUpsData: null,
  loading: "idle",
  error: null,
  isLoader: false,
};

interface Manager {
  id: number;
  name: string;
  mobile: string;
}

interface User {
  id: number;
  empId: string;
  name: string;
  username: string;
  mobile: string;
  email: string;
  password: string;
  role: string;
  managerId: number;
  createdAt: string;
  updatedAt: string;
  manager: Manager;
}


export const getAttendanceCount = createAsyncThunk(
  "dashboard/getAttendanceCount",
  async () => {
    try {
      const response = await get(`attendance/count`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const createCommunication = createAsyncThunk(
  "dashboard/createCommunication",
  async (data: any) => {
    try {
      const response = await post(`communications`, data);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const createTasks = createAsyncThunk(
  "dashboard/createTasks",
  async (data: any) => {
    try {
      const response = await post(`task/bulk`, data);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getCommunication = createAsyncThunk(
  "dashboard/getCommunication",
  async () => {
    try {
      const response = await get(`communications`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getTasks = createAsyncThunk(
  "dashboard/getTasks",
  async () => {
    try {
      const response = await get(`task`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getMessage = createAsyncThunk(
  "dashboard/getMessage",
  async () => {
    try {
      const response = await get(`messages`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getFollowUps = createAsyncThunk(
  "dashboard/getFollowUps",
  async (data?: any) => {
    try {
      const response = await get(`followUp?status=${data?.status ? data?.status : ""}&period=${data?.period ? data?.period : ""}`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const createFollowUps = createAsyncThunk(
  "dashboard/createFollowUps",
  async (data?: any) => {
    try {
      const response = await post(`followUp`, data);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const updateFollowUps = createAsyncThunk(
  "dashboard/updateFollowUps",
  async (data?: any) => {
    try {
      const response = await put(`followUp`, data);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getNote = createAsyncThunk(
  "dashboard/getNote",
  async () => {
    try {
      const response = await get(`notes`);
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getReport = createAsyncThunk("dashboard/getReport", async (date: any) => {
  try {
    const response = await get(
      `web-statistics/report?userId=${date?.id}&period=${date?.period}&fromDate=${date?.fromDate}&toDate=${date?.toDate}`
    );
    return response;
  } catch (error: any) {
    throw new Error(error.response.data);
  }
});

export const getNewEnrollment = createAsyncThunk(
  "dashboard/getNewEnrollment",
  async (data: any) => {
    try {
      const response = await get(
        `web-statistics/new-enrollment?filter=${data}`
      );
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getOverAllEnrollment = createAsyncThunk(
  "dashboard/getOverAllEnrollment",
  async (data: any) => {
    try {
      const response = await get(
        `web-statistics/over-all-enrollment?period=${data.period}${data?.userId ? `&userId=${data?.userId}` : ''}${data?.teamName ? `&teamName=${data?.teamName}` : ''}${data?.managerId ? `&managerId=${data?.managerId}` : ''}`
      );
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);
export const getOverAllDistance = createAsyncThunk(
  "dashboard/getOverAllDistance",
  async (data: any) => {
    try {
      const response = await get(
        `web-statistics/over-all-distance?period=${data.period}${data?.userId ? `&userId=${data?.userId}` : ''}${data?.teamName ? `&teamName=${data?.teamName}` : ''}`
      );
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getMyEmployees = createAsyncThunk(
  "dashboard/getMyEmployees",
  async (data: any) => {
    try {
      const response = await get(
        `web-statistics/my-employees?period=${data}`
      );
      return response;
    } catch (error: any) {
      throw new Error(error.response.data);
    }
  }
);

export const getUsers = createAsyncThunk('dashboard/getUsers', async (managerId?: number) => {
  const response: any = await get(`users${managerId ? `?managerId=${managerId}` : ''}`);
  return response.users;
});

export const registerUser = createAsyncThunk(
  "dashboard/registerUser",
  async (userData: any, { rejectWithValue }) => {
    try {
      const response = await post("users/register", userData);
      // toast.success("User created successfully !");
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const deleteUser = createAsyncThunk(
  "dashboard/deleteUser",
  async (userId: number, { rejectWithValue }) => {
    try {
      const response = await del(`users/${userId}`);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);



// export const updateUser = createAsyncThunk<User, { id: number, userData: Partial<User> }>(
//   "dashboard/updateUser",
//   async ({ id, userData }) => {
//     try {
//       const response: any = await put(`users/${id}`, userData);
//       return response; // Assuming response.user contains the updated user object
//     } catch (error: any) {
//       throw new Error(error.response.data);
//     }
//   }
// );

export const updateUser = createAsyncThunk<User, { id: number, userData: Partial<User> }, { rejectValue: string }>(
  "dashboard/updateUser",
  async ({ id, userData }, { rejectWithValue }) => {
    try {
      const response: any = await put(`users/${id}`, userData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateUserPassword = createAsyncThunk(
  "dashboard/updateUserPassword",
  async (userData: any, { rejectWithValue }) => {
    try {
      const response: any = await post(`users/resetPassword`, userData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAttendanceCount.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getAttendanceCount.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.attendanceCount = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getAttendanceCount.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getNote.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getNote.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.notes = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getNote.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getReport.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getReport.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.reportData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getReport.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getNewEnrollment.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getNewEnrollment.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.newEnrollmentData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getNewEnrollment.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getOverAllEnrollment.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getOverAllEnrollment.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.overAllEnrollment = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getOverAllEnrollment.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getOverAllDistance.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getOverAllDistance.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.overAllEnrollment = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getOverAllDistance.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getMyEmployees.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getMyEmployees.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.myEmployees = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getMyEmployees.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getUsers.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.users = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(createCommunication.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(createCommunication.fulfilled, (state) => {
        state.loading = "fulfilled";
      })
      .addCase(createCommunication.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(createTasks.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(createTasks.fulfilled, (state) => {
        state.loading = "fulfilled";
      })
      .addCase(createTasks.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getCommunication.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getCommunication.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.communicationData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getCommunication.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getTasks.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.taskData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getTasks.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getMessage.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getMessage.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.messageData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getMessage.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(getFollowUps.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(getFollowUps.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.followUpsData = action.payload;
        state.error = null;
        state.isLoader = false;
      })
      .addCase(getFollowUps.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(createFollowUps.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(createFollowUps.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.error = null;
        state.isLoader = false;
      })
      .addCase(createFollowUps.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(updateFollowUps.pending, (state) => {
        state.loading = "pending";
        state.isLoader = true;
      })
      .addCase(updateFollowUps.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.error = null;
        state.isLoader = false;
      })
      .addCase(updateFollowUps.rejected, (state, action) => {
        state.isLoader = false;
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = "fulfilled";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(deleteUser.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.users = state.users.filter((user: any) => user.id !== action.meta.arg);
        state.error = null;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = "pending";
      })
      // .addCase(updateUser.fulfilled, (state, action: PayloadAction<User>) => {
      //   state.loading = "fulfilled";
      //   const index = state.users.filter((user: any) => user.id === action.payload.id);
      //   if (index !== -1) {
      //     state.users[index] = action.payload;
      //   }
      //   state.error = null
      // })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.users = state.users.map((user: { id: number; }) =>
          user.id === action.payload.id ? action.payload : user
        );
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message as string;
      })
      .addCase(updateUserPassword.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(updateUserPassword.fulfilled, (state) => {
        state.loading = "fulfilled";
      })
      .addCase(updateUserPassword.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message as string;
      });
  },
});

export default dashboardSlice.reducer;
