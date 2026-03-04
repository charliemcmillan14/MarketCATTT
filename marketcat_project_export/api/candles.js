
export default async function handler(req,res){

const symbol=req.query.symbol
const key=process.env.FINNHUB_API_KEY

const now=Math.floor(Date.now()/1000)
const from=now-86400*30

const r=await fetch(`https://finnhub.io/api/v1/stock/candle?symbol=${symbol}&resolution=15&from=${from}&to=${now}&token=${key}`)
const data=await r.json()

res.status(200).json(data)

}
