import React, { Suspense } from 'react';


const RemoteApp = React.lazy(() => import('mfe1/App'));


export default function App() {
return (
<div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
<h1>Host Container</h1>
<p>This is the host app. Below is the remote micro-frontend loaded at runtime.</p>
<Suspense fallback={<div>Loading remote...</div>}>
<RemoteApp />
</Suspense>
</div>
);
}