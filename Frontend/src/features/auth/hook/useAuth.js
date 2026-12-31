
import { setError, setLoading, setUser } from "../state/auth.slice";
import { register, login,forgotPassword,resetPassword} from "../service/auth.api";
import { useDispatch } from "react-redux";

export const useAuth = () => {

    const dispatch = useDispatch();

    async function handleRegister({ email, contact, password, fullname, isSeller = false }) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await register({ email, contact,password,fullname,isSeller});

            dispatch(setUser(data.user));
            return data;

        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Registration failed"));
            throw error;
        } finally {
            dispatch(setLoading(false));
        }
    }

    async function handleLogin({ email, password }) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await login({ email, password });

            dispatch(setUser(data.user));
            return data;

        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Login failed"));
            throw error;
        } finally {
            dispatch(setLoading(false));
        }
    }

    async function handleForgotPassword({ email }) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await forgotPassword({ email });

            return data;

        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Forgot password failed"));
            throw error;
        } finally {
            dispatch(setLoading(false));
        }
    }

    async function handleResetPassword({ token, password }) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await resetPassword({ token, password });

            return data;

        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Password reset failed"));
            throw error;
        } finally {
            dispatch(setLoading(false));
        }
    }

    return {
        handleRegister,
        handleLogin,
        handleForgotPassword,
        handleResetPassword
    };
};
