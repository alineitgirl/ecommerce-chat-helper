import React, { useState, useEffect, useRef } from "react";
import { FaRobot, FaPapePlane, FaTimes, FaCommentDots } from "react-icons/fa";

const isOpen = true;

const ChatWidget = () => {
  return (
    <div className={`chat-widget-container ${isOpen ? "open" : ""}`}></div>
  );
};

export default ChatWidget;
