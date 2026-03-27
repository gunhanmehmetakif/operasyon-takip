# Operasyon Takip Sistemi

İş süreçlerini adım adım yönetmek için geliştirilmiş dashboard uygulaması.

## Teknoloji Yığını

- **Next.js 15** (App Router)
- **TypeScript** (Strict mode)
- **Tailwind CSS v4**
- **NextAuth.js v5** (JWT strategy)
- **Prisma** + SQLite
- **React Hook Form** + Zod
- **React Hot Toast**

## Başlangıç

```bash
# Bağımlılıkları yükle
npm install

# Ortam değişkenlerini ayarla
cp .env.example .env
# .env dosyasını düzenle

# Veritabanı migration
npm run db:migrate

# Örnek veri yükle
npm run db:seed

# Geliştirme sunucusunu başlat
npm run dev
```

## Varsayılan Kullanıcılar (Seed)

| E-posta | Şifre | Rol |
|---------|-------|-----|
| admin@example.com | admin123 | Yönetici |
| worker1@example.com | worker123 | İşçi |
| worker2@example.com | worker123 | İşçi |

## Komutlar

```bash
npm run dev          # Geliştirme sunucusu
npm run build        # Production build
npm run db:migrate   # Migration oluştur
npm run db:generate  # Prisma client üret
npm run db:seed      # Örnek veri yükle
npm run db:studio    # Prisma Studio aç
npm run db:reset     # Veritabanını sıfırla
```
