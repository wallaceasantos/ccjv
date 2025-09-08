import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Crown, Heart } from 'lucide-react';
import leaderFemale1 from '@/assets/leader-female-1.jpg';
import leaderMale1 from '@/assets/leader-male-1.jpg';
import leaderMale2 from '@/assets/leader-male-2.jpg';
import leaderMale3 from '@/assets/leader-male-3.jpg';
import leaderMale4 from '@/assets/leader-male-4.jpg';
import leaderFemale2 from '@/assets/leader-female-2.jpg';

const Lideranca = () => {
  const leadership = [
    {
      name: "Missionária Ruth Almeida de Oliveira",
      position: "Presidente",
      image: leaderFemale1,
      category: "Liderança Principal"
    },
    {
      name: "Pastor Francisco Alberto Coelho de Oliveira",
      position: "Vice-presidente",
      image: leaderMale1,
      category: "Liderança Principal"
    },
    {
      name: "Pastor Jorge Secaf Neto",
      position: "Pastor Auxiliar",
      image: leaderMale2,
      category: "Liderança Principal"
    },
    {
      name: "Ruberci Almeida de Oliveira",
      position: "Presbítero",
      image: leaderMale3,
      category: "Corpo Ministerial"
    },
    {
      name: "Nilson Vieira de Vasconcelos",
      position: "Diácono",
      image: leaderMale4,
      category: "Diáconos"
    },
    {
      name: "Magno Leão Lemos Morel",
      position: "Diácono",
      image: leaderMale1,
      category: "Diáconos"
    },
    {
      name: "Vera Lúcia Falcão de Almeida",
      position: "Diácona",
      image: leaderFemale2,
      category: "Diáconos"
    },
    {
      name: "José Antônio Pereira do Val",
      position: "Auxiliar da Palavra",
      image: leaderMale3,
      category: "Auxiliares"
    },
    {
      name: "Rubenilson Almeida de Oliveira",
      position: "Auxiliar da Palavra",
      image: leaderMale4,
      category: "Auxiliares"
    },
    {
      name: "Raimundo Caldas",
      position: "Porteiro",
      image: leaderMale2,
      category: "Porteiros"
    },
    {
      name: "Ubiratan Ubiratan",
      position: "Porteiro",
      image: leaderMale1,
      category: "Porteiros"
    },
    {
      name: "Alexandrina Anunciação",
      position: "Obreira",
      image: leaderFemale1,
      category: "Obreiros"
    },
    {
      name: "Rosimeire Firmino",
      position: "Obreira",
      image: leaderFemale2,
      category: "Obreiros"
    },
    {
      name: "Francisca Souza",
      position: "Obreira",
      image: leaderFemale1,
      category: "Obreiros"
    },
    {
      name: "Davi Alfredo",
      position: "Obreiro",
      image: leaderMale3,
      category: "Obreiros"
    },
    {
      name: "Lucia Maria do Nascimento",
      position: "Secretária",
      image: leaderFemale2,
      category: "Administração"
    },
    {
      name: "Marluce Oliveira Paiva",
      position: "Secretária",
      image: leaderFemale1,
      category: "Administração"
    },
    {
      name: "Sheila Cunha",
      position: "Tesoureira",
      image: leaderFemale2,
      category: "Administração"
    },
    {
      name: "Mirna Oliveira",
      position: "Tesoureira",
      image: leaderFemale1,
      category: "Administração"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Liderança Principal":
        return <Crown className="h-5 w-5" />;
      case "Corpo Ministerial":
        return <Heart className="h-5 w-5" />;
      default:
        return <Users className="h-5 w-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Liderança Principal":
        return "bg-primary/10 text-primary border-primary/20";
      case "Corpo Ministerial":
        return "bg-accent/20 text-accent-foreground border-accent/30";
      case "Diáconos":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Auxiliares":
        return "bg-green-100 text-green-800 border-green-200";
      case "Porteiros":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Obreiros":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Administração":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const groupedLeadership = leadership.reduce((acc, leader) => {
    if (!acc[leader.category]) {
      acc[leader.category] = [];
    }
    acc[leader.category].push(leader);
    return acc;
  }, {} as Record<string, typeof leadership>);
  
  const centeredCategories = [
    "Liderança Principal",
    "Corpo Ministerial",
    "Diáconos",
    "Auxiliares",
    "Porteiros"
  ];

  return (
    <div className="animate-gentle-fade">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-serenity">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="mx-auto mb-6 p-4 bg-primary/20 rounded-full w-fit">
                <Users className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary mb-6">
              Nossa Liderança
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Servos dedicados ao Reino de Deus
            </p>
          </div>
        </div>
      </section>

      {/* Grid de Liderança */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {Object.entries(groupedLeadership).map(([category, leaders]) => (
            <div key={category} className="mb-16">
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    {getCategoryIcon(category)}
                  </div>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary">
                    {category}
                  </h2>
                </div>
              </div>
              
              <div className={
                centeredCategories.includes(category)
                  ? "flex flex-wrap justify-center gap-6"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center"
              }>
                {leaders.map((leader, index) => (
                  <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 w-64 h-64 flex flex-col justify-between">
                    <CardHeader className="pb-4">
                      <div className="mx-auto mb-4">
                        <img 
                          src={leader.image} 
                          alt={`${leader.name} - ${leader.position}`}
                          className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-primary/20"
                        />
                      </div>
                      <CardTitle className="font-heading text-lg leading-tight line-clamp-2">
                        {leader.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Badge 
                        variant="secondary" 
                        className={`${getCategoryColor(category)} font-medium`}
                      >
                        {leader.position}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mensagem de Inspiração */}
      <section className="py-16 bg-serenity">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
              Unidos em Propósito
            </h2>
            <blockquote className="text-lg md:text-xl text-foreground/80 italic leading-relaxed">
              <p>"E ele mesmo deu uns para apóstolos, e outros para profetas, e outros para 
                 evangelistas, e outros para pastores e doutores, querendo o aperfeiçoamento 
                 dos santos, para a obra do ministério, para edificação do corpo de Cristo."
              </p>
              <footer className="mt-4 not-italic font-medium text-foreground/90">
                — Efésios 4:11-12
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Lideranca;