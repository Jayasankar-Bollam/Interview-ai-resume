<<<<<<< HEAD
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export async function register({ username, email, password }) {
    try {
        const response = await api.post("/api/auth/register", {
            username,
            email,
            password,
        });

        return response.data;
    } catch (err) {
        console.error(
            "Registration error:",
            err.response?.data || err.message
        );
        throw err;
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post("/api/auth/login", {
            email,
            password,
        });

        return response.data;
    } catch (err) {
        console.error(
            "Login error:",
            err.response?.data || err.message
        );
        throw err;
    }
}

export async function logout() {
    try {
        const response = await api.get("/api/auth/logout");
        return response.data;
    } catch (err) {
        console.error(
            "Logout error:",
            err.response?.data || err.message
        );
        throw err;
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me");
        return response.data;
    } catch (err) {
        console.error(
            "Get user error:",
            err.response?.data || err.message
        );
        throw err;
    }
}

export default api;
=======
// import axios from "axios"


// const api = axios.create({
//     baseURL: "http://localhost:3000",
//     withCredentials: true
// })

// export async function register({ username, email, password }) {

//     try {
//         const response = await api.post('/api/auth/register', {
//             username, email, password
//         })

//         return response.data

//     } catch (err) {

//         console.log(err)

//     }

// }

// export async function login({ email, password }) {

//     try {

//         const response = await api.post("/api/auth/login", {
//             email, password
//         })

//         return response.data

//     } catch (err) {
//         console.log(err)
//     }

// }

// export async function logout() {
//     try {

//         const response = await api.get("/api/auth/logout")

//         return response.data

//     } catch (err) {

//     }
// }

// export async function getMe() {

//     try {

//         const response = await api.get("/api/auth/get-me")

//         return response.data

//     } catch (err) {
//         console.log(err)
//     }

// }

import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.DEV ? "http://localhost:3000" : "",
    withCredentials: true,
});

export const login = async ({ email, password }) => {
    const response = await api.post("/api/auth/login", {
        email,
        password
    });

    return response.data;
};

export const register = async ({ username, email, password }) => {
    const response = await api.post("/api/auth/register", {
        username,
        email,
        password
    });

    return response.data;
};

export const logout = async () => {
    const response = await api.get("/api/auth/logout");

    return response.data;
};

export const getMe = async () => {
    const response = await api.get("/api/auth/get-me");

    return response.data;
};
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
