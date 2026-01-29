import React from 'react'
import CanvasScene from './components/CanvasScene'
import UIOverlay from './components/UIOverlay'
import WalletConnect from './components/WalletConnect'
import TokenDashboard from './components/TokenDashboard'


export default function App(){
return (
<div className="app-root">
<CanvasScene />
<UIOverlay />
<div style={{ position:'relative', zIndex:30 }}>
<div className="container mx-auto px-6 py-6">
<div className="flex justify-end">
<WalletConnect />
</div>
</div>
<main>
<section style={{ height:'100vh' }} />
<section className="min-h-screen flex items-center justify-center">
<TokenDashboard />
</section>
<section className="min-h-screen flex items-center justify-center">
<div className="text-center max-w-3xl">
<h2 className="text-3xl font-semibold">Projects & Case Studies</h2>
<p className="mt-4">Showcase blockchain projects, case pages and interactive experiences here.</p>
</div>
</section>
<section className="min-h-screen flex items-center justify-center">Contact / Footer</section>
</main>
</div>
</div>
)
}