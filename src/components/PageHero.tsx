import type { ReactNode } from "react";

/** The top of a subpage: the title, and one line beside it. */
export function PageHero({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="wrap page-top">
      <h1 className="title-xl">{title}</h1>
      <p className="page-lead">{lead}</p>
      {children}
    </section>
  );
}
