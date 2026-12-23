"use client";
import { useState } from "react";
import Bar from "./ask/Bar";
import Talk from "./ask/Talk";

// The visitor asks and gets short answers with proof. Then I ask.
const Ask = () => {
  const [question, setQuestion] = useState("");
  return (
    <>
      <section id="skills" className="wrap scroll-mt-[72px] pb-20 pt-10 lg:pb-28 lg:pt-16">
        <h2 className="heading !text-[clamp(2.5rem,7vw,6.5rem)]">Ask me anything</h2>
        <p className="mb-8 mt-4 max-w-2xl text-lg text-muted lg:mb-12 lg:mt-6 lg:text-xl">
          Pick a question or type your own. You can also type the name of a tool.
        </p>
        <Bar
          onUnknown={(text) => {
            setQuestion(text);
            document.querySelector("#contact").scrollIntoView();
          }}
        />
      </section>
      <Talk question={question} />
    </>
  );
};

export default Ask;
