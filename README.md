# Operasyon Takip

Operasyonları sıralı görevlerle planlamak ve çalışanların ilerlemesini izlemek için bir uygulama.

![Next.js 15](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-blue) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1) ![Lisans MIT](https://img.shields.io/badge/Lisans-MIT-green)

![Operasyon Takip](docs/vitrin/kapak.png)

## Ne işe yarar

Yönetici operasyonları ve bunların sıralı adımlarını tanımlar. Her adımı bir çalışana atar; çalışan kendi aktif görevlerini görür ve tamamlar. Operasyonlar düşük, orta, yüksek veya kritik öncelikle takip edilir. Durum ve ilerleme yüzdesi, işin hangi aşamada olduğunu gösterir.

## Özellikler

- Yönetici panelinde operasyon istatistikleri
- Operasyon oluşturma, düzenleme, başlatma, iptal etme ve silme
- Operasyonları durum ve önceliğe göre filtreleme
- Sıralı adımlar oluşturma, düzenleme ve çalışanlara atama
- Tamamlanan adımın ardından sıradaki adımı etkinleştirme
- Çalışan oluşturma, düzenleme ve silme
- Çalışanın aktif görevlerini ve tamamlanan görev geçmişini görüntüleme
- Operasyon ayrıntısında zaman çizelgesi ve ilerleme yüzdesi
- Telefona uyumlu arayüz: açılır menü, tek sütun düzen, büyük dokunma alanları

## Ekran görüntüleri

### Yönetici paneli
![Yönetici paneli](docs/vitrin/yonetici-paneli.png)

### Operasyonlar
![Operasyonlar](docs/vitrin/operasyonlar.png)

### Operasyon detayı ve adımlar
![Operasyon detayı](docs/vitrin/operasyon-detay.png)

### Çalışanlar
![Çalışanlar](docs/vitrin/calisanlar.png)

### Çalışan paneli
![Çalışan paneli](docs/vitrin/calisan-paneli.png)

### Telefonda
Çalışan görevleri, operasyon detayı ve açılır menü:

![Mobil görünüm](docs/vitrin/mobil.png)

<details>
<summary>Ham ekran görüntüleri</summary>

Tüm ham görüntüler [docs/screenshots](docs/screenshots) klasöründe (giriş ekranı dahil).
</details>

## Teknolojiler

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- NextAuth v5 (JWT)
- Prisma 6 ve PostgreSQL
- React Hook Form ve Zod

## Kurulum

Node.js 20+ ve PostgreSQL 14+ gerekir. PostgreSQL'i Docker ile de başlatabilirsiniz:

```bash
docker run -d --name optakip-pg -e POSTGRES_USER=demo -e POSTGRES_PASSWORD=demo -e POSTGRES_DB=optakip -p 5432:5432 postgres:16-alpine
```

Bağımlılıkları kurun ve ortam değişkenlerini ayarlayın:

```bash
npm install
cp .env.example .env
```

`.env` içindeki `DATABASE_URL` değerini veritabanınıza göre düzenleyin ve `NEXTAUTH_SECRET` için `openssl rand -base64 32` komutuyla bir anahtar üretin. Ardından:

```bash
npx prisma migrate deploy
npx tsx --env-file=.env prisma/seed.ts
npm run dev
```

`npm run db:seed` `.env` dosyasını okumaz; örnek veri için yukarıdaki `tsx` komutunu kullanın.

## Demo hesaplar

| E-posta | Şifre | Rol |
| --- | --- | --- |
| admin@example.com | admin123 | Yönetici |
| worker1@example.com | worker123 | İşçi |
| worker2@example.com | worker123 | İşçi |
| worker3@example.com | worker123 | İşçi |

Demo hesapları giriş ekranında göstermek için `NEXT_PUBLIC_DEMO_MODE=true` ayarlayın.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Üretim derlemesi |
| `npm run start` | Üretim sunucusu |
| `npm run lint` | Lint denetimi |
| `npm run postinstall` | Prisma istemcisini üretme |
| `npm run db:migrate` | Geliştirme migration'ı |
| `npm run db:generate` | Prisma istemcisini üretme |
| `npm run db:seed` | Seed betiği (`.env` otomatik okunmaz) |
| `npm run db:studio` | Prisma Studio |
| `npm run db:reset` | Veritabanını sıfırlama |

## Proje yapısı

```text
src/
├── app/          Sayfalar ve yerleşimler
├── actions/      Sunucu işlemleri
├── components/   Arayüz bileşenleri
└── lib/          Sorgular ve yardımcı kod
prisma/           Şema, migration ve seed
```

## Yayına alma

`nixpacks.toml`, Coolify/Nixpacks kurulumu için yapılandırılmıştır. Build sırasında `prisma migrate deploy` çalışır. Ortamda `DATABASE_URL`, `NEXTAUTH_SECRET` ve yayındaki adresi gösteren `NEXTAUTH_URL` tanımlayın. Demo hesaplarını giriş ekranında göstermek isterseniz `NEXT_PUBLIC_DEMO_MODE=true` değerini build öncesinde ayarlayın.

## Lisans

MIT lisansı. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.
