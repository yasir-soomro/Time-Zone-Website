import React from "react"


export interface Ibuttons {
  name : string
  arrow : React.ReactNode
  options? :string[] 
  subOptions? : string[] 
  subArrow? : React.ReactNode
}


// in @/lib/menu.ts
export interface Ibutton {
  name: string;
  arrow?: React.ReactNode;
  subArrow?: React.ReactNode;
  options?: {
    label?: string;
    subOptions?: string[];
  }[];
}
