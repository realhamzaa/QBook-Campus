# QBook Campus · University resources

A Next.js implementation of an Arabic course library. Students can search for a course, open its material and check the calendar. A separate publisher interface handles uploads.

**Next.js · TypeScript · MySQL · Cloudflare R2**

## Trace two requests

| A student searches | A publisher uploads |
| --- | --- |
| [Home interface](components/HomeClient.tsx) | [Publisher interface](components/PublisherClient.tsx) |
| [Search route](app/api/search/route.ts) | [Upload route](app/api/upload/route.ts) |
| [Course view](app/course/%5Bid%5D/page.tsx) | [Object storage](lib/r2.ts) |

[Database access](lib/db.ts), [environment checks](lib/env.ts) and [authentication](lib/auth.ts) live outside the page components. The search route returns approved courses, while the upload route checks the publisher’s session before accepting material.

## Local setup

Use Node.js 20+, npm, a fresh MySQL database and a separate test bucket. Import [database.sql](database.sql). Copy [.env.example](.env.example) to `.env.local` and supply the development values required by [lib/env.ts](lib/env.ts). Only use test credentials and files you are allowed to share.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. This snapshot contains the Next.js app and an empty schema. Runtime files and uploaded course materials are excluded.

## بالعربية

نسخة من مكتبة المساقات مبنية باستخدام Next.js وTypeScript. يمكن تتبّع البحث من واجهة الطالب إلى قاعدة البيانات، ورفع المواد من واجهة الناشر إلى التخزين السحابي.

[More projects by HAMZA ABUSERRIYA](https://github.com/realhamzaa)
