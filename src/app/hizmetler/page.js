import ServicesDirectory from "@/components/sections/ServicesDirectory";

export const metadata = {
  title: "Hizmetlerimiz | Aras Temizlik Ankara",

  description:
    "Aras Temizlik Ankara koltuk yıkama, buharlı koltuk temizliği, halı yıkama, araç içi temizlik ve diğer profesyonel temizlik hizmetleri.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesDirectory />
    </main>
  );
}
