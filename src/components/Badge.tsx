import React from "react";
type BadgeProps = {
  label: string;
  color?: string;
};

export default function Badge({ label, color }: BadgeProps) {
  return (
  <div>
    <h1>label:{label}</h1>
    <h2>color : {color || "white"} </h2>
  </div>
  );
}