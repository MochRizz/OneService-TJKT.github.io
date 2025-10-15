import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import teamMember1 from "@/assets/team-member-1.jpg";
import teamMember2 from "@/assets/team-member-2.jpg";
import teamMember3 from "@/assets/team-member-3.jpg";
import teamMember4 from "@/assets/team-member-4.jpg";
import teamMember5 from "@/assets/team-member-5.jpg";
import teamMember6 from "@/assets/team-member-6.jpg";

const Team = () => {
  const teamMembers = [
    {
      name: "Budi Santoso",
      image: teamMember1,
      specialization: "Spesialis Hardware",
      description: "Expert dalam perbaikan dan upgrade hardware dengan pengalaman 8 tahun. Menangani berbagai kasus kerusakan motherboard, LCD, dan komponen lainnya.",
      expertise: ["Motherboard Repair", "LCD Replacement", "Hardware Diagnostics"]
    },
    {
      name: "Siti Nurhaliza",
      image: teamMember2,
      specialization: "Spesialis Software",
      description: "Ahli dalam instalasi sistem operasi, troubleshooting software, dan optimasi performa. Berpengalaman 6 tahun menangani berbagai masalah software.",
      expertise: ["OS Installation", "Software Troubleshooting", "System Optimization"]
    },
    {
      name: "Andi Wijaya",
      image: teamMember3,
      specialization: "Spesialis Upgrade",
      description: "Fokus pada upgrade RAM, SSD, dan peningkatan performa perangkat. Memberikan konsultasi terbaik untuk kebutuhan upgrade Anda.",
      expertise: ["RAM Upgrade", "SSD Migration", "Performance Tuning"]
    },
    {
      name: "Hendra Kusuma",
      image: teamMember4,
      specialization: "Senior Technician",
      description: "Senior teknisi dengan 10 tahun pengalaman. Menangani kasus-kasus kompleks dan memberikan training kepada teknisi junior.",
      expertise: ["Complex Repairs", "Team Leadership", "Quality Control"]
    },
    {
      name: "Dewi Lestari",
      image: teamMember5,
      specialization: "Spesialis Data Recovery",
      description: "Expert dalam recovery data dari berbagai media penyimpanan. Menangani kasus data loss dengan tingkat kesuksesan tinggi.",
      expertise: ["Data Recovery", "Backup Solutions", "Storage Management"]
    },
    {
      name: "Rudi Hartono",
      image: teamMember6,
      specialization: "Spesialis Laptop",
      description: "Fokus pada perbaikan laptop dari berbagai brand. Menangani pembersihan, penggantian komponen, dan optimasi cooling system.",
      expertise: ["Laptop Repair", "Cooling System", "Component Replacement"]
    }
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
                Tim Kami
              </h1>
              <p className="text-lg text-muted-foreground">
                Teknisi profesional dan berpengalaman siap melayani kebutuhan service Anda
              </p>
            </div>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card 
                  key={index} 
                  className="overflow-hidden hover:shadow-elegant transition-smooth border-border"
                >
                  <div className="aspect-square overflow-hidden bg-secondary">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover hover:scale-105 transition-smooth"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-3">
                      <h3 className="text-xl font-bold mb-1 text-foreground">
                        {member.name}
                      </h3>
                      <Badge variant="secondary" className="text-sm">
                        {member.specialization}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {member.description}
                    </p>
                    <div>
                      <h4 className="text-xs font-semibold mb-2 text-foreground">Keahlian:</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((skill, idx) => (
                          <span 
                            key={idx}
                            className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card className="border-border shadow-elegant text-center">
                <CardContent className="p-8 md:p-12">
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                    Ingin Bergabung dengan Tim Kami?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Kami selalu mencari teknisi berbakat yang passionate di bidang IT. 
                    Jika Anda memiliki pengalaman dan dedikasi tinggi, kami ingin mendengar dari Anda.
                  </p>
                  <a 
                    href="mailto:career@techfixpro.com"
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 shadow-elegant"
                  >
                    Kirim Lamaran
                  </a>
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

export default Team;
