import React from "react";

export default function Library({ task, isDone, time = 0 }) {
  return isDone ? (
    <li>
      done: {task} time: {time}{" "}
    </li>
  ) : (
    <li>Not done; {task} </li>
  );
}


