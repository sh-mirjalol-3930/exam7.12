import { useMutation } from "@tanstack/react-query";
import { useAxios } from "../../useAxios/UseAxios"
import { notificationApi } from "../../../generic/notify/notify";
import { useNavigate } from "react-router-dom";


import Cookies from "js-cookie";

export const useLoginMutation = () => {
    const axios = useAxios();
    const notify = notificationApi();
    const navigate = useNavigate();
    const mutation = useMutation({
        mutationKey: ["login"],
        mutationFn: (data:object) => axios({url: "api/auth/sign-in",body: data, method: "POST"}),
        onSuccess: (data) => {
            notify('login');
            navigate('/');
            console.log(data);
            const inTwoHours = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);
            Cookies.set("user", JSON.stringify(data.data), {expires: inTwoHours});
            Cookies.set("token", data.data.token, {expires: inTwoHours});
        },
        onError: (error: { status: number})=> {
            console.log(error.status);  
            notify(400);
        }
    })
    const isLoading = mutation.status === "pending";

    return {
        mutate: mutation.mutate,
        mutateAsync: mutation.mutateAsync,
        isLoading,
        data: mutation.data,
        error: mutation.error,
        reset: mutation.reset,
    };
}