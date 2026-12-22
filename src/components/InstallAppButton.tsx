"use client";

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent;
    appinstalled: Event;
  }
}

// Captura o prompt de instalação no NÍVEL DO MÓDULO (antes do React montar).
// Isso evita perder o evento `beforeinstallprompt`, que pode disparar cedo
// (especialmente em visitas seguintes, quando o service worker já está ativo).
let deferredPrompt: BeforeInstallPromptEvent | null = null;

function estaInstalado() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIOSDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    window.dispatchEvent(new Event('pwa-install-ready'));
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    window.dispatchEvent(new Event('pwa-installed'));
  });
}

/**
 * Hook que detecta se o app pode ser instalado (Android/Chrome) e
 * dispara o prompt de instalação nativo.
 */
function usePWAInstall() {
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    const atualizar = () => setCanInstall(!!deferredPrompt && !estaInstalado());

    atualizar();
    window.addEventListener('pwa-install-ready', atualizar);
    window.addEventListener('pwa-installed', atualizar);
    window.addEventListener('appinstalled', atualizar);

    return () => {
      window.removeEventListener('pwa-install-ready', atualizar);
      window.removeEventListener('pwa-installed', atualizar);
      window.removeEventListener('appinstalled', atualizar);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    setCanInstall(false);
  };

  return { canInstall, install };
}

interface InstallAppButtonProps {
  variant?: ButtonProps['variant'];
  className?: string;
}

const InstallAppButton = ({ variant = 'outline', className }: InstallAppButtonProps) => {
  const { canInstall, install } = usePWAInstall();
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    setIsIOS(isIOSDevice());
    setIsStandalone(estaInstalado());
  }, []);

  // Android / desktop: instalação real via beforeinstallprompt
  if (canInstall) {
    return (
      <Button
        variant={variant}
        size="sm"
        className={cn('gap-2 w-full sm:w-auto', className)}
        onClick={install}
      >
        <Download className="h-4 w-4" />
        Instalar App
      </Button>
    );
  }

  // iOS (iPhone/iPad): não há instalação automática — mostra instruções
  if (isIOS && !isStandalone) {
    return (
      <Button
        variant={variant}
        size="sm"
        className={cn('gap-2 w-full sm:w-auto', className)}
        onClick={() =>
          toast('Como instalar no iPhone/iPad', {
            description: 'Toque no botão Compartilhar (⤴) e escolha "Adicionar à Tela de Início".',
          })
        }
      >
        <Download className="h-4 w-4" />
        Instalar App
      </Button>
    );
  }

  return null;
};

export default InstallAppButton;
