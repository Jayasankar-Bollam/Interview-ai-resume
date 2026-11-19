import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
<<<<<<< HEAD
import React from 'react'

const Protected = ({children}) => {
    const { loading,user } = useAuth()


    if(loading){
        return (<main><h1>Loading...</h1></main>)
    }

    if(!user){
        return <Navigate to={'/login'} />
    }
    
    return children
}

export default Protected
=======

const Protected = ({ children }) => {
    const { loading, user } = useAuth();

    if (loading) {
        return <main><h1>Loading...</h1></main>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default Protected;
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
