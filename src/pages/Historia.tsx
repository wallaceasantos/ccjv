import { Card, CardContent } from '@/components/ui/card';
import { Book, Heart, Church } from 'lucide-react';

const Historia = () => {
  return (
    <div className="animate-gentle-fade">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-serenity">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="mx-auto mb-6 p-4 bg-primary/20 rounded-full w-fit">
                <Book className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary mb-6">
              Nossa História
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Uma Jornada de Fé
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo da História */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Primeiro Card - Fundação */}
            <Card className="overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Church className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-primary">
                    O Início da Nossa Jornada
                  </h2>
                </div>
                <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed space-y-4">
                  <p>
                    Deus por sua infinita bondade, em uma reunião de oração, usou profeticamente os lábios do saudoso Dr. Nelson Secaf para que a missionária Ruth Almeida de Oliveira desse legalidade e oficializasse a homologação jurídica de criação da <strong>COMUNIDADE CRISTÃ JESUS É A VITÓRIA</strong>.
                  </p>
                  <p>
                    O mesmo direcionado pelo Espírito Santo, determinou ao seu filho que hoje faz parte dessa Igreja, o nosso querido pastor Jorge Secaf Neto para cuidar de toda a parte jurídica para a oficialização legal de criação desta Igreja. O mesmo prontamente de bom grado, obedeceu de imediato a ordem de seu pai que, sem nenhum custo, tornou oficialmente a criação desta Igreja.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Segundo Card - Crescimento */}
            <Card className="overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-3 bg-accent/20 rounded-full">
                    <Heart className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-primary">
                    O Crescimento da Obra
                  </h2>
                </div>
                <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed space-y-4">
                  <p>
                    Hoje este local tornou-se pequeno para comportar os irmãos. Oramos e esperamos no Senhor, pois até aqui Ele nos tem ajudado. E pela graça infinita do Senhor a situação foi solucionada.
                  </p>
                  <p>
                    Um grande Templo foi construído, todo projetado, agradável, climatizado, com grande conforto para todos os membros, congregados e visitantes. Mas, enquanto este templo era construído, ainda ficamos temporariamente nos reunindo em um salão situado: Av. Duque de Caxias em frente ao Sindicado dos Trabalhadores do Amazonas.
                  </p>
                  <p>
                    Hoje, graças ao bondoso Deus, podemos contar com um suntuoso Templo de adoração ao Senhor com: Salão para cultos, lanchonete, gabinete pastoral, secretaria, departamentos, e um salão de festa na parte superior do templo para eventos.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Terceiro Card - Fundamentos */}
            <Card className="bg-serenity border-primary/20">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                    Nossos Fundamentos
                  </h2>
                </div>
                <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed space-y-4">
                  <p className="text-center">
                    A Comunidade Cristã Jesus é a Vitória, tem os fundamentos na palavra de Deus, pois:
                  </p>
                  <blockquote className="text-center italic text-xl text-primary font-semibold border-l-4 border-primary pl-6 my-6">
                    "Bem sei que tudo podes, e nenhum dos teus planos pode ser frustrado."
                    <cite className="block text-base text-muted-foreground mt-2">— Jó 42:2</cite>
                  </blockquote>
                  <p>
                    Assim como as promessas feitas a Abraão, que deveras te abençoarei e certamente multiplicarei a tua descendência como as estrelas dos céus e como a areia na praia do mar; (Genesis 22:17). Assim o nosso Deus tem multiplicado a sua obra.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quarto Card - Liderança Histórica */}
            <Card className="overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Church className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-primary">
                    Nossa Liderança Histórica
                  </h2>
                </div>
                <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed space-y-4">
                  <p>
                    Esta Igreja teve como o primeiro Pastor: <strong>Clovis Oliveira da Cunha</strong>, e o primeiro Dirigente o saudoso irmão: <strong>Sérgio Melo de Oliveira</strong>.
                  </p>
                  <p>
                    Citamos também o Templo da Cidade Nova, situado a Av: TIMBIRAS Nº 20A (CIDADE NOVA). Mais uma obra que nasceu no coração de Deus, e foi concretizada através de um sonho profético e revelador, estando na liderança o Diácono Nilson Vieira de Vasconcelos e Esposa. E como auxiliar Rubenilson Almeida de Oliveira e esposa, que Deus escolheu e capacitou para esta obra.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Historia;