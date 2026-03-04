
export default async function handler(req,res){

const symbol=req.query.symbol
const key=process.env.FINNHUB_API_KEY

const r=await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${key}`)
const data=await r.json()

res.status(200).json(data)

}
