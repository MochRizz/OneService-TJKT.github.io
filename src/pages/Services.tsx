import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Settings, 
  HardDrive, 
  Shield, 
  Laptop, 
  Cpu,
  MessageCircle,
  Clock,
  Wallet
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Settings,
      title: "Install Ulang Windows/Linux",
      description: "Instalasi sistem operasi lengkap dengan driver dan software dasar. Proses instalasi clean install untuk performa optimal.",
      price: "Mulai dari Rp 100.000",
      duration: "2-3 jam",
      features: [
        "Instalasi Windows 10/11 atau Linux",
        "Install driver lengkap",
        "Software dasar (browser, office)",
        "Aktivasi Windows",
        "Update sistem terbaru"
      ]
    },
    {
      icon: HardDrive,
      title: "Upgrade RAM",
      description: "Tingkatkan performa laptop/PC dengan upgrade RAM. Konsultasi gratis untuk menentukan spesifikasi RAM yang tepat.",
      price: "Mulai dari Rp 50.000",
      duration: "30 menit - 1 jam",
      features: [
        "Konsultasi spesifikasi RAM",
        "Pemasangan RAM baru",
        "Testing stabilitas",
        "Garansi pemasangan",
        "Rekomendasi brand terpercaya"
      ]
    },
    {
      icon: Cpu,
      title: "Upgrade SSD",
      description: "Percepat booting dan loading dengan upgrade ke SSD. Termasuk cloning data dari HDD lama ke SSD baru.",
      price: "Mulai dari Rp 75.000",
      duration: "1-2 jam",
      features: [
        "Cloning data dari HDD",
        "Pemasangan SSD",
        "Optimasi sistem untuk SSD",
        "Testing performa",
        "Backup data sebelum upgrade"
      ]
    },
    {
      icon: Shield,
      title: "Pembersihan Laptop/PC",
      description: "Pembersihan menyeluruh untuk menjaga performa dan mencegah overheat. Termasuk penggantian thermal paste.",
      price: "Mulai dari Rp 75.000",
      duration: "1-2 jam",
      features: [
        "Pembersihan internal lengkap",
        "Penggantian thermal paste",
        "Pembersihan fan dan heatsink",
        "Pembersihan keyboard dan layar",
        "Testing suhu setelah pembersihan"
      ]
    },
    {
      icon: Laptop,
      title: "Perbaikan Hardware",
      description: "Service berbagai kerusakan hardware seperti keyboard, LCD, motherboard, dan komponen lainnya.",
      price: "Estimasi setelah diagnosa",
      duration: "Tergantung kerusakan",
      features: [
        "Diagnosa lengkap gratis",
        "Estimasi biaya transparan",
        "Spare part original/compatible",
        "Garansi perbaikan",
        "Update progress perbaikan"
      ]
    },
    {
      icon: Settings,
      title: "Perbaikan Software",
      description: "Atasi masalah software seperti virus, error sistem, program tidak berjalan, dan optimasi performa sistem.",
      price: "Mulai dari Rp 75.000",
      duration: "1-3 jam",
      features: [
        "Pembersihan virus dan malware",
        "Perbaikan error sistem",
        "Optimasi performa",
        "Install antivirus",
        "Backup data penting"
      ]
    }
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/6281234567890?text=Halo, saya ingin bertanya tentang layanan service", "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <section className="gradient-subtle py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Layanan Kami
              </h1>
              <p className="text-lg text-muted-foreground">
                Berbagai layanan profesional untuk menjaga dan meningkatkan performa perangkat Anda
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-elegant transition-smooth border-border"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="p-3 rounded-lg bg-secondary w-fit">
                        <service.icon className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="secondary" className="text-sm">
                        Populer
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Wallet className="h-4 w-4 text-primary" />
                          <span className="font-semibold text-foreground">{service.price}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{service.duration}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2 text-sm text-foreground">Yang Anda Dapatkan:</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <div className="h-5 w-5 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                              </div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button 
                        className="w-full transition-smooth"
                        onClick={handleWhatsAppClick}
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Tanya Layanan Ini
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-16 gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card className="border-border">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Informasi Penting</h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span>Harga dapat berubah tergantung tingkat kesulitan dan ketersediaan spare part</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span>Estimasi waktu pengerjaan adalah perkiraan, waktu sebenarnya dapat berbeda</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span>Garansi service berlaku untuk perbaikan yang kami lakukan</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span>Konsultasi dan diagnosa awal tidak dikenakan biaya</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
