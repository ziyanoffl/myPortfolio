import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

it("renders the career report without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  expect(div.textContent).toContain("Ziyan");
  expect(div.textContent).toContain("Operating review");
  expect(div.querySelector("#correspondence")).not.toBeNull();
  expect(div.querySelectorAll(".tl-row").length).toBeGreaterThan(0);
  ReactDOM.unmountComponentAtNode(div);
});
