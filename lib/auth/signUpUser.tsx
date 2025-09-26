import { supabase } from "../SuperbaseClient";
export const signUpUser=async(name:string,email:string,password:string)=>{

    try{
        const {error,data}=await supabase.auth.signUp({
            email,
            password,
            options:{
                data:{
                    name:name,
                }
            }
        });

        if (error){
            console.log("signup error",error.message)
        }

    }catch(error){
console.log("Unexcepted error",error);
return{error:'something went wrong'}

    }
}