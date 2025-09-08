import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

const Eventos = () => {
  const upcomingEvents = [
    {
      title: "Recebimento e Distribuição de Cestas Básicas",
      date: "7 de Setembro, 2025",
      time: "18:30h",
      location: "Templo Principal",
      description: "Receberemos cestas básicas para famílias em vulnerabilidade. Agradecemos aos doadores e voluntários por esse gesto de solidariedade",
      category: "Social",
      attendees: "Membros da Igreja e Comunidade"
    },
    {
      title: "Dia da EBD",
      date: "21 de Stembro, 2025",
      time: "08:20h", 
      location: "Templo Principal",
      description: "Na Escola Bíblica Dominical, cada domingo é uma semente de fé plantada no coração, florescendo em vidas transformadas pela Palavra de Deus",
      category: "Comemoração",
      attendees: "Membros da Igreja"
    },
    {
      title: "Congresso de Jovens",
      date: "27 e 28 de Stembro, 2025", 
      time: "19:15h",
      location: "Templo Principal",
      description: "Não fomos feitos para nos encaixar no mundo. Fomos chamados para transformá-lo!",
      category: "Conferência",
      attendees: "Membros da Igreja e Comunidade"
    },
    {
      title: "Dia das Crianças",
      date: "12 de Outubro, 2025",
      time: "19:15h",
      location: "Templo Principal",
      description: "Cada criança é um presente de Deus, uma semente de amor plantada no mundo para florescer em fé, esperança e luz",
      category: "Festa",
      attendees: "Toda a família"
    }
  ];

  const pastEvents = [
    {
      title: "Congresso de Mulheres",
      date: "Março 2025",
      description: "Ela ora, ela luta, ela vence, porque sabe quem a sustenta"
    },
    {
      title: "Vai haver uma festa no céu! Pena, se você não estiver lá",
      date: "Junho 2025", 
      description: "Em comemoração aos 36 anos da CCJV"
    },
    {
      title: "Batismo nas Águas",
      date: "Julho 2025",
      description: "Momento especial onde 15 pessoas declararam publicamente sua fé em Jesus Cristo"
    },
    {
      title: "Congresso de Homens",
      date: "Agosto 2025",
      description: "Homens que se ajoelham em oração são os que se levantam em autoridade"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Conferência":
        return "bg-primary/10 text-primary border-primary/20";
      case "Comemoração":
        return "bg-green-100 text-green-800 border-green-200";
      case "Social":
        return "bg-pink-100 text-pink-800 border-pink-200";
      case "Festa":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="animate-gentle-fade">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-serenity">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="mx-auto mb-6 p-4 bg-primary/20 rounded-full w-fit">
                <Calendar className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary mb-6">
              Eventos
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Momentos especiais de comunhão e celebração
            </p>
          </div>
        </div>
      </section>

      {/* Próximos Eventos */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
                Próximos Eventos
              </h2>
              <p className="text-lg text-muted-foreground">
                Participe dos nossos momentos especiais de celebração
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.map((event, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className={getCategoryColor(event.category)}>
                        {event.category}
                      </Badge>
                      <div className="text-right text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {event.attendees}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="font-heading text-xl leading-tight">
                      {event.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-foreground/80 leading-relaxed">
                      {event.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="font-medium">{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eventos Passados */}
      <section className="py-16 bg-serenity">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
                Eventos Recentes
              </h2>
              <p className="text-lg text-muted-foreground">
                Relembre os momentos especiais que vivemos juntos
              </p>
            </div>

            <div className="space-y-6">
              {pastEvents.map((event, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-primary/10 rounded-full flex-shrink-0">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-heading text-lg font-semibold text-primary">
                            {event.title}
                          </h3>
                          <span className="text-sm text-muted-foreground font-medium">
                            {event.date}
                          </span>
                        </div>
                        <p className="text-foreground/80">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Convite para Participar */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
              Participe Conosco
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-6">
              Nossos eventos são momentos especiais de comunhão, crescimento espiritual 
              e celebração. Todos são bem-vindos para participar e vivenciar a alegria 
              de estar em família.
            </p>
            <div className="bg-primary/5 rounded-lg p-6 border border-primary/20">
              <p className="font-semibold text-primary text-lg mb-2">
                Fique por dentro!
              </p>
              <p className="text-foreground/80">
                Acompanhe nossos cultos e redes sociais para saber sobre novos eventos 
                e como participar de cada celebração especial.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Eventos;