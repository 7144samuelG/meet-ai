"use client"

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export const HomeView=()=>{
    const router=useRouter();
  const{data:session}=authClient.useSession();
  if(!session){
    return(
      <div>
        loading...
      </div>
    )
  }
  return(
    <div className="">
      <p>logged in as {session.user.name}</p>
      <Button onClick={()=>authClient.signOut({
        fetchOptions:{
            onSuccess:()=>router.push("/sign-in")
        }
      })}>log out</Button>
    </div>
  )
};