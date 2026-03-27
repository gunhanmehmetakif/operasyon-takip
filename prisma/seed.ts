/**
 * Veritabanı seed dosyası — geliştirme için örnek veri oluşturur.
 * Çalıştır: npm run db:seed
 */

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seed verisi yükleniyor...')

  // Mevcut verileri temizle
  await prisma.step.deleteMany()
  await prisma.operation.deleteMany()
  await prisma.user.deleteMany()

  // Şifre hash'le
  const adminPassword = await bcrypt.hash('admin123', 12)
  const workerPassword = await bcrypt.hash('worker123', 12)

  // Yönetici oluştur
  const admin = await prisma.user.create({
    data: {
      name: 'Mehmet Yönetici',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin',
    },
  })

  // İşçiler oluştur
  const worker1 = await prisma.user.create({
    data: {
      name: 'Ahmet İşçi',
      email: 'worker1@example.com',
      password: workerPassword,
      role: 'worker',
    },
  })

  const worker2 = await prisma.user.create({
    data: {
      name: 'Ayşe İşçi',
      email: 'worker2@example.com',
      password: workerPassword,
      role: 'worker',
    },
  })

  const worker3 = await prisma.user.create({
    data: {
      name: 'Fatma İşçi',
      email: 'worker3@example.com',
      password: workerPassword,
      role: 'worker',
    },
  })

  // Operasyon 1: Aktif (in_progress)
  const operation1 = await prisma.operation.create({
    data: {
      title: 'Mobilya Üretim Hattı A-001',
      description: 'Standart koltuk takımı üretim süreci',
      priority: 'high',
      status: 'in_progress',
      createdBy: admin.id,
    },
  })

  await prisma.step.createMany({
    data: [
      {
        operationId: operation1.id,
        title: 'Hammadde Kesim',
        description: 'Ahşap malzemelerin ölçülerine göre kesilmesi',
        order: 1,
        status: 'completed',
        assignedTo: worker1.id,
        completedBy: worker1.id,
        completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        operationId: operation1.id,
        title: 'Montaj',
        description: 'Kesilen parçaların bir araya getirilmesi',
        order: 2,
        status: 'active',
        assignedTo: worker2.id,
      },
      {
        operationId: operation1.id,
        title: 'Kalite Kontrol',
        description: 'Ürünün standartlara uygunluğunun kontrolü',
        order: 3,
        status: 'pending',
        assignedTo: worker3.id,
      },
      {
        operationId: operation1.id,
        title: 'Paketleme',
        description: 'Ürünün sevkiyata hazırlanması',
        order: 4,
        status: 'pending',
        assignedTo: worker1.id,
      },
    ],
  })

  // Operasyon 2: Taslak (draft)
  const operation2 = await prisma.operation.create({
    data: {
      title: 'Web Sitesi Yenileme Projesi',
      description: 'Şirket web sitesinin modern tasarıma dönüştürülmesi',
      priority: 'medium',
      status: 'draft',
      createdBy: admin.id,
    },
  })

  await prisma.step.createMany({
    data: [
      {
        operationId: operation2.id,
        title: 'Tasarım Onayı',
        description: 'Yeni tasarım konseptinin yönetimden onay alınması',
        order: 1,
        status: 'pending',
        assignedTo: worker1.id,
      },
      {
        operationId: operation2.id,
        title: 'Frontend Geliştirme',
        description: 'React ile yeni arayüz geliştirilmesi',
        order: 2,
        status: 'pending',
        assignedTo: worker2.id,
      },
      {
        operationId: operation2.id,
        title: 'Test ve Yayın',
        description: 'Canlı ortama alınmadan önce kapsamlı test',
        order: 3,
        status: 'pending',
        assignedTo: worker3.id,
      },
    ],
  })

  // Operasyon 3: Tamamlanmış (completed)
  const operation3 = await prisma.operation.create({
    data: {
      title: 'Depo Reorganizasyonu',
      description: 'Depo alanının verimliliğini artırma projesi',
      priority: 'low',
      status: 'completed',
      createdBy: admin.id,
    },
  })

  await prisma.step.createMany({
    data: [
      {
        operationId: operation3.id,
        title: 'Envanter Sayımı',
        description: 'Mevcut stokların sayılması ve kayıt altına alınması',
        order: 1,
        status: 'completed',
        assignedTo: worker1.id,
        completedBy: worker1.id,
        completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        operationId: operation3.id,
        title: 'Raf Düzenlemesi',
        description: 'Ürünlerin kategorilere göre raflanması',
        order: 2,
        status: 'completed',
        assignedTo: worker2.id,
        completedBy: worker2.id,
        completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        operationId: operation3.id,
        title: 'Etiketleme',
        description: 'Raf ve ürün etiketlerinin yenilenmesi',
        order: 3,
        status: 'completed',
        assignedTo: worker3.id,
        completedBy: worker3.id,
        completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ],
  })

  // Operasyon 4: Kritik öncelikli, aktif
  const operation4 = await prisma.operation.create({
    data: {
      title: 'Acil Makine Bakımı',
      description: 'Hat durmasını önlemek için kritik makine bakımı',
      priority: 'critical',
      status: 'in_progress',
      createdBy: admin.id,
    },
  })

  await prisma.step.createMany({
    data: [
      {
        operationId: operation4.id,
        title: 'Arıza Tespiti',
        description: 'Makinenin hangi parçasının arızalandığının belirlenmesi',
        order: 1,
        status: 'active',
        assignedTo: worker1.id,
      },
      {
        operationId: operation4.id,
        title: 'Yedek Parça Temini',
        description: 'Gerekli yedek parçaların temin edilmesi',
        order: 2,
        status: 'pending',
        assignedTo: worker2.id,
      },
      {
        operationId: operation4.id,
        title: 'Bakım ve Onarım',
        description: 'Makinenin onarılması ve test edilmesi',
        order: 3,
        status: 'pending',
        assignedTo: worker3.id,
      },
    ],
  })

  console.log('✅ Seed verisi başarıyla yüklendi!')
  console.log('\n📋 Oluşturulan kullanıcılar:')
  console.log(`  Admin   → admin@example.com    / admin123`)
  console.log(`  İşçi 1  → worker1@example.com  / worker123`)
  console.log(`  İşçi 2  → worker2@example.com  / worker123`)
  console.log(`  İşçi 3  → worker3@example.com  / worker123`)
  console.log('\n📦 Oluşturulan operasyonlar:')
  console.log(`  - ${operation1.title} (in_progress)`)
  console.log(`  - ${operation2.title} (draft)`)
  console.log(`  - ${operation3.title} (completed)`)
  console.log(`  - ${operation4.title} (in_progress / critical)`)
}

main()
  .catch((e) => {
    console.error('❌ Seed hatası:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
