import React from "react";

// const Export = ({ learn, isDone }) => {
//   return (
//     <div>
//       <h1>
//         learning {learn} {isDone ? " is amazing laibrary" : " is horable"}{" "}
//       </h1>
//     </div>
//   );
// };

// export default Export;

// conditional rendaring : &&

// export default function Export({ task, isDone, time = 0 }) {
//   return (
//     <div>
//       {isDone && (
//         <li>
//           {task}: {time}
//         </li>
//       )}
//     </div>
//   );
// }

// conditional rendaring : ||
// export default function Export({ task, isDone, time = 0 }) {
//   return (
//     <div>
//       {isDone || (
//         <li>
//           {task}: {time}
//         </li>
//       )}
//     </div>
//   );
// }

// conditional rendering : 6 use variable
export default function Export({ task, isDone, time }) {
  const displayTime = time ? "✔" : "don't finish";
  let listItem;
  if (isDone) {
    listItem = (
      <li>
        done: {task} time: {displayTime}
      </li>
    );
  } else {
    listItem = (
      <li>
        pending: {task} time: {displayTime}
      </li>
    );
  }
  return listItem;
}
