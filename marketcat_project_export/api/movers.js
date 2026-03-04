
const symbols=["AAPL","MSFT","NVDA","AMZN","TSLA","META"]

export default async function handler(req,res){

const key=process.env.FINNHUB_API_KEY

const data=await Promise.all(
symbols.map(async s=>{
const r=await fetch(`https://finnhub.io/api/v1/quote?symbol=${s}&token=${key}`)
const q=await r.json()
return {symbol:s,...q}
})
)

res.status(200).json(data)

}
