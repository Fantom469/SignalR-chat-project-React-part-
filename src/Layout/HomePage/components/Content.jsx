import React, { useRef, useState } from "react";
import Message from "./Message";

//Реулизовать отпраку сообщений
const Content = ({ messages, userName, connection, closeChat}) => {
    const[message, setMessage] = useState("");
    const inputRef = useRef();
   
     
     

    const onSend = async () =>{
    
       if(!message.trim())
        return;

       try
       {
        
              await connection.invoke("Send", userName, message);
               setMessage("");
              inputRef.current.value = "";
             
              
       }
       catch(error){
            console.log("Send error",error);
       }
    };
    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="w-100" style={{ maxWidth: "700px", height: "80vh" }}>
                 <button onClick={closeChat} type="button" className="btn-close  " aria-label="Close"></button>
                <div className="border rounded-top p-3 bg-light overflow-auto"
                     style={{ height: "85%" }}>
                    {messages && messages.map((messageInfo, index) => (
                        <Message messageInfo={messageInfo} key={index}/>
                    ))}
                </div>

                <div className="input-group">
                    <input onChange={(e)=> setMessage(e.target.value)} ref={inputRef} type="text" className="form-control" placeholder="Введіть повідомлення..."/>
                    <button onClick={onSend} className="btn btn-outline-secondary" type="button">
                        Надіслати
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Content;