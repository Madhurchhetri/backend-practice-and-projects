let users = {};

export const addUser = (userId, socketId, username) => {
  users[userId] = { socketId, username };
};

export const removeUser = (socketId) => {
  for (let id in users) {
    if (users[id].socketId === socketId) {
      delete users[id];
    }
  }
};

export const getUser = (userId) => {
  return users[userId];
};

// export const getAllUsers = () => {
//   return Object.keys(users);
// };
export const getAllUsers =()=>users;