import { useState, useEffect } from 'react'
import { ethers } from 'ethers'


export default function useEthersProvider(){
const [provider, setProvider] = useState(null)
const [signer, setSigner] = useState(null)
const [address, setAddress] = useState(null)


useEffect(()=>{
const rpc = import.meta.env.VITE_RPC_URL
if(rpc){
const staticProvider = new ethers.providers.JsonRpcProvider(rpc)
setProvider(staticProvider)
}
}, [])


async function connectInjected(){
if(window.ethereum){
const p = new ethers.providers.Web3Provider(window.ethereum)
await p.send('eth_requestAccounts', [])
const s = p.getSigner()
const addr = await s.getAddress()
setProvider(p)
setSigner(s)
setAddress(addr)
return { provider: p, signer: s, address: addr }
}else{
throw new Error('No injected provider found (install MetaMask)')
}
}


function disconnect(){
// injected providers do not have an explicit disconnect, so clear state
setSigner(null)
setAddress(null)
// keep static provider for read calls (optional)
}


return { provider, signer, address, connectInjected, disconnect }
}