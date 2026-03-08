import React from "react";

/**
 * Step 1: Define a Props interface.
 * - This tells TypeScript what props the component expects.
 * - In this case, Greeting expects a single prop: name (string).
 */
interface Props {
  name: string;
}

/**
 * Step 2: Convert the component to TypeScript.
 * - Use React.FC<Props> to type the functional component.
 * - This ensures that if you pass a non-string to "name", TypeScript will show an error.
 */
const Greeting: React.FC<Props> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
