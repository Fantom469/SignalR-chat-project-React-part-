import React from "react";
import Message from "./Message";

const Content = ({ messages, userName }) => {
    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="w-100" style={{ maxWidth: "700px", height: "80vh" }}>

                <div className="border rounded-top p-3 bg-light overflow-auto"
                     style={{ height: "85%" }}>
                    {messages && messages.map((messageInfo, index) => (
                        <Message messageInfo={messageInfo} key={index}/>
                    ))}
                </div>

                <div className="input-group">
                    <input type="text" className="form-control" placeholder="Введіть повідомлення..."/>
                    <button className="btn btn-outline-secondary" type="button">
                        Надіслати
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Content;