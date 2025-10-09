import { io } from 'socket.io-client'

let socket = null

export function connectSocket(){
  if (socket) return socket
  const url = 'http://localhost:3001'
  socket = io(url, { withCredentials: true, autoConnect: true, transports: ['websocket'] })
  return socket
}

export function getSocket(){
  return socket
}
