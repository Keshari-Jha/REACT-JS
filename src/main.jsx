import {createElement} from "react";
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"))
const ReactElement = createElement("h1", null, "Hello, React!!!!")

console.log(ReactElement)

root.render(
  ReactElement
);


