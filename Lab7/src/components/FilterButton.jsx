import React from "react";

export default function FilterButton({label, selected, choose}) {
  return <button aria-pressed={selected} aria-label={"Show " + label + " tasks"}
    onClick={() => choose(label)}>{label}</button>;
}
