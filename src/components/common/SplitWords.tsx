import { Fragment, type CSSProperties } from 'react';

/**
 * Quebra um titulo em palavras para o reveal "mask" (cada palavra sobe de dentro de uma mascara,
 * uma depois da outra). Os espacos continuam no texto, entao leitores de tela, busca do navegador
 * e o HTML pre-renderizado leem a frase inteira normalmente.
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="word">
            <span className="word-inner" style={{ '--i': i } as CSSProperties}>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}
