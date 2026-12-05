# seyfilli.com

Seyfullah Niyazi Tokmak'ın (seyfilli) kişisel portfolyo sitesi. Konsept: her sayfada açılan pileli bir perde (bkz. `DESIGN.md`).

- **Teknoloji:** Astro 7, GSAP, Lenis. Statik çıktı (`dist/`).
- **İçerik:** bütün metinler ve projeler `src/data/site.ts` içinde. Yeni iş eklemek için `projects` dizisine bir kayıt ekleyin, medyayı `public/media/<slug>/` altına koyun.
- **Perde hareketi:** `src/motion/drape.ts`. Arayüz etkileşimleri: `src/motion/ui.ts`.

```bash
npm install
npm run dev      # geliştirme
npm run build    # yayın çıktısı: dist/
```

`_tools/` içindeki betikler ekran kaydı ve medya hazırlamak için kullanıldı (ham dosyalar `_raw/` altında, depoya girmez).
