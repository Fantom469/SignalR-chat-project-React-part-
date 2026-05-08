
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
      await connection.invoke("JoinChat", userName);
      console.log(`З підключенням ${userName}`);
   } catch (error) {
      console.log(error)
   }

};


function App()
{

     return(
        <div>
           <HelloWindow joinChat={joinchat}/>
        </div>
     );
}


export default App;