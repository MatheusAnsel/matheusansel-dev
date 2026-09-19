export interface MailtoParams {
  to: string;
  subject: string;
  name: string;
  email: string;
  message: string;
}

/**
 * Monta um link mailto: com todos os campos codificados.
 * Nome, e-mail e mensagem digitados pelo visitante podem conter &, #, espacos
 * e acentos, entao nada pode ser concatenado sem encodeURIComponent.
 */
export function buildMailto({ to, subject, name, email, message }: MailtoParams): string {
  const body = `Nome: ${name}\r\nE-mail: ${email}\r\n\r\n${message}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
