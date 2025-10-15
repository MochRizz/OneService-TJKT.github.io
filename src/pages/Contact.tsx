import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageCircle,
  Send
} from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Mohon lengkapi semua field",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to your backend
    toast({
      title: "Pesan Terkirim!",
      description: "Terima kasih, kami akan segera menghubungi Anda.",
    });

    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/6281234567890?text=Halo, saya ingin bertanya tentang layanan service", "_blank");
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon",
      content: "+62 812-3456-7890",
      action: "tel:+6281234567890"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@techfixpro.com",
      action: "mailto:info@techfixpro.com"
    },
    {
      icon: MapPin,
      title: "Alamat",
      content: "Jl. Teknologi No. 123, Jakarta Selatan, DKI Jakarta 12345",
      action: null
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: "Senin - Sabtu: 09:00 - 18:00\nMinggu: Tutup",
      action: null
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
                Hubungi Kami
              </h1>
              <p className="text-lg text-muted-foreground">
                Kami siap membantu Anda. Jangan ragu untuk menghubungi kami!
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-foreground">
                    Informasi Kontak
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Hubungi kami melalui berbagai channel yang tersedia. Kami siap melayani Anda!
                  </p>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <Card 
                      key={index} 
                      className="border-border hover:shadow-elegant transition-smooth"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-lg bg-secondary flex-shrink-0">
                            <info.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1 text-foreground">
                              {info.title}
                            </h3>
                            {info.action ? (
                              <a 
                                href={info.action}
                                className="text-sm text-muted-foreground hover:text-primary transition-smooth whitespace-pre-line"
                              >
                                {info.content}
                              </a>
                            ) : (
                              <p className="text-sm text-muted-foreground whitespace-pre-line">
                                {info.content}
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <Card className="gradient-hero border-0 shadow-elegant">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-primary-foreground/10 flex-shrink-0">
                        <MessageCircle className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1 text-primary-foreground">
                          Respon Cepat via WhatsApp
                        </h3>
                        <p className="text-sm text-primary-foreground/90 mb-3">
                          Dapatkan respon lebih cepat melalui WhatsApp
                        </p>
                        <Button 
                          variant="secondary"
                          size="sm"
                          onClick={handleWhatsAppClick}
                        >
                          Chat via WhatsApp
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card className="border-border shadow-elegant">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6 text-foreground">
                    Kirim Pesan
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">
                        Nama Lengkap
                      </label>
                      <Input
                        type="text"
                        placeholder="Masukkan nama Anda"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="transition-smooth"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">
                        Email
                      </label>
                      <Input
                        type="email"
                        placeholder="nama@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="transition-smooth"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">
                        Pesan
                      </label>
                      <Textarea
                        placeholder="Tuliskan pesan Anda di sini..."
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="resize-none transition-smooth"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full shadow-elegant hover:shadow-premium transition-smooth"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Card className="border-border shadow-elegant overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video w-full">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2649959958067!2d106.82274731476896!3d-6.229728295501038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf2aeb5bced4!2sJakarta!5e0!3m2!1sen!2sid!4v1635000000000!5m2!1sen!2sid"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="TechFix Pro Location"
                    />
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

export default Contact;
