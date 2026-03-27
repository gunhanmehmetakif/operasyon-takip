# Operasyon Takip - Geliştirici Notları

## Proje Yapısı

- `src/app/` - Next.js App Router sayfaları
- `src/actions/` - Server Actions (CRUD işlemleri)
- `src/components/` - React bileşenleri
- `src/lib/` - Yardımcı kütüphaneler (db, auth, utils)
- `src/types/` - TypeScript tip tanımları
- `src/constants/` - Sabit değerler
- `prisma/` - Veritabanı şeması ve migration

## Geliştirme Notları

- Server Actions kullan, API Route oluşturma
- Veri çekme işlemleri `src/lib/queries/` altında
- Validasyon için Zod şemaları `src/lib/validations/` altında
