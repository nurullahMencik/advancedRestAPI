## AdvancedRestAPI
Bu proje, Node.js ve Express ile geliştirilmiş, gönderileri (posts) yönetmek için tasarlanmış bir RESTful API'dir. Temel CRUD (Oluşturma, Okuma, Güncelleme, Silme) operasyonlarını destekler ve basit bir kimlik doğrulama mekanizması içerir.

## Özellikler

register

Login

Gönderi Oluşturma: 

Tüm Gönderileri Listeleme

ID ile Gönderi Detayı

Gönderi Güncelleme

Gönderi Silme

Kimlik Doğrulama

## Proje Yapısı
```
.
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── postController.js
├── middlewares/
│   └── authMiddleware.js
├── models/
│   ├── authModel.js
│   └── postModel.js
├── routes/
│   ├── authRoute.js
│   └── postRoute.js
├── .env
├── index.js
├── package.json
└── README.md
```

Hazırlayan Nurullah Mencik - nurullahmencik42@gmail.com
portfolio : http://konyaereglisatis.com/portfolio