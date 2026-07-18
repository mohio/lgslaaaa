# cPanel Deployment Guide - GAN Group Website

## Шаардлага

- cPanel with Node.js Selector
- Node.js 18+ хувилбар
- SSH access (optional but recommended)

## Deploy хийх алхам

### 1. Файлуудыг бэлдэх

```bash
# Project-ийг build хийх
npm run build

# Шаардлагатай файлуудыг хуулах
# - .next/ folder
# - node_modules/ folder (эсвэл package.json + npm install)
# - public/ folder
# - data/ folder (CMS data)
# - server.js
# - next.config.js
# - package.json
```

### 2. cPanel дээр upload хийх

1. cPanel руу нэвтрэх
2. File Manager руу орох
3. `public_html` дотор шинэ folder үүсгэх (жишээ: `gangroup`)
4. Бүх файлуудыг тэр folder руу upload хийх

### 3. Node.js Application тохируулах

1. cPanel дээр **"Setup Node.js App"** руу орох
2. **"Create Application"** дарах
3. Дараах тохиргоог хийх:
   - **Node.js version**: 18.x эсвэл түүнээс дээш
   - **Application mode**: Production
   - **Application root**: `gangroup` (таны folder нэр)
   - **Application URL**: Таны domain
   - **Application startup file**: `server.js`
   - **Passenger log file**: (default)

4. **"Create"** дарж application үүсгэх

### 4. Dependencies суулгах

cPanel Node.js app дотор **"Run NPM Install"** товч дарах

Эсвэл SSH-ээр:
```bash
cd ~/public_html/gangroup
source /home/USERNAME/nodevenv/gangroup/18/bin/activate
npm install
```

### 5. Application эхлүүлэх

Node.js Selector дээр **"Start App"** товч дарах

## Folder бүтэц

```
gangroup/
├── .next/           # Next.js build output
├── data/            # CMS JSON data files
│   ├── settings.json
│   ├── services.json
│   ├── projects.json
│   ├── companies.json
│   ├── stats.json
│   ├── admins.json
│   └── contacts.json
├── node_modules/    # Dependencies
├── public/          # Static files
│   └── uploads/     # User uploaded files
├── server.js        # Main server file
├── next.config.js   # Next.js config
└── package.json     # Project config
```

## Admin Panel

- **URL**: `https://yourdomain.mn/admin`
- **Default нэвтрэх нэр**: `admin`
- **Default нууц үг**: `gan2024`

**Чухал**: Нууц үгийг `data/admins.json` файлд өөрчилнө үү!

## API Endpoints

### Public endpoints:
- `GET /api/data/settings` - Сайтын тохиргоо
- `GET /api/data/services` - Үйлчилгээнүүд
- `GET /api/data/projects` - Төслүүд
- `GET /api/data/companies` - Компаниуд
- `GET /api/data/stats` - Статистик
- `POST /api/contact` - Холбоо барих форм

### Protected endpoints (login шаардлагатай):
- `POST /api/auth/login` - Нэвтрэх
- `POST /api/auth/logout` - Гарах
- `GET /api/auth/check` - Session шалгах
- `POST /api/data/{type}` - Data хадгалах
- `GET /api/contacts` - Холбоо барих хүсэлтүүд

## Troubleshooting

### Application эхлэхгүй бол:
1. Node.js version шалгах (18+)
2. `server.js` файл байгаа эсэх шалгах
3. Error log шалгах (cPanel > Errors)

### Port error гарвал:
- `server.js` дээр PORT environment variable ашиглаж байгаа эсэх шалгах
- cPanel автоматаар port оноодог

### Permission error:
```bash
chmod -R 755 ~/public_html/gangroup
chmod -R 777 ~/public_html/gangroup/data
chmod -R 777 ~/public_html/gangroup/public/uploads
```

## Нууцлал

**Чухал**: Production дээр дараах зүйлсийг өөрчлөх:
1. `data/admins.json` дээр нууц үгээ солих
2. Session secret нэмэх (production-д database эсвэл Redis ашиглах)
3. HTTPS идэвхжүүлэх

## Support

Асуудал гарвал:
- Error log-уудыг шалгах
- Node.js version шалгах
- File permissions шалгах
