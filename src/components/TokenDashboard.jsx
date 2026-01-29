import React, { useEffect, useState } from 'react'
import useEthersProvider from '../hooks/useEthersProvider'
import TokenList from './TokenList'
import { ethers } from 'ethers'


// Minimal ERC20 ABI for balanceOf and decimals
const ERC20_ABI = [
'function balanceOf(address) view returns (uint256)',
'function decimals() view returns (uint8)',
'function symbol() view returns (string)'
]


// Example tokens (mainnet) — replace or expand
const SAMPLE_TOKENS = [
{ symbol: 'USDC', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48' },
{ symbol: 'USDT', address: '0xdAC17F958D2ee523a2206206994597C13D831ec7' },
{ symbol: 'DAI', address: '0x6B175474E89094C44Da98b954EedeAC495271d0F' },
]


export default function TokenDashboard(){
const { provider, address } = useEthersProvider()
const [ethBalance, setEthBalance] = useState(null)
const [tokens, setTokens] = useState([])


useEffect(()=>{
async function fetchBalances(){
if(!provider || !address) return
try{
const balance = await provider.getBalance(address)
setEthBalance(ethers.utils.formatEther(balance))


const tokenData = await Promise.all(SAMPLE_TOKENS.map(async t =>{
try{
const c = new ethers.Contract(t.address, ERC20_ABI, provider)
const [rawBal, decimals, symbol] = await Promise.all([
c.balanceOf(address),
c.decimals(),
c.symbol(),
])
return { ...t, balance: ethers.utils.formatUnits(rawBal, decimals), decimals, symbol }
}catch(e){
return { ...t, balance: '0', error: true }
}
}))
setTokens(tokenData)
}catch(e){ console.error(e) }
}
fetchBalances()
}, [provider, address])


return (
<div className="max-w-4xl mx-auto p-6 bg-black/40 rounded backdrop-blur">
<h3 className="text-2xl font-semibold">Wallet Dashboard</h3>
<p className="mt-2">Address: {address || <span className="text-muted">Not connected</span>}</p>
<div className="mt-4">
<strong>ETH Balance:</strong> {ethBalance ?? '—'}
</div>
<div className="mt-6">
<TokenList tokens={tokens} />
</div>
</div>
)
}