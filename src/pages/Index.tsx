import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-game.jpg";
import cityIcons from "@/assets/city-icons.png";
import { Download, Droplet, Zap, Building, Users, Sparkles, Target } from "lucide-react";
import { useEffect, useState } from "react";

const Index = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div 
          className="absolute inset-0 z-0"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-game-secondary/80 to-background" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <div className="inline-block mb-6 px-6 py-2 bg-game-accent/20 backdrop-blur-sm rounded-full border border-game-accent/30">
            <span className="text-game-light text-sm font-medium">🌟 Ciudad del Sol</span>
          </div>
          
          <h1 className="font-orbitron text-6xl md:text-8xl font-black mb-6 text-game-light drop-shadow-2xl animate-scale-in">
            MUNICIPLEX
          </h1>
          
          <p className="text-xl md:text-3xl mb-4 text-game-light/90 font-light max-w-3xl mx-auto">
            Construye la Ciudad del Futuro
          </p>
          
          <p className="text-lg md:text-xl mb-12 text-game-light/80 max-w-2xl mx-auto">
            Una simulación donde tú eres el arquitecto del cambio. Cada decisión transforma Hermosillo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-game-accent hover:bg-game-accent/90 text-game-primary font-orbitron font-bold text-lg px-8 py-6 rounded-xl shadow-2xl animate-glow"
            >
              <Download className="mr-2 h-5 w-5" />
              Descargar para Windows
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-game-light/30 text-game-light hover:bg-game-light/10 font-orbitron font-semibold text-lg px-8 py-6 rounded-xl backdrop-blur-sm"
            >
              Ver Más
            </Button>
          </div>

          {/* Floating Icons */}
          <div className="mt-16 animate-float">
            <img src={cityIcons} alt="City Elements" className="w-48 h-48 mx-auto opacity-80" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-game-light/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-game-light/70 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section className="py-24 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-orbitron text-4xl md:text-6xl font-bold mb-6 text-gradient">
              El Concepto
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-game-primary to-game-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Card className="p-8 bg-card/80 backdrop-blur-lg border-2 border-game-accent/30 card-hover animate-slide-in-left">
              <Sparkles className="h-12 w-12 text-game-secondary mb-4" />
              <h3 className="font-orbitron text-2xl font-bold mb-4 text-foreground">
                Más que un videojuego
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Municiplex es una simulación donde el jugador se convierte en el arquitecto del futuro de su ciudad.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Descubre que <span className="text-game-secondary font-semibold">todo está conectado</span>: 
                el agua, la energía, la salud, la seguridad, la movilidad, el bienestar.
              </p>
            </Card>

            <Card className="p-8 bg-card/80 backdrop-blur-lg border-2 border-game-accent/30 card-hover animate-slide-in-right">
              <Target className="h-12 w-12 text-game-secondary mb-4" />
              <h3 className="font-orbitron text-2xl font-bold mb-4 text-foreground">
                Cada Elección Importa
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cada decisión tiene consecuencias. Cada acción deja huella en el futuro de tu ciudad.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Comprende cómo funciona una ciudad desde adentro, de forma 
                <span className="text-game-secondary font-semibold"> divertida, educativa y visualmente inspiradora</span>.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 bg-gradient-to-b from-background to-game-primary/5">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-4xl md:text-6xl font-bold mb-6 text-gradient">
              Todo está Conectado
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Gestiona cada aspecto de tu ciudad y observa cómo se relacionan entre sí
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Droplet, title: "Agua", desc: "Gestión hídrica sostenible para tu ciudad" },
              { icon: Zap, title: "Energía", desc: "Infraestructura eléctrica eficiente y renovable" },
              { icon: Building, title: "Urbanismo", desc: "Planeación urbana inteligente y ecológica" },
              { icon: Users, title: "Comunidad", desc: "Bienestar social y espacios públicos" },
              { icon: Sparkles, title: "Sostenibilidad", desc: "Recursos naturales y medio ambiente" },
              { icon: Target, title: "Desarrollo", desc: "Crecimiento planificado y equitativo" },
            ].map((feature, index) => (
              <Card 
                key={index}
                className="p-6 bg-card/60 backdrop-blur-lg border-2 border-game-accent/20 card-hover text-center group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 inline-flex p-4 rounded-2xl bg-gradient-to-br from-game-secondary/20 to-game-accent/20 group-hover:from-game-secondary/30 group-hover:to-game-accent/30 transition-all">
                  <feature.icon className="h-8 w-8 text-game-primary" />
                </div>
                <h3 className="font-orbitron text-xl font-bold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <Card className="p-12 bg-gradient-to-br from-game-primary/5 to-game-accent/10 border-2 border-game-accent/30 backdrop-blur-lg">
            <div className="text-center mb-8">
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-gradient">
                Nuestro Propósito
              </h2>
            </div>
            
            <div className="space-y-6 max-w-4xl mx-auto">
              <p className="text-lg text-muted-foreground leading-relaxed text-center">
                Queremos que, al jugar, las personas—especialmente las y los jóvenes—descubran 
                el valor de los <span className="text-game-secondary font-semibold">recursos naturales, 
                la planeación urbana y las decisiones colectivas</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed text-center">
                Que experimenten lo que significa construir un entorno más habitable, 
                y que al hacerlo, <span className="text-game-secondary font-semibold">nazca en ellas 
                el deseo de mejorar su ciudad real</span>.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-background to-game-primary/10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-gradient">
                Nuestra Visión
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p className="leading-relaxed">
                  Hoy, Municiplex es un juego.
                </p>
                <p className="leading-relaxed">
                  Mañana, puede convertirse en una <span className="text-game-secondary font-semibold">
                  plataforma de aprendizaje y participación ciudadana</span>.
                </p>
                <p className="leading-relaxed">
                  Imagina un juego conectado con datos reales, colaborando con escuelas, 
                  universidades o dependencias públicas, y mostrando en tiempo real cómo 
                  las decisiones individuales impactan el bienestar colectivo.
                </p>
              </div>
            </div>

            <Card className="p-8 bg-gradient-to-br from-game-secondary/20 to-game-accent/30 border-2 border-game-accent/40 animate-slide-in-right">
              <blockquote className="text-center">
                <p className="font-orbitron text-2xl font-bold mb-4 text-foreground">
                  "Queremos que Municiplex sea una herramienta para imaginar, 
                  planear y transformar ciudades más verdes, frescas y equitativas"
                </p>
                <footer className="text-muted-foreground">
                  — Empezando por Hermosillo
                </footer>
              </blockquote>
            </Card>
          </div>
        </div>
      </section>

      {/* Download CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-game-primary via-game-secondary to-game-accent opacity-10" />
        
        <div className="container mx-auto max-w-4xl relative z-10">
          <Card className="p-12 bg-card/90 backdrop-blur-xl border-2 border-game-accent/40 text-center animate-scale-in">
            <div className="mb-8">
              <div className="inline-flex p-4 rounded-full bg-game-accent/20 mb-6">
                <Download className="h-12 w-12 text-game-secondary" />
              </div>
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4 text-gradient">
                Descarga Municiplex
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Disponible ahora para Windows. Comienza a construir tu ciudad ideal.
              </p>
            </div>

            <Button 
              size="lg" 
              className="bg-game-primary hover:bg-game-primary/90 text-game-light font-orbitron font-bold text-xl px-12 py-7 rounded-xl shadow-2xl animate-glow"
            >
              <Download className="mr-3 h-6 w-6" />
              Descargar Municiplex.exe
            </Button>

            <p className="text-sm text-muted-foreground mt-6">
              Compatible con Windows 10 y superior • Versión 1.0 • 250 MB
            </p>
          </Card>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-background to-game-primary/5">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <span className="text-6xl mb-4 block">🌞</span>
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-6 text-foreground">
              En Hermosillo, cada rayo de sol es una invitación a crear
            </h2>
          </div>
          
          <div className="space-y-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            <p className="leading-relaxed">
              Con Municiplex, queremos encender esa chispa: la de 
              <span className="text-game-secondary font-semibold"> jugar con propósito</span>, 
              aprender haciendo y construir, juntos, una ciudad más viva, más consciente y más nuestra.
            </p>
            <p className="leading-relaxed font-semibold text-xl text-foreground mt-8">
              Porque la Ciudad del Sol puede brillar aún más—
            </p>
            <p className="leading-relaxed text-muted-foreground">
              no solo por su luz,
            </p>
            <p className="leading-relaxed text-game-secondary font-bold text-2xl">
              sino por la visión y la energía de quienes la habitan.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-game-primary/5 border-t border-game-accent/20">
        <div className="container mx-auto text-center">
          <h3 className="font-orbitron text-2xl font-bold mb-4 text-gradient">
            MUNICIPLEX
          </h3>
          <p className="text-muted-foreground mb-6">
            Construyendo el futuro de Hermosillo, una decisión a la vez
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-game-secondary transition-colors">Nosotros</a>
            <span>•</span>
            <a href="#" className="hover:text-game-secondary transition-colors">Contacto</a>
            <span>•</span>
            <a href="#" className="hover:text-game-secondary transition-colors">Privacidad</a>
          </div>
          <p className="text-xs text-muted-foreground mt-8">
            © 2024 Municiplex. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
