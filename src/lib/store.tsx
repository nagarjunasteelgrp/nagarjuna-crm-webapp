import { combineReducers, configureStore } from '@reduxjs/toolkit'
import contactSlice from './features/contact/contactSlice';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import trackingSlice from './features/tracking/trackingSlice';
import attendanceSlice from './features/attendance/attendanceSlice';
import authSlice from './features/auth/authSlice';
import taskSlice from './features/task/taskSlice';
import activitiesSlice from './features/activities/activitiesSlice';
import dashboardSlice from './features/dashboard/dashboardSlice';
import masterDashSlice from './features/masterDash/masterDashSlice';
import whatsappSlice from './features/whatsapp/whatsappSlice';

export const makeStore = () => {
    const rootReducer = combineReducers({
        auth: authSlice,
        contact: contactSlice,
        tracking: trackingSlice,
        attendance: attendanceSlice,
        task: taskSlice,
        activities: activitiesSlice,
        dashboard: dashboardSlice,
        masterDash: masterDashSlice,
        whatsapp: whatsappSlice
    });

    return configureStore({
        reducer: rootReducer,
    });
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppStore = () => useAppSelector((state) => state);