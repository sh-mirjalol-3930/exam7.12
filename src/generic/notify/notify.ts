import toast from "react-hot-toast";

type NotifType = 'login' | 400;

export const notificationApi = () => {
    const notify = (type: NotifType) => {
        switch(type){
            case 'login':
                return toast.success("welcome to dashboard");

            case 400:
                return toast.error("password or email is incorrect");
        }
    }
    return notify; 
}