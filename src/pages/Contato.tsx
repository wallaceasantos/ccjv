import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

const Contato = () => {
  const openMaps = () => {
    const address = "Avenida Tarumã, 1670, Praça 14 de Janeiro, Manaus - AM";
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <div className="animate-gentle-fade">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-serenity">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="mx-auto mb-6 p-4 bg-primary/20 rounded-full w-fit">
                <MapPin className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary mb-6">
              Faça-nos uma Visita
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Você é sempre bem-vindo em nossa casa de oração
            </p>
          </div>
        </div>
      </section>

      {/* Informações de Contato e Mapa */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Coluna da Esquerda - Informações */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-3xl font-bold text-primary mb-8">
                  Como Nos Encontrar
                </h2>
              </div>

              {/* Endereço */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-heading text-xl">
                      Nosso Endereço
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <address className="not-italic text-foreground/80 leading-relaxed">
                    <p className="font-semibold text-lg text-primary mb-2">
                      Comunidade Cristã Jesus é a Vitória
                    </p>
                    <p>Avenida Tarumã, número 1670</p>
                    <p>Bairro Praça 14 de Janeiro</p>
                    <p>Manaus, AM, Brasil</p>
                  </address>
                  <Button 
                    onClick={openMaps}
                    className="mt-4 w-full"
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Ver no Google Maps
                  </Button>
                </CardContent>
              </Card>

              {/* Contato */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-heading text-xl">
                      Entre em Contato
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Telefone</p>
                      <p className="text-muted-foreground">(92) 3234-6058</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">E-mail</p>
                      <p className="text-muted-foreground">ccjv1670@gmail.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Horários */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-heading text-xl">
                      Horários Principais
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                      <span className="font-medium">Domingo (Manhã)</span>
                      <span className="text-primary font-semibold">08:20h</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                      <span className="font-medium">Domingo (Noite)</span>
                      <span className="text-primary font-semibold">18:30h</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                      <span className="font-medium">Terça-feira</span>
                      <span className="text-primary font-semibold">15:00h</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                      <span className="font-medium">Quinta-feira</span>
                      <span className="text-primary font-semibold">19:00h</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded-lg bg-muted/30">
                      <span className="font-medium">Sábado</span>
                      <span className="text-primary font-semibold">19:00h</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Coluna da Direita - Mapa */}
            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="overflow-hidden">
                <CardHeader className="text-center">
                  <CardTitle className="font-heading text-xl">
                    Nossa Localização
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="aspect-square">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.0066754815535!2d-59.99999999999999!3d-3.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMDYnMDAuMCJTIDU5wrA1OScyNy4wIlc!5e0!3m2!1spt-BR!2sbr!4v1640000000000!5m2!1spt-BR!2sbr&q=Avenida+Tarum%C3%A3,+1670,+Pra%C3%A7a+14+de+Janeiro,+Manaus+-+AM"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Localização da Comunidade Cristã Jesus é a Vitória"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mensagem de Convite */}
      <section className="py-16 bg-serenity">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
              Você é Bem-Vindo!
            </h2>
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                Nossa igreja é um lugar onde todos são recebidos com amor e carinho. 
                Não importa de onde você vem ou qual sua história, aqui você encontrará 
                uma família que o acolherá de braços abertos.
              </p>
              <div className="bg-white/70 rounded-lg p-6 border border-primary/20">
                <p className="font-semibold text-primary text-lg mb-2">
                  Primeira visita?
                </p>
                <p className="text-foreground/80">
                  Não se preocupe como você está. Venha e sinta o amor 
                  de Jesus Cristo através da nossa comunidade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;