
import axios from "axios";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom"; // make sure you have this import
import httpStatus from "http-status"; // import httpStatus library if not already installed

export const AuthContext = createContext({});

const client = axios.create({
    baseURL : "http://localhost:8080/api/v1/users"
});

export const AuthProvider = ({children}) => {
    const  authContext = useContext(AuthContext);

    const [userData , setUserData] = useState(authContext);

    const router = useNavigate();

 
    const handleRegister = async (name ,username , email,  password) => {
        try {
             console.log("handle register ")
            let request =  await client.post("/register" , {
                name : name,
                username : username, 
                email: email,
                password : password,
            })

            if(request.status == httpStatus.CREATED) {
                return request.data.message;
            }

        } catch(e) {
          throw e;
        }
    }


    const handleLogin = async (username , password) => {
        try {
            let request = await client.post("/login", {
                username : username,
                password : password
            });

            console.log(request.data.message);

            if(request.status == httpStatus.OK) {
                localStorage.setItem("token",request.data.message);
                router("/home")
            }
        } catch (err) {
          throw err;
        }
    }
    

    const data = {
        userData, setUserData, handleRegister, handleLogin
    }

    return (
        <AuthContext.Provider value={data}> {children} </AuthContext.Provider>
    )
}
