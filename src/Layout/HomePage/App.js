
import React from "react";
import Content from "./components/Content";
import HelloWindow from "./components/HelloWindow";
import { HubConnectionBuilder } from "@microsoft/signalr";

const joinchat = async (userName) =>{
   
   const connection = new HubConnectionBuilder()
   .withUrl("http://localhost:5006/chat")
   .build();


   try {
      await connection.start();
      await connection.invoke("Send", message, userName);
   } catch (error) {
      console.log(error)
   }

};


function App()
{

     return(
        <div>
           <HelloWindow />
        </div>
     );
}


export default App;