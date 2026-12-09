import axios from "axios"
export interface IRegisterPayload {
    email: string;
    password: string;
}
const API_URL = "http://localhost:3000";
const register = async (payload: IRegisterPayload) => {
    try {
        await axios.post(API_URL + "/register", payload)
    } catch (error) {
        console.log(error);
    }
}

export const authServices = {
    register
}