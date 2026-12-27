// the project has no browser types: tsc checks it for Bun and for the Worker
declare const location: { reload: () => void }

new WebSocket('/').onmessage = () => location.reload()
