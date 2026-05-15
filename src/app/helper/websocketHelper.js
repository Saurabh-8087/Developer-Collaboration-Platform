const authClients = new Map(); // Store authenticated users' socket connections
const guestClients = new Set(); // Store guest socket connections

// Save client connection
exports.addClient = (userId, socket) => {
    authClients.set(userId, socket);
};

// Remove client on disconnect
exports.removeClient = (userId) => {
    authClients.delete(userId);
};

// Send message to a specific user
exports.sendMessageToUser = (userId, message) => {
    const socket = authClients.get(userId);
    if (socket) {
        socket.emit("message", message);
    }
};

// Send message to multiple users
exports.sendMessageToUsers = (userIds, message) => {
    userIds.forEach(userId => {
        const socket = authClients.get(userId);
        if (socket) {
            socket.emit("message", message);
        }
    });
};

// Send message to all authenticated users
exports.sendMessageToAllUsers = (message) => {
    authClients.forEach(socket => {
        socket.emit("message", message);
    });
};

// Add guest connection
exports.addGuestConnection = (socket) => {
    guestClients.add(socket);
};

// Remove guest connection
exports.removeGuestConnection = (socket) => {
    guestClients.delete(socket);
};

// Broadcast to all guest users only
exports.broadcastToGuests = (message) => {
    guestClients.forEach(socket => {
        socket.emit("message", message);
    });
};

// Broadcast to everyone (both authenticated & guest)
exports.broadcastToAll = (message) => {
    authClients.forEach(socket => {
        socket.emit("message", message);
    });
    guestClients.forEach(socket => {
        socket.emit("message", message);
    });
};

// const authClients = new Map(); // Store WebSocket connections
// const guestClients = new Set(); // Store only guest WebSocket connections
// // Save client connection
// exports.addClient = (userId, ws) => {
// 	authClients.set(userId, ws);
// 	// console.log(`User ${userId} connected`);
// };

// // Remove client on disconnect
// exports.removeClient = (userId) => {
// 	authClients.delete(userId);
// 	// console.log(`User ${userId} disconnected`);
// };

// // Send message to a specific user

// const sendMessage = (userId, message) => {
// 	const ws = authClients.get(userId);
// 	if (ws && ws.readyState === 1) {
// 		ws.send(JSON.stringify(message));
// 	}
// };

// exports.sendMessageToUser = (userId, message) => {
// 	sendMessage(userId, message);
// };

// exports.sendMessageToUsers = (userIds, message) => {
// 	userIds.forEach(userId => sendMessage(userId, message));
// };

// exports.sendMessageToAllUsers = (message) => {
// 	authClients.forEach(ws => {
// 		if (ws && ws.readyState === 1) {
// 			ws.send(JSON.stringify(message));
// 		}
// 	});
// };

// // Add guest connection (only for non-authenticated users)
// exports.addGuestConnection = (ws) => {
// 	guestClients.add(ws);
// };

// // Remove guest connection
// exports.removeGuestConnection = (ws) => {
// 	guestClients.delete(ws);
// };

// // Broadcast to all guest users only
// exports.broadcastToGuests = (message) => {
// 	guestClients.forEach(ws => {
// 		if (ws && ws.readyState === 1) {
// 			ws.send(JSON.stringify(message));
// 		}
// 	});
// };

// // Broadcast to everyone (both auth & guest)
// exports.broadcastToAll = (message) => {
// 	authClients.forEach(ws => {
// 		if (ws && ws.readyState === 1) {
// 			ws.send(JSON.stringify(message));
// 		}
// 	});
// 	guestClients.forEach(ws => {
// 		if (ws && ws.readyState === 1) {
// 			ws.send(JSON.stringify(message));
// 		}
// 	});
// };