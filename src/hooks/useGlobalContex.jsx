import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

export const useGlobalContex = () => {
  const context = useContext(GlobalContext);

  if (!context) {
    throw new Error("useGlobalContex() must be used inside GlobalContextProvider");
  }

  return context;
};
