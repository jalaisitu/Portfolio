import React from "react";

// Renders every possible label in the same grid cell and shows only the
// current one, so a button keeps the width of its longest label and does not
// move under the cursor when its text changes. Hidden labels use
// visibility: hidden, which also keeps them out of the accessible name.
export default function StableLabel({ labels, current }) {
  return (
    <span className="stable-label">
      {labels.map((label) => (
        <span key={label} data-current={label === current}>
          {label}
        </span>
      ))}
    </span>
  );
}
