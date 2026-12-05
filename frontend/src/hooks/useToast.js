import { useState, useRef } from "react";

export default function useToast() {
  const [message, setMessage] = useState("");
  const timer = useRef(null);

  const showToast = (text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3000);
  };

  return { message, showToast };
}