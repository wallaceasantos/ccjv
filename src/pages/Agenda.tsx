import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Calendar as CalendarIcon } from 'lucide-react';
import prayerImage from '@/assets/prayer-group.jpg';
import afternoonVictory from '@/assets/afternoon-victory.jpg';
import healingService from '@/assets/healing-service.jpg';
import vigil from '@/assets/vigil.jpg';
import missions from '@/assets/missions.jpg';
import communion from '@/assets/communion.jpg';
import campaign from '@/assets/campaign.jpg';
import bibleSchool from '@/assets/bible-school.jpg';
import heroImage from '@/assets/hero-worship.jpg';
import evangelismo from '@/assets/evangelismo.jpg';
import culto_campanha from '@/assets/culto_campanha.jpg';

const Agenda = () => {
  const activities = [
    {
      day: "Segunda-feira",
      activity: "Oração",
      time: "19:00h",
      image: prayerImage,
      description: "Quem ora não está sozinho, está em audiência com o Rei dos reis"
    },
    {
      day: "Terça-feira", 
      activity: "Tarde da Vitória",
      time: "15:00h",
      image: afternoonVictory,
      description: "Cada testemunho nesta tarde é a prova de que Deus ainda faz milagres"
    },
    {
      day: "Quinta-feira",
      activity: "Culto de Cura e Libertação", 
      time: "19:00h",
      image: healingService,
      description: "Não é só um culto, é um encontro com o Deus que cura, liberta e transforma"
    },
    {
      day: "Sexta-feira",
      activity: "Evangelismo", 
      time: "18:30h",
      image: evangelismo,
      description: "Evangelizar não é uma opção, é a resposta de quem foi salvo"
    },
    {
      day: "Última Sexta-feira do Mês",
      activity: "Vigília",
      time: "21:00h", 
      image: vigil,
      description: "Como os atalaias, estaremos de pé até que a luz da Tua glória nos alcance"
    },
    {
      day: "Sábado",
      activity: "Consagração",
      time: "08:00h",
      image: campaign, 
      description: "Quando você se consagra, o céu se move e a terra reconhece quem você pertence"
    },
    {
      day: "Sábado",
      activity: "Culto de Campanha",
      time: "19:00h",
      image: culto_campanha, 
      description: "Desatando as bençãos retidas no mundo espiritual"
    },
    {
      day: "Último Domingo do Mês",
      activity: "Culto de Missões",
      time: "18:30h",
      image: missions,
      description: "Não é sobre ir longe, é sobre ir onde Deus mandar"
    },
    {
      day: "Primeiro Domingo do Mês", 
      activity: "Culto de Santa Ceia",
      time: "18:30h",
      image: communion,
      description: "A cruz nos une, o sangue nos purifica, e a ceia nos alinha com o céu"
    },
    
    {
      day: "Domingo (Manhã)",
      activity: "Escola Bíblica Dominical",
      time: "08:20h",
      image: bibleSchool,
      description: "A Bíblia é o mapa, e a EBD é o lugar onde aprendemos a ler cada rota"
    },
    {
      day: "Domingo (Noite)",
      activity: "Culto de Celebração ao Senhor Deus", 
      time: "18:30h",
      image: heroImage,
      description: "Não é sobre o que temos, é sobre quem temos: um Deus digno de toda celebração"
    }
  ];

  return (
    <div className="animate-gentle-fade">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-serenity">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="mx-auto mb-6 p-4 bg-primary/20 rounded-full w-fit">
                <CalendarIcon className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary mb-6">
              Nossas Atividades Fixas
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Momentos semanais de adoração e comunhão
            </p>
          </div>
        </div>
      </section>

      {/* Lista de Atividades */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {activities.map((activity, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={activity.image} 
                    alt={activity.activity}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="h-4 w-4" />
                      <span className="font-semibold">{activity.time}</span>
                    </div>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {activity.day}
                    </span>
                  </div>
                  <CardTitle className="font-heading text-lg leading-tight mt-2">
                    {activity.activity}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {activity.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Convite */}
      <section className="py-16 bg-serenity">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
              Venha Adorar Conosco
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-6">
              Todos são bem-vindos em nossa casa de oração. Cada momento de adoração é uma 
              oportunidade de crescer na fé e experimentar o amor de Deus em comunidade.
            </p>
            <div className="bg-white/50 rounded-lg p-6 border border-primary/20">
              <div className="flex items-center justify-center space-x-3 text-primary">
                <CalendarIcon className="h-6 w-6" />
                <p className="font-semibold text-lg">
                  Programe-se e participe dos nossos encontros!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Agenda;