import React, { createContext, useState } from "react";

export const GeneralContext = createContext();

export const GeneralContextProvider = ({ children }) => {
  const [someState, setSomeState] = useState(null);

  return (
    <GeneralContext.Provider value={{ someState, setSomeState }}>
      {children}
    </GeneralContext.Provider>
  );
};
