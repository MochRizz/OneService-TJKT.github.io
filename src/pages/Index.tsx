import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Laptop, 
  HardDrive, 
  Settings, 
  Shield, 
  Zap, 
  CheckCircle2,
  MessageCircle 
} from "lucide-react";

const Index = () => {
  const services = [
    {
      icon: Settings,
      title: "Install Ulang Windows/Linux",
      description: "Install ulang sistem operasi dengan cepat dan aman"
    },
    {
      icon: HardDrive,
      title: "Upgrade RAM & SSD",
      description: "Tingkatkan performa laptop/PC Anda"
    },
    {
      icon: Shield,
      title: "Pembersihan Laptop/PC",
      description: "Bersihkan debu dan kotoran untuk performa optimal"
    },
    {
      icon: Laptop,
      title: "Perbaikan Hardware",
      description: "Service komponen hardware yang rusak"
    }
  ];

  const features = [
    "Teknisi Berpengalaman",
    "Harga Terjangkau",
    "Layanan Cepat",
    "Garansi Service"
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/6281234567890?text=Halo, saya ingin bertanya tentang layanan service komputer", "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-subtle py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                Solusi Terpercaya untuk{" "}
                <span className="text-primary">
                  Service Komputer & Laptop
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Kami menyediakan layanan service profesional dengan teknisi berpengalaman, 
                harga terjangkau, dan hasil yang memuaskan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="shadow-elegant hover:shadow-premium transition-smooth"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Hubungi Kami
                </Button>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="transition-smooth w-full sm:w-auto">
                    Lihat Layanan
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Layanan Kami
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Berbagai layanan profesional untuk kebutuhan komputer dan laptop Anda
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-elegant transition-smooth border-border"
                >
                  <CardContent className="pt-6">
                    <div className="mb-4 p-3 rounded-lg bg-secondary w-fit">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link to="/services">
                <Button variant="outline" size="lg" className="transition-smooth">
                  Lihat Semua Layanan
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  Mengapa Pilih Kami?
                </h2>
                <p className="text-muted-foreground">
                  Kepercayaan dan kepuasan pelanggan adalah prioritas kami
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 p-6 rounded-lg bg-card border border-border hover:shadow-elegant transition-smooth"
                  >
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1 text-foreground">
                        {feature}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {index === 0 && "Tim teknisi profesional dengan pengalaman bertahun-tahun"}
                        {index === 1 && "Harga kompetitif tanpa mengurangi kualitas layanan"}
                        {index === 2 && "Pengerjaan cepat sesuai estimasi waktu yang dijanjikan"}
                        {index === 3 && "Garansi service untuk memastikan kepuasan Anda"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="gradient-hero shadow-premium border-0">
              <CardContent className="p-8 md:p-12 text-center">
                <Zap className="h-12 w-12 text-primary-foreground mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
                  Siap untuk Memperbaiki Perangkat Anda?
                </h2>
                <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
                  Hubungi kami sekarang untuk konsultasi gratis dan dapatkan solusi terbaik 
                  untuk masalah komputer atau laptop Anda.
                </p>
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="shadow-lg hover:shadow-xl transition-smooth"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Hubungi via WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
