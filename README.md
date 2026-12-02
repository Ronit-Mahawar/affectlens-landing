# AffectLens landing page

Marketing site for AffectLens, the multimodal video emotion & sentiment API
(app: [sentiment-video-saas](https://github.com/Ronit-Mahawar/sentiment-video-saas)).

```bash
npm install
npm run dev   # http://localhost:3001
```

Set `NEXT_PUBLIC_APP_URL` (see `.env.example`) to the deployed SaaS URL so the
"Get API key" / "Log in" buttons and the API code samples point at it.

- `src/app/page.tsx`: all sections and copy
- `src/components/HeroDemo.tsx`: animated sample analysis in the hero
- `src/lib/emotions.ts`: emotion palette and the sample API response
- `src/lib/site.ts`: links
