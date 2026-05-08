import { useState } from "react";
import React from "react";
import Content from "./Content";

const HelloWindow = ({joinChat}) =>
{
     const[name, setName] = useState("");

const onSubmit = () =>
{
   joinChat(name);
}


    return(
        <div className="d-flex flex-column mb-3 justify-content-center align-items-center vh-100">
             
            <h2 className="fw-bold fs-3 ">Вхід до чату</h2>
           
            <div className="form-floating col-2">
  <input onChange={(e)=> setName(e.target.value) } type="text" className="form-control mb-3" id="floatingInput" placeholder="name" />
  <label for="floatingInput">Введіть ваше і'мя</label>
</div>
            <div className="d-grid col-2">
            <button onClick={onSubmit} type="button" className="btn btn-outline-primary p-3 fw-bold fs-5">Увійти</button>
            </div>
            
        </div>
    );
}

export default HelloWindow;