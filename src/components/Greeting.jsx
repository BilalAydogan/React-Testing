import React from "react";
export default function Greeting({ name }) {
  return <h1>Merhaba, {name || "Dünya"}</h1>;
}
