import Content from "./components/Content";
import HelloWindow from "./components/HelloWindow";
import { HubConnectionBuilder } from "@microsoft/signalr";
import { useState } from "react";

function App() {
    const [connection, setConnection] = useState(null);
    const [messages, setMessages] = useState([]);
    const [username, setUsername] = useState("");
   
    const CloseChat = async () => {
        await connection.stop();
        setConnection(null);
        setUsername("");
        
    };

    const joinChat = async (userName) => {
        const connection = new HubConnectionBuilder()
            .withUrl("http://localhost:5006/chat")
            .build();

        connection.on("ReciveJoin", (message) => {
            setUsername(userName);
            setMessages((prev) => [...prev, { username: username, message }]);
        });

        connection.on("Receive", (user, message) => {
            setMessages((prev) => [...prev, { username: user, message }]);
        });


        try {
            await connection.start();
            setConnection(connection);
            await connection.invoke("JoinChat", userName);
        } catch (error) {
            console.log(error);
        }
    };

    

    return (
        <div>
            {connection
                ? (<Content messages={messages} userName={username} connection={connection} closeChat={CloseChat}/>)
                : (<HelloWindow joinChat={joinChat}/>)
            }
        </div>
    );
}

export default App;