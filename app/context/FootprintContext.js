"use client";
import { createContext, useContext, useState } from "react";

const FootprintContext = createContext();

export function FootprintProvider({ children }) {
  const [forms, setForms] = useState({
    HomeEnergy: {},
    Transport: {},
    Food: {},
    Consumption: {},
    Waste: {},
    Offset: {},
  });


  // Update form function
  const updateForm = (formName, data) => {
    setForms((prev) => {
      const globalLocation = data.location || prev.globalLocation || "";

      return {
        ...prev,
        [formName]: {
          ...data,
          location: data.location || prev.globalLocation || "",
        },
        globalLocation,
      };
    });
  };

  // Reset forms
  const resetForms = () => {
    setForms({
      HomeEnergy: {},
      Transport: {},
      Food: {},
      Consumption: {},
      Waste: {},
      Offset: {},
    });
  };

  return (
    <FootprintContext.Provider 
      value={{ 
        forms, 
        updateForm, 
        resetForms,            
      }}
    >
      {children}
    </FootprintContext.Provider>
  );
}

export const useFootprint = () => useContext(FootprintContext);