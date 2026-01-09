import { io } from "socket.io-client";

const SOCKET_URL = window.location.origin;

export const socket = io(SOCKET_URL, {
  autoConnect: false,
});

export function connectSocket() {
  if (!socket.connected) {
    socket.connect();
  }
}

export function disconnectSocket() {
  if (socket.connected) {
    socket.disconnect();
  }
}

// Group-specific socket functions
export function joinGroup(groupId: string) {
  socket.emit("join-group", groupId);
}

export function leaveGroup(groupId: string) {
  socket.emit("leave-group", groupId);
}

export function sendMessage(groupId: string, message: any) {
  socket.emit("send-message", { groupId, message });
}

export function onNewMessage(callback: (message: any) => void) {
  socket.on("new-message", callback);
}

export function offNewMessage() {
  socket.off("new-message");
}

export function sendTyping(groupId: string, userName: string, isTyping: boolean) {
  socket.emit("typing", { groupId, userName, isTyping });
}

export function onUserTyping(callback: (data: { userName: string; isTyping: boolean }) => void) {
  socket.on("user-typing", callback);
}

export function offUserTyping() {
  socket.off("user-typing");
}
