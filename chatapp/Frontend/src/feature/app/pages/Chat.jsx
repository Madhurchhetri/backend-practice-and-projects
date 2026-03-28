// import { useEffect, useState } from "react";
// import { socket } from "../../../socket";

// export default function Chat() {
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [message, setMessage] = useState("");
//   const [chat, setChat] = useState([]);

//   useEffect(() => {
//     socket.emit("join", user._id);

//     socket.on("receiveMessage", (data) => {
//       setChat((prev) => [...prev, data]);
//     });
//   }, []);

//   const send = () => {
//     socket.emit("sendMessage", {
//       senderId: user._id,
//       receiverId: "OTHER_USER_ID",
//       senderUsername: user.username,
//       message
//     });

//     setChat((prev) => [...prev, {  senderUsername: user.username, senderId: user._id, message }]);
//     setMessage("");
//   };

//   return (
//     <div>
//       <h2>Chat</h2>

//       {chat.map((c,i)=>(
//         <p key={i}><b>{c.senderUsername}:</b> {c.message}</p>
//       ))}

//       <input value={message}
//         onChange={(e)=>setMessage(e.target.value)} />

//       <button onClick={send}>Send</button>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { socket } from "../../../socket";
import { API } from "../service/api"; // 👈 add this

export default function Chat() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [users, setUsers] = useState({});
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    if (!user) return;

    // ✅ JOIN SOCKET
    socket.emit("join", {
      userId: user._id,
      username: user.username
    });


    // ✅ ONLINE USERS
    const handleUsers = (data) => {
      console.log("ONLINE USERS:", data);
      setUsers(data);
    };

    // ✅ RECEIVE MESSAGE
    const handleMessage = (data) => {
      // 👇 Only show message of selected user
      if (data.senderId === selectedUser) {
        setChat((prev) => [...prev, data]);
      }
    };

    socket.on("onlineUsers", handleUsers);
    socket.on("receiveMessage", handleMessage);

    // ✅ CLEANUP (VERY IMPORTANT)
    return () => {
      socket.off("onlineUsers", handleUsers);
      socket.off("receiveMessage", handleMessage);
    };

  }, [selectedUser]);

  //old messages 
const loadMessages = async (id) => {
  try {
    const res = await API.get(`/chat/${id}`);
    setChat(res.data);
  } catch (err) {
    console.log(err);
  }
};

  // ✅ SEND MESSAGE
  const send = () => {
    if (!selectedUser || !message) return;

    socket.emit("sendMessage", {
      senderId: user._id,
      receiverId: selectedUser,
      message
    });

    setChat((prev) => [
      ...prev,
      { senderId: user._id, message }
    ]);

    setMessage("");
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* 🔥 SIDEBAR */}
      <div style={{ width: 250, borderRight: "1px solid gray", padding: 10 }}>
        <h3>Users</h3>

        {Object.entries(users).length === 0 && (
          <p>No users online</p>
        )}

        {Object.entries(users).map(([id, u]) => {
          if (id === user._id) return null;

          return (
            <div
              key={id}
              onClick={() => {
                setSelectedUser(id);
                // setChat([]); // clear old chat
                loadMessages(id);
              }}
              style={{
                padding: 8,
                cursor: "pointer",
                background: selectedUser === id ? "#ddd" : ""
              }}
            >
              {u.username}
            </div>
          );
        })}
      </div>

      {/* 💬 CHAT BOX */}
      <div style={{ flex: 1, padding: 20 }}>

        <h3>
          Chat with:{" "}
          {selectedUser ? users[selectedUser]?.username : "Select user"}
        </h3>

        <div style={{
          height: 400,
          overflowY: "auto",
          border: "1px solid gray",
          padding: 10
        }}>
          {chat.map((c, i) => (
            <p key={i}>
              <b>
                {c.senderId === user._id
                  ? "Me"
                  : users[c.senderId]?.username}
                :
              </b>{" "}
              {c.message}
            </p>
          ))}
        </div>

        <br />

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
        />

        <button onClick={send}>Send</button>

      </div>
    </div>
  );
}