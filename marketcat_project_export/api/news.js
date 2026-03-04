
export default async function handler(req,res){

const symbol=req.query.symbol
const key=process.env.FINNHUB_API_KEY

const today=new Date()
const lastWeek=new Date(Date.now()-7*86400000)

const from=lastWeek.toISOString().split("T")[0]
const to=today.toISOString().split("T")[0]

const r=await fetch(`https://finnhub.io/api/v1/company-news?symbol=${symbol}&from=${from}&to=${to}&token=${key}`)
const data=await r.json()

res.status(200).json(data)

}
