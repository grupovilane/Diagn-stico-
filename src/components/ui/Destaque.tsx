import { Fragment } from "react";

/** Converte **trecho** em <strong>trecho</strong>. Usado nos textos que vêm de listas. */
export default function Destaque({ children }: { children: string }) {
  const partes = children.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {partes.map((p, i) => (i % 2 === 1 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}
