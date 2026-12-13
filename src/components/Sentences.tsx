import { Fragment } from "react";

/** Sets each sentence as one piece, so a narrow column breaks between two sentences and not inside one. */
export function Sentences({ text }: { text: string }) {
  return text.split(/(?<=\.) /).map((sentence, index) => (
    <Fragment key={sentence}>
      {index > 0 ? " " : null}
      <span className="sentence">{sentence}</span>
    </Fragment>
  ));
}
