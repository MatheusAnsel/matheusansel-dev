// Pasta central de conteudo editavel.
// Tudo que e texto visivel ou URL de botao do site esta aqui; editar estes arquivos
// nao exige mexer nos componentes. Importe tudo por "@/content".

export * from './profile';
export * from './projects';
export * from './stack';
export * from './sync';
export { syncedAt } from './projects';
export { discovered } from './synced';
export * from './content';
export * from './navigation';
export { contentFor, type SiteContent } from './localized';
