import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";


export default function Register({ isLoggin, setToken }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        setIsLoading(true)

        try {
            const res = await axios.post("http://localhost:8000/register", {
                email,
                password,
            });
            if (res.data.success) {
                toast.success("User registered successfully.")
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("username", res.data.username);
                localStorage.setItem("email", res.data.email);
                localStorage.setItem("userId", res.data.user_id);

                setToken(res.data.token)
                navigate("/chat")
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
            <form className="bg-gray-800 p-8 rounded shadow-md w-96" onSubmit={handleRegister}>
                <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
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
                <button className="bg-green-500 text-white w-full p-2 rounded hover:bg-green-600 flex justify-center items-center">
                    {
                        isLoading ?
                            <div className="w-6 h-6 border-3 border-l-transparent border-white rounded-full animate-spin">

                            </div>
                            :
                            <>
                                Register
                            </>
                    }
                </button>
                <p className="mt-4 text-center">
                    Already have an account? <Link to="/login" className="text-blue-500">Login</Link>
                </p>
            </form>
        </div>
    );
}
