import React, { useState } from 'react'
import useEthersProvider from '../hooks/useEthersProvider'


export default function WalletConnect(){
const { provider, signer, address, connectInjected, disconnect } = useEthersProvider()
const [loading, setLoading] = useState(false)
const [err, setErr] = useState(null)


const onConnect = async ()=>{
setLoading(true)
setErr(null)
try{
await connectInjected()
}catch(e){ setErr(e.message) }
setLoading(false)
}


return (
<div>
{address ? (
<div className="flex items-center gap-3">
<div className="px-3 py-1 border rounded">{address.slice(0,6)}...{address.slice(-4)}</div>
<button className="px-3 py-1 border rounded" onClick={disconnect}>Disconnect</button>
</div>
) : (
<div>
<button className="px-4 py-2 rounded border" onClick={onConnect} disabled={loading}>
{loading ? 'Connecting...' : 'Connect Wallet'}
</button>
{err && <div className="text-sm text-red-400 mt-1">{err}</div>}
</div>
)}
</div>
)
}