import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function Login({ setToken, isLoggin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate();


    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true)

        try {
            const res = await axios.post("http://localhost:8000/login", {
                email,
                password,
            });
            const data = res.data;
            if (res.data.success) {
                toast.success(res.data.message)
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("username", res.data.username);
                localStorage.setItem("email", res.data.email);
                localStorage.setItem("userId", res.data.user_id);

                setToken(res.data.token)
                navigate("/chat");
            } else {
                toast.error(res.data.message)
            }
        } catch (err) {
            toast.error(err.message);
        } finally {
            setIsLoading(false)
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token || isLoggin) {
            navigate('/')
        }
    }, [])

    return (
        <div className="flex items-center justify-center h-screen bg-gray-900">
            <form className="bg-gray-800 p-8 rounded shadow-md w-96" onSubmit={handleLogin}>
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2 rounded w-full mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 rounded w-full mb-4"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button className="bg-blue-500 text-white w-full p-2 rounded hover:bg-blue-600 flex items-center justify-center">
                    {
                        isLoading ?
                            <div className="w-6 h-6 border-3 border-l-transparent border-white rounded-full animate-spin">

                            </div>
                            :
                            <>
                                Login
                            </>
                    }
                </button>
                <p className="mt-4 text-center">
                    Don't have an account? <Link to="/register" className="text-blue-500">Register</Link>
                </p>
            </form>
        </div>
    );
}
