/** Entrada suave usada nas secoes: fade + slide de 16px, uma vez por carregamento. */
export const fade = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

/** Variante para itens de grade, com atraso escalonado pelo indice. */
export const stagger = (i: number, step = 0.05) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, delay: i * step },
});
