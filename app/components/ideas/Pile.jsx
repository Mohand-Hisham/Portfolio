"use client";
import useReducedMotion from "./useReducedMotion";
import Tools from "./pile/Tools";
import Cards from "./pile/Cards";
import Letter from "./pile/Letter";

// Everything is a thing the visitor can pick up: the tools are a pile of
// tiles, my story is cards on a table and the form is a letter.
const Pile = () => {
  const isCalm = useReducedMotion();
  return (
    <>
      <Tools />
      <Cards isCalm={isCalm} />
      <Letter isCalm={isCalm} />
    </>
  );
};

export default Pile;
