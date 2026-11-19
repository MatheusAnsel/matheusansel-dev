import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
import { contentFor } from '@/content/localized';
import { currentLang } from '@/lib/lang';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Se algum componente quebrar, mostra uma mensagem no idioma do site e um link para a Home
 * (em vez de uma tela em branco).
 */
export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Error caught by boundary:', error, errorInfo);
    }
  }

  public render() {
    if (!this.state.hasError) return this.props.children;

    const { error } = contentFor(currentLang()).uiText;
    return (
      <div role="alert" className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md text-center space-y-6">
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-destructive/10">
              <AlertCircle aria-hidden className="size-12 text-destructive" />
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-light tracking-wide">{error.title}</h1>
            <p className="text-base text-muted-foreground leading-relaxed">{error.text}</p>
          </div>
          {/* Recarga completa de proposito: depois de um erro, o estado do React nao e confiavel. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-white/85 transition min-h-12"
          >
            {error.back}
          </a>
        </div>
      </div>
    );
  }
}
