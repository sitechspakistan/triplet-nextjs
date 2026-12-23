"use client";

import { createContext, useContext, useState } from "react";

const QuoteContext = createContext(null);

/** Services picked for the quote, shared by the services list, the bar at the bottom and the form. */
export const useQuote = () => useContext(QuoteContext);

export default function QuoteProvider({ children }) {
  const [picked, setPicked] = useState([]);
  const toggle = (name) =>
    setPicked((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));
  const clear = () => setPicked([]);

  return <QuoteContext value={{ picked, toggle, clear }}>{children}</QuoteContext>;
}
