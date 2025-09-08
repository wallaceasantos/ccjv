import { Link } from 'react-router-dom';
import churchLogo from '@/assets/church-logo.jpg';

const Footer = () => {
  return (
    <footer className="bg-divine-shadow text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo e Nome da Igreja */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src={churchLogo} 
                alt="Comunidade Cristã Jesus é a Vitória" 
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-heading text-lg font-bold">
                  Jesus é a Vitória
                </h3>
                <p className="text-sm text-gray-300">Comunidade Cristã</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 text-center md:text-left max-w-xs">
              Um lugar de fé, esperança e amor em Manaus.
            </p>
          </div>

          {/* Links Rápidos */}
          <div className="text-center md:text-left">
            <h4 className="font-heading text-lg font-semibold mb-4">
              Links Rápidos
            </h4>
            <nav className="flex flex-col space-y-2">
              <Link 
                to="/" 
                className="text-gray-300 hover:text-golden-light transition-colors"
              >
                Início
              </Link>
              <Link 
                to="/agenda" 
                className="text-gray-300 hover:text-golden-light transition-colors"
              >
                Agenda Semanal
              </Link>
              <Link 
                to="/ao-vivo" 
                className="text-gray-300 hover:text-golden-light transition-colors"
              >
                Assista Ao Vivo
              </Link>
              <Link 
                to="/contato" 
                className="text-gray-300 hover:text-golden-light transition-colors"
              >
                Contato
              </Link>
            </nav>
          </div>

          {/* Endereço */}
          <div className="text-center md:text-left">
            <h4 className="font-heading text-lg font-semibold mb-4">
              Nossa Localização
            </h4>
            <address className="not-italic text-gray-300 space-y-1">
              <p>Avenida Tarumã, 1670</p>
              <p>Bairro Praça 14 de Janeiro</p>
              <p>Manaus, AM, Brasil</p>
            </address>
          </div>
        </div>

        {/* Direitos Autorais */}
        <div className="border-t border-gray-600 mt-8 pt-6 text-center">
          <p className="text-sm text-gray-400">
            Copyright © 2025 Comunidade Cristã Jesus é a Vitória. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;