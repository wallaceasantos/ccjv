import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Facebook, Instagram, Play, Calendar } from 'lucide-react';

const AoVivo = () => {
  // Altere o valor para 'true' quando a live estiver ativa.
  const [isLive, setIsLive] = useState(true);

  // URL da transmissão ao vivo no Instagram
  const liveUrl = 'https://www.instagram.com/ccjv.oficial/live/17976774209755855?igsh=OXZ6YzZvYmlxMjUz';

  return (
    <div className="animate-gentle-fade">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-serenity">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="mx-auto mb-6 p-4 bg-primary/20 rounded-full w-fit">
                <Video className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary mb-6">
              Acompanhe Nossas Transmissões Ao Vivo
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Participe dos nossos cultos onde quer que você esteja
            </p>
          </div>
        </div>
      </section>

      {/* Player de Vídeo */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden">
              <CardHeader className="text-center pb-6">
                <CardTitle className="font-heading text-2xl md:text-3xl text-primary">
                  Transmissão Ao Vivo
                </CardTitle>
                <p className="text-muted-foreground">
                  {isLive ? "Participe da nossa transmissão em andamento!" : "Quando não há transmissão ativa, você pode assistir às gravações dos nossos cultos."}
                </p>
              </CardHeader>
              <CardContent>
                {/* Lógica de renderização condicional */}
                {isLive ? (
                  // Conteúdo exibido QUANDO a live está ativa
                  <div className="aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center p-8">
                    {/* Mensagem de "Estamos ao Vivo" */}
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="relative flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-red-500">Estamos ao Vivo!</h3>
                    </div>

                    {/* Botão de redirecionamento */}
                    <Button 
                      className="w-full h-full bg-primary hover:bg-primary/90 text-white flex flex-col items-center justify-center text-center p-8"
                      onClick={() => window.open(liveUrl, '_blank')}
                    >
                      <Play className="h-12 w-12" />
                      <span className="font-heading text-2xl font-semibold mt-4">
                        Assistir Agora
                      </span>
                      <span className="text-sm mt-2">Clique para ser direcionado ao Instagram</span>
                    </Button>
                  </div>
                ) : (
                  // Conteúdo do placeholder original (QUANDO não há live)
                  <div className="aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center p-8">
                    <div className="mb-4">
                      <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto">
                        <Play className="h-12 w-12 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                      Player de Transmissão
                    </h3>
                    <p className="text-muted-foreground mb-4 max-w-md">
                      Esta área será preenchida automaticamente com a transmissão ao vivo quando um culto estiver acontecendo.
                    </p>
                    <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                      <p className="font-medium mb-1">Como funciona:</p>
                      <p>Quando iniciarmos uma transmissão ao vivo no Facebook ou Instagram, ela aparecerá automaticamente aqui.</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Links das Redes Sociais */}
      <section className="py-16 bg-serenity">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
                Acompanhe Nossas Redes Sociais
              </h2>
              <p className="text-lg text-muted-foreground">
                Fique por dentro de todas as novidades e transmissões da nossa igreja
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Facebook */}
              <Card className="text-center hover:shadow-lg transition-shadow group">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-4 bg-blue-100 rounded-full w-fit group-hover:bg-blue-200 transition-colors">
                    <Facebook className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="font-heading text-xl">
                    Facebook
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Acompanhe nossas transmissões ao vivo, fotos dos eventos e mensagens inspiradoras
                  </p>
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => window.open('https://www.facebook.com/ccjv.oficial/', '_blank')}
                  >
                    <Facebook className="h-4 w-4 mr-2" />
                    Acessar nosso Facebook
                  </Button>
                </CardContent>
              </Card>

              {/* Instagram */}
              <Card className="text-center hover:shadow-lg transition-shadow group">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full w-fit group-hover:from-purple-600 group-hover:to-pink-600 transition-all">
                    <Instagram className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="font-heading text-xl">
                    Instagram
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Stories, reels e momentos especiais da nossa comunidade cristã
                  </p>
                  <Button 
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    onClick={() => window.open('https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fccjv.oficial%2Flive%2F18075227243297692%2F%3Figsh%3DZWF3N21rc2FqNHJy%26__coig_login%3D1#', '_blank')}
                  >
                    <Instagram className="h-4 w-4 mr-2" />
                    Acessar nosso Instagram
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Horários de Transmissão */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/20 rounded-full w-fit">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl text-primary">
                  Horários das Transmissões
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <span className="font-medium">Domingo (Noite)</span>
                    <span className="text-primary font-semibold">18:30h</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <span className="font-medium">Quinta-feira</span>
                    <span className="text-primary font-semibold">19:00h</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <span className="font-medium">Sábado</span>
                    <span className="text-primary font-semibold">19:00h</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-golden-light/20 rounded-lg border border-golden-light/30">
                  <p className="text-center text-sm text-foreground/80">
                    <strong>Importante:</strong> Nem todos os cultos são transmitidos ao vivo. 
                    Acompanhe nossas redes sociais para saber quando haverá transmissão.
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

export default AoVivo;