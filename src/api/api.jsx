import { API_BASE_URL, Auth, ROUTER } from "./routes"

//login api
export const SignIn = async(data)=>{
    const res  = await fetch (API_BASE_URL+ROUTER.account+Auth.signin,{
        method:"post",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    })
    return res.json()
}

//Sign up Api

export const SignUp = async (data)=>{
    const res = await fetch(API_BASE_URL+ROUTER.account+Auth.signup,{
        method:"post",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify(data)
    })
    return res.json()
} 