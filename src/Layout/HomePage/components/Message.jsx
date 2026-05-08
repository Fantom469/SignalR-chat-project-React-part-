import React from "react";

const Message = ({ messageInfo }) => {
    return (
        <div className="d-flex justify-content-start mb-2">
            <span className="fw-bold me-2">{messageInfo.username}</span>
            <div className="bg-white border rounded p-2" style={{ maxWidth: "60%" }}>
                {messageInfo.message}
            </div>
        </div>
    );
}

export default Message;