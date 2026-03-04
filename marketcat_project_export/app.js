
import {supabase} from "./supabase.js"

const auth=document.getElementById("auth")
const app=document.getElementById("app")

document.getElementById("signin").onclick=async()=>{

const email=document.getElementById("email").value
const password=document.getElementById("password").value

const {data,error}=await supabase.auth.signInWithPassword({
email,password
})

if(error){
alert(error.message)
return
}

auth.style.display="none"
app.style.display="block"

loadQuote()

}

async function loadQuote(){

const r=await fetch("/api/quote?symbol=AAPL")
const q=await r.json()

document.getElementById("quote").innerHTML=JSON.stringify(q,null,2)

}
