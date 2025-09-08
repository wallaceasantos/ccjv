import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, MapPin, Heart, History, Mail } from 'lucide-react';
import heroImage from '@/assets/hero-worship.jpg';
import ccjv from '@/assets/ccjv.jpg';

const Home = () => {
  const upcomingServices = [
    {
      day: 'Domingo',
      service: 'Culto de Celebração ao Senhor Deus',
      time: '18:30h',
      icon: Calendar
    },
    {
      day: 'Terça-feira',
      service: 'Culto da Tarde da Vitória',
      time: '15:00h',
      icon: Calendar
    },
    {
      day: 'Quinta-feira',
      service: 'Culto de Cura e Libertação',
      time: '19:00h',
      icon: Calendar
    },
    {
      day: 'Sábado',
      service: 'Culto de Campanha',
      time: '19:00h',
      icon: Calendar
    }
  ];

  return (
    <div className="animate-gentle-fade">
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: `url(${ccjv})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-gentle-fade">
            Comunidade Cristã<br />
            <span className="text-golden-light">Jesus é a Vitória</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 font-light">
            Um lugar de fé, esperança e amor
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg">
              <Link to="/ao-vivo">Assista ao Vivo</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-foreground px-8 py-3 text-lg">
              <Link to="/contato">Faça-nos uma Visita</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mensagem de Boas-vindas */}
      <section className="py-16 bg-serenity">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
              Bem-vindos à Nossa Comunidade
            </h2>
            <blockquote className="text-lg md:text-xl text-foreground/80 italic leading-relaxed mb-6">
              "Sejam todos bem-vindos à nossa casa de oração e adoração. Aqui encontrarão um lugar de 
              paz, onde o amor de Cristo nos une em uma família espiritual. Que Deus abençoe cada um 
              que nos visita e que sintam o calor do Seu amor através da nossa comunidade."
            </blockquote>
            <p className="font-semibold text-primary">
              — Missionária Presidente Ruth Almeida de Oliveira
            </p>
          </div>
        </div>
      </section>

      {/* Agenda Rápida */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Próximos Cultos
            </h2>
            <p className="text-lg text-muted-foreground">
              Venha adorar conosco nos próximos dias
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {upcomingServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow flex flex-col h-full">
                  <CardHeader className="pb-4">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-heading text-lg">
                      {service.day}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1 justify-between">
                    <CardDescription className="text-base mb-2">
                      {service.service}
                    </CardDescription>
                    <div className="flex items-center justify-center text-primary font-semibold mt-auto">
                      <Clock className="h-4 w-4 mr-1" />
                      {service.time}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Acesso Rápido - SEÇÃO COM AS CORREÇÕES */}
      <section className="py-16 bg-serenity">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Conheça Mais Sobre Nós
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* CARD 1: Nossa História - CORRIGIDO */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                  <History className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">
                  Nossa História
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center flex flex-col flex-1">
                <CardDescription className="text-base mb-6">
                  Descubra como Deus tem conduzido nossa jornada de fé ao longo dos anos 
                  e como nossa comunidade foi estabelecida através de Sua infinita bondade.
                </CardDescription>
                
                <Button asChild className="w-full mt-auto">
                  <Link to="/nossa-historia">
                    <History className="h-4 w-4 mr-2" />
                    Conheça Nossa História
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* CARD 2: Visite-nos - CORRIGIDO */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">
                  Visite-nos
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center flex flex-col flex-1">
                <CardDescription className="text-base mb-6">
                  Estamos localizados na Praça 14 de Janeiro, em Manaus. 
                  Venha nos conhecer pessoalmente e sinta o calor da nossa família cristã.
                </CardDescription>
                
                <Button asChild variant="outline" className="w-full mt-auto">
                  <Link to="/contato">
                    <Mail className="h-4 w-4 mr-2" />
                    Entre em Contato
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;