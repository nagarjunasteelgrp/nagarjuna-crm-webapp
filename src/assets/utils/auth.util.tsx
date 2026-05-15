import { STORAGEKEY } from "./app.config";
import localStore from "./localstore.util";

export const getUserInfo = () => localStore.get_data(STORAGEKEY.userData);

export const setUserInfo = (data: any) => localStore.store_data(STORAGEKEY.userData, data);

export const getUserLogin = () => localStore.get_data(STORAGEKEY.islogin);
export const getUserID = () => localStore.get_data(STORAGEKEY.islogin)?.userInfo?.userId;
const getUserRole = () => localStore.get_data(STORAGEKEY.islogin)?.userInfo?.role;

export const isManager = () => {
    if (getUserRole() === 'manager') {
        return getUserID()
    }
    else {
        return false
    }
}

export const getUserToken = () => localStore.get_data(STORAGEKEY.islogin)?.token;

export const userLogin = (data: any) => localStore.store_data(STORAGEKEY.islogin, data);

export const logout = () => {
    localStore.remove_data(STORAGEKEY.islogin);
    return true;
};

export const isLoggedIn = () => {
    const islogin = getUserLogin();
    return islogin ? true : false;
};
