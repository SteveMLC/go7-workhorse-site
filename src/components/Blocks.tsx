import type { Block, Section } from "@/lib/content";
import { Inline } from "./Inline";
import { LazyVideo } from "./LazyVideo";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.kind) {
          case "p":
            return (
              <p key={index}>
                <Inline text={block.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={index}>
                {block.items.map((item, i) => (
                  <li key={i}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index}>
                {block.items.map((item, i) => (
                  <li key={i}>
                    <Inline text={item} />
                  </li>
                ))}
              </ol>
            );
          case "code":
            return (
              <pre key={index}>
                <code>{block.text}</code>
              </pre>
            );
          case "h":
            return (
              <h3 key={index}>
                <Inline text={block.text} />
              </h3>
            );
          case "video":
            return (
              <figure className="shotfig" key={index}>
                <div className="panel">
                  <LazyVideo
                    src={block.src}
                    poster={block.poster}
                    width={block.width}
                    height={block.height}
                    alt={block.alt}
                  />
                </div>
                {block.caption ? (
                  <figcaption>
                    <Inline text={block.caption} />
                  </figcaption>
                ) : null}
              </figure>
            );
          case "image":
            return (
              <figure className="shotfig" key={index}>
                <div className="panel">
                  <img src={block.src} width={block.width} height={block.height} alt={block.alt} loading="lazy" decoding="async" />
                </div>
                {block.caption ? (
                  <figcaption>
                    <Inline text={block.caption} />
                  </figcaption>
                ) : null}
              </figure>
            );
          case "table":
            return (
              <div className="table-wrap" key={index}>
                <table>
                  <thead>
                    <tr>
                      {block.head.map((cell) => (
                        <th key={cell} scope="col">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              <Inline text={cell} />
                            </th>
                          ) : (
                            <td key={c}>
                              <Inline text={cell} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}

function isFootage(block: Block): boolean {
  return block.kind === "video" || block.kind === "image";
}

/** Splits a section into runs: each clip alone, and the text between two clips together. */
function runs(blocks: Block[]): Block[][] {
  const out: Block[][] = [];
  blocks.forEach((block, index) => {
    if (index === 0 || isFootage(block) || isFootage(blocks[index - 1])) out.push([]);
    out[out.length - 1].push(block);
  });
  return out;
}

/** A run of titled sections with anchor ids, for the long pages. */
export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section) => (
        <section className="doc-section" id={section.id} key={section.id}>
          <h2>
            <a href={`#${section.id}`}>{section.title}</a>
          </h2>
          {runs(section.blocks).map((run, index) => (
            <div className={isFootage(run[0]) ? "footage" : "doc-text"} key={index}>
              <Blocks blocks={run} />
            </div>
          ))}
        </section>
      ))}
    </>
  );
}

/** "On this page" — one chip per section. */
export function OnThisPage({ sections, extra = [] }: { sections: Section[]; extra?: { id: string; title: string }[] }) {
  const items = [...sections.map((s) => ({ id: s.id, title: s.title })), ...extra];
  return (
    <nav className="chips" aria-label="On this page">
      {items.map((item) => (
        <a key={item.id} href={`#${item.id}`}>
          {item.title}
        </a>
      ))}
    </nav>
  );
}
