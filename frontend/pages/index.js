
import { useEffect, useState } from "react"

export default function Home(){

  const [assets,setAssets] = useState([])

  useEffect(()=>{
    fetch(process.env.NEXT_PUBLIC_API_URL + "/wallet/balances")
      .then(r=>r.json())
      .then(d=>setAssets(d.assets))
  },[])

  return(
    <div style={{fontFamily:"sans-serif",padding:40}}>

      <h1>Crypto Wallet Starter</h1>

      <h2>Balances</h2>

      {assets.map(a=>(
        <div key={a.symbol}>
          {a.symbol}: {a.amount}
        </div>
      ))}

    </div>
  )
}
