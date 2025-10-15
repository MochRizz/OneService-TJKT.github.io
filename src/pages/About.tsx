import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Target, 
  Eye, 
  Award, 
  Clock, 
  DollarSign, 
  Shield,
  Users,
  TrendingUp
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Award,
      title: "Profesional",
      description: "Teknisi bersertifikat dengan pengalaman bertahun-tahun di bidang service komputer dan laptop"
    },
    {
      icon: Clock,
      title: "Tepat Waktu",
      description: "Kami menghargai waktu Anda dan berkomitmen menyelesaikan pekerjaan sesuai estimasi"
    },
    {
      icon: DollarSign,
      title: "Harga Terjangkau",
      description: "Harga kompetitif tanpa mengorbankan kualitas layanan yang kami berikan"
    },
    {
      icon: Shield,
      title: "Garansi Service",
      description: "Setiap pekerjaan dilengkapi dengan garansi untuk memastikan kepuasan pelanggan"
    }
  ];

  const stats = [
    { number: "5+", label: "Tahun Pengalaman" },
    { number: "1000+", label: "Pelanggan Puas" },
    { number: "15+", label: "Teknisi Ahli" },
    { number: "98%", label: "Tingkat Kepuasan" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <section className="gradient-subtle py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Tentang Kami
              </h1>
              <p className="text-lg text-muted-foreground">
                Mitra terpercaya untuk solusi service komputer dan laptop Anda
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-border shadow-elegant">
                <CardContent className="p-8 md:p-12">
                  <h2 className="text-3xl font-bold mb-6 text-foreground">Cerita Kami</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      TechFix Pro didirikan pada tahun 2019 dengan visi untuk menyediakan layanan 
                      service komputer dan laptop yang profesional, terpercaya, dan terjangkau bagi 
                      masyarakat luas. Kami memahami betapa pentingnya perangkat komputer dan laptop 
                      dalam kehidupan sehari-hari, baik untuk pekerjaan, pendidikan, maupun hiburan.
                    </p>
                    <p>
                      Berawal dari sebuah toko kecil dengan 2 teknisi, kini kami telah berkembang 
                      menjadi pusat service terpercaya dengan lebih dari 15 teknisi berpengalaman. 
                      Kami telah melayani lebih dari 1000 pelanggan dengan tingkat kepuasan mencapai 98%.
                    </p>
                    <p>
                      Kepercayaan pelanggan adalah aset terbesar kami. Oleh karena itu, kami selalu 
                      berkomitmen untuk memberikan layanan terbaik dengan harga yang kompetitif, 
                      pengerjaan yang cepat, dan hasil yang memuaskan.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                <Card key={index} className="border-border text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-border hover:shadow-elegant transition-smooth">
                <CardContent className="p-8">
                  <div className="p-3 rounded-lg bg-secondary w-fit mb-4">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Misi Kami</h3>
                  <p className="text-muted-foreground">
                    Memberikan solusi service komputer dan laptop yang profesional, cepat, dan 
                    terpercaya dengan harga yang terjangkau. Kami berkomitmen untuk terus 
                    meningkatkan kualitas layanan dan kepuasan pelanggan melalui inovasi dan 
                    pengembangan kompetensi tim.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-elegant transition-smooth">
                <CardContent className="p-8">
                  <div className="p-3 rounded-lg bg-secondary w-fit mb-4">
                    <Eye className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Visi Kami</h3>
                  <p className="text-muted-foreground">
                    Menjadi pusat service komputer dan laptop terdepan di Indonesia yang dikenal 
                    karena kualitas layanan, integritas, dan kepercayaan pelanggan. Kami ingin 
                    menjadi pilihan pertama masyarakat ketika membutuhkan solusi untuk perangkat 
                    mereka.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  Keunggulan Kami
                </h2>
                <p className="text-muted-foreground">
                  Yang membuat kami berbeda dari yang lain
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <Card 
                    key={index} 
                    className="border-border hover:shadow-elegant transition-smooth"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-secondary flex-shrink-0">
                          <value.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-2 text-foreground">
                            {value.title}
                          </h3>
                          <p className="text-muted-foreground text-sm">
                            {value.description}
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

        {/* Why Choose Us */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="gradient-hero border-0 shadow-premium">
                <CardContent className="p-8 md:p-12">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-shrink-0">
                      <div className="p-4 rounded-full bg-primary-foreground/10">
                        <Users className="h-12 w-12 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="text-center md:text-left">
                      <h3 className="text-2xl font-bold mb-2 text-primary-foreground">
                        Bergabung dengan Ribuan Pelanggan Puas
                      </h3>
                      <p className="text-primary-foreground/90">
                        Kepercayaan pelanggan adalah bukti komitmen kami dalam memberikan 
                        layanan terbaik. Mari percayakan perangkat Anda kepada kami.
                      </p>
                    </div>
                  </div>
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

export default About;
