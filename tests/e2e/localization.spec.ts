import { expect, test } from '@playwright/test';

const locales = [
  { code: 'es', welcome: 'TU LISTA INICIAL', roadmap: 'TU LISTA' },
  { code: 'en', welcome: 'YOUR STARTING CHECKLIST', roadmap: 'YOUR CHECKLIST' },
  { code: 'fr', welcome: 'VOTRE LISTE DE DÉPART', roadmap: 'VOTRE LISTE' },
  { code: 'it', welcome: 'LA TUA CHECKLIST INIZIALE', roadmap: 'LA TUA CHECKLIST' },
  { code: 'de', welcome: 'DEINE START-CHECKLISTE', roadmap: 'DEINE CHECKLISTE' },
];

test('Spanish remains the default locale', async ({ page }) => {
  await page.goto('/welcome');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('.locale-picker select')).toHaveValue('es');
});

test('language selection persists and stays consistent across welcome and roadmap', async ({
  page,
}) => {
  await page.goto('/welcome');

  for (const locale of locales) {
    const picker = page.getByRole('combobox', { name: 'Cambiar idioma' });
    await picker.selectOption(locale.code);
    await expect(page.locator('html')).toHaveAttribute('lang', locale.code);
    await expect(page.getByText(locale.welcome, { exact: true })).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('onlyducks-locale')))
      .toBe(locale.code);

    await page.goto('/roadmap');
    await expect(page.locator('html')).toHaveAttribute('lang', locale.code);
    await expect(page.getByText(locale.roadmap, { exact: true })).toBeVisible();

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', locale.code);
    await expect(page.getByText(locale.roadmap, { exact: true })).toBeVisible();

    await page.goto('/welcome');
    await expect(page.locator('html')).toHaveAttribute('lang', locale.code);
    await expect(page.getByText(locale.welcome, { exact: true })).toBeVisible();
  }
});
##[group]Run npx prisma validate
npx prisma validate
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]
Prisma schema loaded from prisma/schema.prisma
┌─────────────────────────────────────────────────────────┐
│  Update available 6.19.3 -> 8.0.0-rc.39                 │
│                                                         │
│  This is a major update - please follow the guide at    │
│  https://pris.ly/d/major-version-upgrade                │
│                                                         │
│  Run the following to update                            │
│    npm i --save-dev prisma@latest                       │
│    npm i @prisma/client@latest                          │
└─────────────────────────────────────────────────────────┘
The schema at prisma/schema.prisma is valid 🚀
##[group]Run npm run db:generate
npm run db:generate
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 db:generate
> prisma generate

Prisma schema loaded from prisma/schema.prisma

✔ Generated Prisma Client (v6.19.3) to ./node_modules/@prisma/client in 117ms

Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)

Tip: Interested in query caching in just a few lines of code? Try Accelerate today! https://pris.ly/tip-3-accelerate

##[group]Run npm run db:deploy
npm run db:deploy
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 db:deploy
> prisma migrate deploy

Prisma schema loaded from prisma/schema.prisma
Datasource "db": PostgreSQL database "onlyducks", schema "public" at "localhost:5432"

3 migrations found in prisma/migrations

Applying migration `20261103110628_init`
Applying migration `20261104120000_mentor_sessions_rules`
Applying migration `20261201150000_preview_hybrid_content`

The following migration(s) have been applied:

migrations/
  └─ 20261103110628_init/
    └─ migration.sql
  └─ 20261104120000_mentor_sessions_rules/
    └─ migration.sql
  └─ 20261201150000_preview_hybrid_content/
    └─ migration.sql
      
All migrations have been successfully applied.
##[group]Run test -n "$TEST_DATABASE_URL"
test -n "$TEST_DATABASE_URL"
npm run test -- src/modules/mentors/postgres.integration.test.ts --reporter=verbose
shell: /usr/bin/bash --noprofile --norc -e -o pipefail {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 test
> vitest run src/modules/mentors/postgres.integration.test.ts --reporter=verbose

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a `.mjs` extension or set `"type": "module"` in the closest package.json
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.

 RUN  v5.1.0 /home/runner/work/OnlyDucks/OnlyDucks

stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

 ✓ src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts 82ms
 ✓ src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > prevents one user from transitioning another user session 168ms
 ✓ src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > allows only one concurrent terminal transition and records no duplicate winner 114ms

 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  14:37:24
   Duration  610ms (tests 83%, transform 11%, import 6%)

##[group]Run npm run lint
npm run lint
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 lint
> eslint .


/home/runner/work/OnlyDucks/OnlyDucks/src/app/learn/page.tsx
##[warning]  17:379  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

/home/runner/work/OnlyDucks/OnlyDucks/src/app/mentors/[slug]/page.tsx
##[warning]  25:127  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

/home/runner/work/OnlyDucks/OnlyDucks/src/app/page.tsx
##[warning]  35:11  warning  'locale' is assigned a value but never used                                                                                                                                                                                                                                              @typescript-eslint/no-unused-vars
##[warning]  35:19  warning  'setLocale' is assigned a value but never used                                                                                                                                                                                                                                           @typescript-eslint/no-unused-vars
##[warning]  97:97  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

/home/runner/work/OnlyDucks/OnlyDucks/src/app/profile/page.tsx
##[warning]    6:8    warning  'Link' is defined but never used                                                                                                                                                                                                                                                         @typescript-eslint/no-unused-vars
##[warning]  132:90   warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element
##[warning]  152:132  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/oscar-client.ts
##[warning]  16:42  warning  '_input' is defined but never used  @typescript-eslint/no-unused-vars

✖ 9 problems (0 errors, 9 warnings)

##[group]Run npm run typecheck
npm run typecheck
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 typecheck
> tsc --noEmit

##[group]Run npm run test
npm run test
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 test
> vitest run

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - ESM syntax in a file loaded as CommonJS (vitest.config.ts:2:1). Use a `.mjs` extension or set `"type": "module"` in the closest package.json
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.

 RUN  v5.1.0 /home/runner/work/OnlyDucks/OnlyDucks

 ✓ src/modules/analytics/analytics-service.test.ts (8 tests) 10ms
 ✓ src/modules/mentors/session-service.test.ts (10 tests) 10ms
 ✓ src/app/api/mentor-sessions/route.test.ts (12 tests) 21ms
 ✓ src/modules/recommendations/recommendation-service.test.ts (3 tests) 5ms
 ✓ src/app/api/analytics/events/route.test.ts (7 tests) 17ms
 ✓ src/lib/validation/mentor-session-schema.test.ts (9 tests) 8ms
stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

stdout | src/modules/mentors/postgres.integration.test.ts > PostgreSQL backend integration > enforces one ACTIVE session per user under concurrent inserts
prisma:error 
Invalid `tx.mentorSession.create()` invocation in
/home/runner/work/OnlyDucks/OnlyDucks/src/modules/mentors/session-repository.ts:74:39

  71   throw new ActiveSessionConflictError(active.id);
  72 }
  73 
→ 74 return await tx.mentorSession.create(
Unique constraint failed on the fields: (`userId`)

 ✓ src/modules/mentors/postgres.integration.test.ts (3 tests) 126ms
 ✓ src/lib/security/require-auth.test.ts (5 tests) 8ms
 ✓ src/app/api/preview-content/route.test.ts (4 tests) 21ms
 ✓ src/modules/analytics/event-schema.test.ts (2 tests) 4ms
 ✓ src/modules/auth/crypto.test.ts (4 tests) 179ms

 Test Files  11 passed (11)
      Tests  67 passed (67)
   Start at  14:37:30
   Duration  935ms (import 46%, tests 26%, transform 25%, worker 3%)

##[group]Run npm run build
npm run build
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 build
> prisma generate && next build

Prisma schema loaded from prisma/schema.prisma

✔ Generated Prisma Client (v6.19.3) to ./node_modules/@prisma/client in 130ms

Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)

Tip: Want to turn off tips and other hints? https://pris.ly/tip-4-nohints

⚠ No build cache found. Please configure build caching for faster rebuilds. Read more: https://nextjs.org/docs/messages/no-cache
Attention: Next.js now collects completely anonymous telemetry regarding usage.
This information is used to shape Next.js' roadmap and prioritize features.
You can learn more, including how to opt-out if you'd not like to participate in this anonymous program, by visiting the following URL:
https://nextjs.org/telemetry

   ▲ Next.js 15.5.28

   Creating an optimized production build ...
<w> [webpack.cache.PackFileCacheStrategy] Skipped not serializable cache item 'Compilation/modules|/home/runner/work/OnlyDucks/OnlyDucks/node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[2]!/home/runner/work/OnlyDucks/OnlyDucks/node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[3]!/home/runner/work/OnlyDucks/OnlyDucks/src/app/globals.css': No serializer registered for Warning
<w> while serializing webpack/lib/cache/PackFileCacheStrategy.PackContentItems -> webpack/lib/NormalModule -> Array { 3 items } -> webpack/lib/ModuleWarning -> Warning
 ⚠ Compiled with warnings in 1993ms

./src/app/globals.css.webpack[javascript/auto]!=!./node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[2]!./node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[3]!./src/app/globals.css
Warning

(65:35) autoprefixer: end value has mixed support, consider using flex-end instead

Import trace for requested module:
./src/app/globals.css.webpack[javascript/auto]!=!./node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[2]!./node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[3]!./src/app/globals.css
./src/app/globals.css

./src/app/globals.css.webpack[javascript/auto]!=!./node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[2]!./node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[3]!./src/app/globals.css
Warning

(88:35) autoprefixer: end value has mixed support, consider using flex-end instead

Import trace for requested module:
./src/app/globals.css.webpack[javascript/auto]!=!./node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[2]!./node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[3]!./src/app/globals.css
./src/app/globals.css

./src/app/globals.css.webpack[javascript/auto]!=!./node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[2]!./node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[3]!./src/app/globals.css
Warning

(443:33) autoprefixer: end value has mixed support, consider using flex-end instead

Import trace for requested module:
./src/app/globals.css.webpack[javascript/auto]!=!./node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[2]!./node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[10].use[3]!./src/app/globals.css
./src/app/globals.css

 ✓ Compiled successfully in 4.7s
   Linting and checking validity of types ...

./src/app/learn/page.tsx
17:379  Warning: Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

./src/app/mentors/[slug]/page.tsx
25:127  Warning: Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

./src/app/page.tsx
35:11  Warning: 'locale' is assigned a value but never used.  @typescript-eslint/no-unused-vars
35:19  Warning: 'setLocale' is assigned a value but never used.  @typescript-eslint/no-unused-vars
97:97  Warning: Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

./src/app/profile/page.tsx
6:8  Warning: 'Link' is defined but never used.  @typescript-eslint/no-unused-vars
132:90  Warning: Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element
152:132  Warning: Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

./src/modules/mentors/oscar-client.ts
16:42  Warning: '_input' is defined but never used.  @typescript-eslint/no-unused-vars

info  - Need to disable some ESLint rules? Learn more here: https://nextjs.org/docs/app/api-reference/config/eslint#disabling-rules
   Collecting page data ...
   Generating static pages (0/20) ...
   Generating static pages (5/20) 
   Generating static pages (10/20) 
   Generating static pages (15/20) 
 ✓ Generating static pages (20/20)
   Finalizing page optimization ...
   Collecting build traces ...

Route (app)                                 Size  First Load JS
┌ ○ /                                    5.09 kB         137 kB
├ ○ /_not-found                            145 B         103 kB
├ ○ /agent                               4.02 kB         136 kB
├ ƒ /api/analytics/events                  145 B         103 kB
├ ƒ /api/auth/login                        145 B         103 kB
├ ƒ /api/auth/logout                       145 B         103 kB
├ ƒ /api/auth/me                           145 B         103 kB
├ ƒ /api/health                            145 B         103 kB
├ ƒ /api/mentor-sessions                   145 B         103 kB
├ ƒ /api/mentor-sessions/[sessionId]       145 B         103 kB
├ ƒ /api/preview-content                   145 B         103 kB
├ ○ /demo                                2.79 kB         135 kB
├ ○ /explore                             2.11 kB         134 kB
├ ○ /feed                                  981 B         133 kB
├ ○ /learn                               1.62 kB         133 kB
├ ○ /mentors                               983 B         133 kB
├ ƒ /mentors/[slug]                      2.02 kB         134 kB
├ ○ /profile                             3.02 kB         135 kB
├ ○ /roadmap                             2.78 kB         134 kB
├ ○ /sandbox                               981 B         133 kB
└ ○ /welcome                             2.68 kB         134 kB
+ First Load JS shared by all             103 kB
  ├ chunks/493-07510acc0d2af281.js       46.6 kB
  ├ chunks/4bd1b696-c023c6e3521b1417.js  54.2 kB
  └ other shared chunks (total)          1.92 kB


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

##[group]Run npx playwright install --with-deps chromium
npx playwright install --with-deps chromium
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]
Installing dependencies...
Switching to root user to install dependencies...
Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
Get:6 https://packages.microsoft.com/ubuntu/26.04/prod resolute InRelease [3964 B]
Hit:2 http://azure.archive.ubuntu.com/ubuntu resolute InRelease
Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates InRelease [137 kB]
Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-backports InRelease [137 kB]
Get:5 http://azure.archive.ubuntu.com/ubuntu resolute-security InRelease [137 kB]
Get:7 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main arm64 Packages [180 kB]
Get:8 https://packages.microsoft.com/ubuntu/26.04/prod resolute/main amd64 Packages [195 kB]
Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 Packages [939 kB]
Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main Translation-en [209 kB]
Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe amd64v3 Packages [435 kB]
Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/universe Translation-en [140 kB]
Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted amd64v3 Packages [662 kB]
Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/restricted Translation-en [136 kB]
Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse amd64v3 Packages [29.7 kB]
Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/multiverse Translation-en [4468 B]
Get:17 http://azure.archive.ubuntu.com/ubuntu resolute-security/main amd64v3 Packages [779 kB]
Get:18 http://azure.archive.ubuntu.com/ubuntu resolute-security/main Translation-en [169 kB]
Get:19 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe amd64v3 Packages [247 kB]
Get:20 http://azure.archive.ubuntu.com/ubuntu resolute-security/universe Translation-en [82.8 kB]
Get:21 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted amd64v3 Packages [629 kB]
Get:22 http://azure.archive.ubuntu.com/ubuntu resolute-security/restricted Translation-en [130 kB]
Fetched 5383 kB in 0s (13.7 MB/s)
Reading package lists...
Reading package lists...
Building dependency tree...
Reading state information...
libatk-bridge2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
libatk-bridge2.0-0t64 set to manually installed.
libatk1.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
libatk1.0-0t64 set to manually installed.
libatspi2.0-0t64 is already the newest version (2.60.4-0ubuntu0.1).
libatspi2.0-0t64 set to manually installed.
libcairo2 is already the newest version (1.18.4-3).
libcairo2 set to manually installed.
libcups2t64 is already the newest version (2.4.16-1ubuntu1.3).
libcups2t64 set to manually installed.
libdbus-1-3 is already the newest version (1.16.2-2ubuntu4).
libdbus-1-3 set to manually installed.
libglib2.0-0t64 is already the newest version (2.88.0-1ubuntu0.1).
libglib2.0-0t64 set to manually installed.
libnspr4 is already the newest version (2:4.38.2-1ubuntu1).
libnspr4 set to manually installed.
libnss3 is already the newest version (2:3.120-1ubuntu2.2).
libnss3 set to manually installed.
libpango-1.0-0 is already the newest version (1.57.0-1).
libpango-1.0-0 set to manually installed.
libx11-6 is already the newest version (2:1.8.13-1ubuntu0.1).
libx11-6 set to manually installed.
libxcb1 is already the newest version (1.17.0-2ubuntu1).
libxcb1 set to manually installed.
libxcomposite1 is already the newest version (1:0.4.6-1build1).
libxcomposite1 set to manually installed.
libxdamage1 is already the newest version (1:1.1.7-1).
libxdamage1 set to manually installed.
libxext6 is already the newest version (2:1.3.4-1build3).
libxext6 set to manually installed.
libxfixes3 is already the newest version (1:6.0.0-2build2).
libxfixes3 set to manually installed.
libxkbcommon0 is already the newest version (1.13.1-1).
libxkbcommon0 set to manually installed.
libxrandr2 is already the newest version (2:1.5.4-1build1).
libxrandr2 set to manually installed.
xvfb is already the newest version (2:21.1.22-1ubuntu1.3).
fonts-noto-color-emoji is already the newest version (2.051-1build1).
libfontconfig1 is already the newest version (2.17.1-3ubuntu1).
libfontconfig1 set to manually installed.
libfreetype6 is already the newest version (2.14.2+dfsg-1ubuntu0.2).
libfreetype6 set to manually installed.
fonts-liberation is already the newest version (1:2.1.5-3build1).
fonts-liberation set to manually installed.
Solving dependencies...
The following additional packages will be installed:
  libasound2-data libdrm-amdgpu1 libdrm-common libdrm-intel1 libgl1-mesa-dri
  libglx-mesa0 mesa-libgallium xfonts-encodings xfonts-utils
Recommended packages:
  fonts-ipafont-mincho fonts-tlwg-loma
The following NEW packages will be installed:
  fonts-freefont-ttf fonts-ipafont-gothic fonts-tlwg-loma-otf fonts-unifont
  fonts-wqy-zenhei xfonts-cyrillic xfonts-encodings xfonts-scalable
  xfonts-utils
The following packages will be upgraded:
  libasound2-data libasound2t64 libdrm-amdgpu1 libdrm-common libdrm-intel1
  libdrm2 libgbm1 libgl1-mesa-dri libglx-mesa0 mesa-libgallium
10 upgraded, 9 newly installed, 0 to remove and 69 not upgraded.
Need to get 35.1 MB of archives.
After this operation, 84.5 MB of additional disk space will be used.
Get:1 file:/etc/apt/apt-mirrors.txt Mirrorlist [144 B]
Get:2 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-ipafont-gothic all 00303-23ubuntu1 [3703 kB]
Get:3 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libdrm-common all 2.4.134-3~ubuntu0.26.04.1 [8438 B]
Get:4 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libdrm2 amd64 2.4.134-3~ubuntu0.26.04.1 [41.1 kB]
Get:5 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 fonts-freefont-ttf all 20211204+svn4273-4build1 [5656 kB]
Get:6 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-tlwg-loma-otf all 1:0.7.3-1build1 [106 kB]
Get:7 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-unifont all 1:16.0.04-1build1 [3169 kB]
Get:8 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 fonts-wqy-zenhei all 0.9.45-8build1 [7863 kB]
Get:9 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libasound2t64 amd64 1.2.15.3-1ubuntu1.3 [418 kB]
Get:10 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libasound2-data all 1.2.15.3-1ubuntu1.3 [19.9 kB]
Get:11 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libdrm-amdgpu1 amd64 2.4.134-3~ubuntu0.26.04.1 [23.6 kB]
Get:12 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libdrm-intel1 amd64 2.4.134-3~ubuntu0.26.04.1 [67.5 kB]
Get:13 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libgl1-mesa-dri amd64 26.2.4-1ubuntu1~26.04.1 [31.5 kB]
Get:14 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libglx-mesa0 amd64 26.2.4-1ubuntu1~26.04.1 [127 kB]
Get:15 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 libgbm1 amd64 26.2.4-1ubuntu1~26.04.1 [50.4 kB]
Get:16 http://azure.archive.ubuntu.com/ubuntu resolute-updates/main amd64v3 mesa-libgallium amd64 26.2.4-1ubuntu1~26.04.1 [12.4 MB]
Get:17 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-encodings all 1:1.0.5-0ubuntu3 [576 kB]
Get:18 http://azure.archive.ubuntu.com/ubuntu resolute/main amd64v3 xfonts-utils amd64 1:7.7+7build1 [97.3 kB]
Get:19 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-cyrillic all 1:1.0.5+nmu1build1 [384 kB]
Get:20 http://azure.archive.ubuntu.com/ubuntu resolute/universe amd64v3 xfonts-scalable all 1:1.0.3-1.3build1 [304 kB]
Fetched 35.1 MB in 0s (119 MB/s)
Selecting previously unselected package fonts-ipafont-gothic.
(Reading database ... 
(Reading database ... 5%
(Reading database ... 10%
(Reading database ... 15%
(Reading database ... 20%
(Reading database ... 25%
(Reading database ... 30%
(Reading database ... 35%
(Reading database ... 40%
(Reading database ... 45%
(Reading database ... 50%
(Reading database ... 55%
(Reading database ... 60%
(Reading database ... 65%
(Reading database ... 70%
(Reading database ... 75%
(Reading database ... 80%
(Reading database ... 85%
(Reading database ... 90%
(Reading database ... 95%
(Reading database ... 100%
(Reading database ... 214389 files and directories currently installed.)
Preparing to unpack .../00-fonts-ipafont-gothic_00303-23ubuntu1_all.deb ...
Unpacking fonts-ipafont-gothic (00303-23ubuntu1) ...
Preparing to unpack .../01-libdrm-common_2.4.134-3~ubuntu0.26.04.1_all.deb ...
Unpacking libdrm-common (2.4.134-3~ubuntu0.26.04.1) over (2.4.131-1) ...
Preparing to unpack .../02-libdrm2_2.4.134-3~ubuntu0.26.04.1_amd64v3.deb ...
Unpacking libdrm2:amd64 (2.4.134-3~ubuntu0.26.04.1) over (2.4.131-1) ...
Selecting previously unselected package fonts-freefont-ttf.
Preparing to unpack .../03-fonts-freefont-ttf_20211204+svn4273-4build1_all.deb ...
Unpacking fonts-freefont-ttf (20211204+svn4273-4build1) ...
Selecting previously unselected package fonts-tlwg-loma-otf.
Preparing to unpack .../04-fonts-tlwg-loma-otf_1%3a0.7.3-1build1_all.deb ...
Unpacking fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
Selecting previously unselected package fonts-unifont.
Preparing to unpack .../05-fonts-unifont_1%3a16.0.04-1build1_all.deb ...
Unpacking fonts-unifont (1:16.0.04-1build1) ...
Selecting previously unselected package fonts-wqy-zenhei.
Preparing to unpack .../06-fonts-wqy-zenhei_0.9.45-8build1_all.deb ...
Unpacking fonts-wqy-zenhei (0.9.45-8build1) ...
Preparing to unpack .../07-libasound2t64_1.2.15.3-1ubuntu1.3_amd64v3.deb ...
Unpacking libasound2t64:amd64 (1.2.15.3-1ubuntu1.3) over (1.2.15.3-1ubuntu1.1) ...
Preparing to unpack .../08-libasound2-data_1.2.15.3-1ubuntu1.3_all.deb ...
Unpacking libasound2-data (1.2.15.3-1ubuntu1.3) over (1.2.15.3-1ubuntu1.1) ...
Preparing to unpack .../09-libdrm-amdgpu1_2.4.134-3~ubuntu0.26.04.1_amd64v3.deb ...
Unpacking libdrm-amdgpu1:amd64 (2.4.134-3~ubuntu0.26.04.1) over (2.4.131-1) ...
Preparing to unpack .../10-libdrm-intel1_2.4.134-3~ubuntu0.26.04.1_amd64v3.deb ...
Unpacking libdrm-intel1:amd64 (2.4.134-3~ubuntu0.26.04.1) over (2.4.131-1) ...
Preparing to unpack .../11-libgl1-mesa-dri_26.2.4-1ubuntu1~26.04.1_amd64v3.deb ...
Unpacking libgl1-mesa-dri:amd64 (26.2.4-1ubuntu1~26.04.1) over (26.0.8-1ubuntu0.3) ...
Preparing to unpack .../12-libglx-mesa0_26.2.4-1ubuntu1~26.04.1_amd64v3.deb ...
Unpacking libglx-mesa0:amd64 (26.2.4-1ubuntu1~26.04.1) over (26.0.8-1ubuntu0.3) ...
Preparing to unpack .../13-libgbm1_26.2.4-1ubuntu1~26.04.1_amd64v3.deb ...
Unpacking libgbm1:amd64 (26.2.4-1ubuntu1~26.04.1) over (26.0.8-1ubuntu0.3) ...
Preparing to unpack .../14-mesa-libgallium_26.2.4-1ubuntu1~26.04.1_amd64v3.deb ...
Unpacking mesa-libgallium:amd64 (26.2.4-1ubuntu1~26.04.1) over (26.0.8-1ubuntu0.3) ...
Selecting previously unselected package xfonts-encodings.
Preparing to unpack .../15-xfonts-encodings_1%3a1.0.5-0ubuntu3_all.deb ...
Unpacking xfonts-encodings (1:1.0.5-0ubuntu3) ...
Selecting previously unselected package xfonts-utils.
Preparing to unpack .../16-xfonts-utils_1%3a7.7+7build1_amd64v3.deb ...
Unpacking xfonts-utils (1:7.7+7build1) ...
Selecting previously unselected package xfonts-cyrillic.
Preparing to unpack .../17-xfonts-cyrillic_1%3a1.0.5+nmu1build1_all.deb ...
Unpacking xfonts-cyrillic (1:1.0.5+nmu1build1) ...
Selecting previously unselected package xfonts-scalable.
Preparing to unpack .../18-xfonts-scalable_1%3a1.0.3-1.3build1_all.deb ...
Unpacking xfonts-scalable (1:1.0.3-1.3build1) ...
Setting up fonts-wqy-zenhei (0.9.45-8build1) ...
Setting up fonts-freefont-ttf (20211204+svn4273-4build1) ...
Setting up libasound2-data (1.2.15.3-1ubuntu1.3) ...
Setting up libasound2t64:amd64 (1.2.15.3-1ubuntu1.3) ...
Setting up fonts-tlwg-loma-otf (1:0.7.3-1build1) ...
Setting up xfonts-encodings (1:1.0.5-0ubuntu3) ...
Setting up fonts-ipafont-gothic (00303-23ubuntu1) ...
update-alternatives: using /usr/share/fonts/opentype/ipafont-gothic/ipag.ttf to provide /usr/share/fonts/truetype/fonts-japanese-gothic.ttf (fonts-japanese-gothic.ttf) in auto mode
Setting up libdrm-common (2.4.134-3~ubuntu0.26.04.1) ...
Setting up fonts-unifont (1:16.0.04-1build1) ...
Setting up xfonts-utils (1:7.7+7build1) ...
Setting up libdrm2:amd64 (2.4.134-3~ubuntu0.26.04.1) ...
Setting up xfonts-cyrillic (1:1.0.5+nmu1build1) ...
Setting up xfonts-scalable (1:1.0.3-1.3build1) ...
Setting up libdrm-amdgpu1:amd64 (2.4.134-3~ubuntu0.26.04.1) ...
Setting up libdrm-intel1:amd64 (2.4.134-3~ubuntu0.26.04.1) ...
Setting up mesa-libgallium:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Setting up libgbm1:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Setting up libgl1-mesa-dri:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Setting up libglx-mesa0:amd64 (26.2.4-1ubuntu1~26.04.1) ...
Processing triggers for man-db (2.13.1-1build1) ...
Not building database; man-db/auto-update is not 'true'.
Processing triggers for fontconfig (2.17.1-3ubuntu1) ...
Processing triggers for libc-bin (2.43-2ubuntu2.7) ...

Running kernel seems to be up-to-date.

Restarting services...

Service restarts being deferred:
 systemctl restart hosted-compute-agent.service

No containers need to be restarted.

No user sessions are running outdated binaries.

No VM guests are running outdated hypervisor (qemu) binaries on this host.
Downloading Chrome for Testing 156.0.8078.4 (playwright chromium v1248) from https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip
|                                                                                |   0% of 191.1 MiB
|■■■■■■■■                                                                        |  10% of 191.1 MiB
|■■■■■■■■■■■■■■■■                                                                |  20% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 191.1 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 191.1 MiB
Chrome for Testing 156.0.8078.4 (playwright chromium v1248) downloaded to /home/runner/.cache/ms-playwright/chromium-1248
Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
|                                                                                |   0% of 2.2 MiB
|■■■■■■■■                                                                        |  10% of 2.2 MiB
|■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
FFmpeg (playwright ffmpeg v1013) downloaded to /home/runner/.cache/ms-playwright/ffmpeg-1013
Downloading Chrome Headless Shell 156.0.8078.4 (playwright chromium-headless-shell v1248) from https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-headless-shell-linux64.zip
|                                                                                |   0% of 120 MiB
|■■■■■■■■                                                                        |  10% of 120 MiB
|■■■■■■■■■■■■■■■■                                                                |  20% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 120 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 120 MiB
Chrome Headless Shell 156.0.8078.4 (playwright chromium-headless-shell v1248) downloaded to /home/runner/.cache/ms-playwright/chromium_headless_shell-1248
##[group]Run npm run test:e2e
npm run test:e2e
shell: /usr/bin/bash -e {0}
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]

> onlyducks@0.1.0 test:e2e
> playwright test

[WebServer]  ⚠ "next start" does not work with "output: standalone" configuration. Use "node .next/standalone/server.js" instead.

Running 15 tests using 2 workers

  ✓   2 [chromium] › tests/e2e/explore-content.spec.ts:27:5 › explore keeps mock articles visible when RSS sources fail (754ms)
  ✓   3 [chromium] › tests/e2e/home.spec.ts:3:5 › homepage presents the three-column professional feed (346ms)
  ✓   1 [chromium] › tests/e2e/explore-content.spec.ts:3:5 › explore filters articles by Marketing, IT and Fullstack (2.0s)
  ✓   4 [chromium] › tests/e2e/home.spec.ts:11:5 › theme preference is shared across routes and persists after reload (1.0s)
  ✓   6 [chromium] › tests/e2e/home.spec.ts:50:5 › feed remains usable at a mobile viewport (367ms)
  ✓   5 [chromium] › tests/e2e/home.spec.ts:25:5 › profile avatar can be uploaded, previewed and saved locally (694ms)
  ✓   7 [chromium] › tests/e2e/home.spec.ts:63:5 › feed layout has no horizontal overflow at desktop, tablet and mobile widths (783ms)
  ✓   8 [chromium] › tests/e2e/home.spec.ts:75:5 › primary feed destinations resolve (933ms)
  ✓   9 [chromium] › tests/e2e/home.spec.ts:83:5 › feed search filters preview topics and opportunities (633ms)
  ✓  11 [chromium] › tests/e2e/learn-images.spec.ts:3:5 › Learn page displays all four expert duck images (675ms)
  ✓  12 [chromium] › tests/e2e/localization.spec.ts:11:5 › Spanish remains the default locale (424ms)
  ✓  10 [chromium] › tests/e2e/home.spec.ts:95:5 › capture production build at mobile, tablet and desktop sizes in both themes (3.6s)
  ✓  13 [chromium] › tests/e2e/localization.spec.ts:17:5 › language selection persists and stays consistent across welcome and roadmap (2.8s)
  ✓  14 [chromium] › tests/e2e/product-demo.spec.ts:3:5 › guided product tour links to each preview area and tracks progress (900ms)
  ✓  15 [chromium] › tests/e2e/product-demo.spec.ts:16:5 › agent creates, refines, approves, and resets a local blueprint (577ms)

  15 passed (11.6s)
##[group]Run actions/upload-artifact@v4
with:
  name: onlyducks-visual-review
  path: artifacts/visual/*.png
  if-no-files-found: warn
  retention-days: 14
  compression-level: 6
  overwrite: false
  include-hidden-files: false
env:
  DATABASE_URL: ***localhost:5432/onlyducks
  TEST_DATABASE_URL: ***localhost:5432/onlyducks
##[endgroup]
(node:4682) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
(Use `node --trace-deprecation ...` to show where the warning was created)
With the provided path, there will be 6 files uploaded
Artifact name is valid!
Root directory input is valid!
Beginning upload of artifact content to blob storage
(node:4682) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead. CVEs are not issued for `url.parse()` vulnerabilities.
Uploaded bytes 2071396
Finished uploading artifact content to blob storage!
SHA256 digest of uploaded artifact zip is 708cc8c4c63bdcdd2a6aa1b26498590611c25029e8926f42a8b78b75534e2066
Finalizing artifact upload
Artifact onlyducks-visual-review.zip successfully finalized. Artifact ID 15731999972
Artifact onlyducks-visual-review has been successfully uploaded! Final size is 2071396 bytes. Artifact ID is 15731999972
Artifact download URL: https://github.com/CWM-du/OnlyDucks/actions/runs/47128626744/artifacts/15731999972
Post job cleanup.
Cache hit occurred on the primary key node-cache-Linux-x64-npm-40f95eef086911c3cb65361ce3a8ce585ed568986ad4b5d0853ccb3bdd8060f0, not saving cache.
Post job cleanup.
[command]/usr/bin/git version
git version 2.56.1
Temporarily overriding HOME='/home/runner/work/_temp/80ba94e2-ecff-4da9-ac15-95c04d541f10' before making global git config changes
Adding repository directory to the temporary git global config as a safe directory
[command]/usr/bin/git config --global --add safe.directory /home/runner/work/OnlyDucks/OnlyDucks
Removing SSH command configuration
[command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
[command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
Removing HTTP extra header
[command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
[command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
Removing includeIf entries pointing to credentials config files
[command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
includeif.gitdir:/home/runner/work/OnlyDucks/OnlyDucks/.git.path
includeif.gitdir:/home/runner/work/OnlyDucks/OnlyDucks/.git/worktrees/*.path
includeif.gitdir:/github/workspace/.git.path
includeif.gitdir:/github/workspace/.git/worktrees/*.path
[command]/usr/bin/git config --local --get-all includeif.gitdir:/home/runner/work/OnlyDucks/OnlyDucks/.git.path
/home/runner/work/_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git config --local --unset includeif.gitdir:/home/runner/work/OnlyDucks/OnlyDucks/.git.path /home/runner/work/_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git config --local --get-all includeif.gitdir:/home/runner/work/OnlyDucks/OnlyDucks/.git/worktrees/*.path
/home/runner/work/_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git config --local --unset includeif.gitdir:/home/runner/work/OnlyDucks/OnlyDucks/.git/worktrees/*.path /home/runner/work/_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git config --local --get-all includeif.gitdir:/github/workspace/.git.path
/github/runner_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git config --local --unset includeif.gitdir:/github/workspace/.git.path /github/runner_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git config --local --get-all includeif.gitdir:/github/workspace/.git/worktrees/*.path
/github/runner_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git config --local --unset includeif.gitdir:/github/workspace/.git/worktrees/*.path /github/runner_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config
[command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
Removing credentials config '/home/runner/work/_temp/git-credentials-22550e17-ee54-4b89-8772-bdc1edce24fd.config'
Print service container logs: d639122d08774ae4b039947611038ee5_postgres16_6cd3bf
##[command]/usr/bin/docker logs --details 525cf3090d93445076a6fc22eceb5b8a929cd39173cf242e6c75e5a8597d08bc
 The files belonging to this database system will be owned by user "postgres".
 initdb: warning: enabling "trust" authentication for local connections
 initdb: hint: You can change this by editing pg_hba.conf or using the option -A, or --auth-local and --auth-host, the next time you run initdb.
 2026-12-03 14:36:49.461 UTC [1] LOG:  starting PostgreSQL 16.16 (Debian 16.16-1.pgdg13+1) on x86_64-pc-linux-gnu, compiled by gcc (Debian 14.2.0-19) 14.2.0, 64-bit
 2026-12-03 14:36:49.461 UTC [1] LOG:  listening on IPv4 address "0.0.0.0", port 5432
 2026-12-03 14:36:49.461 UTC [1] LOG:  listening on IPv6 address "::", port 5432
 2026-12-03 14:36:49.462 UTC [1] LOG:  listening on Unix socket "/var/run/postgresql/.s.PGSQL.5432"
 2026-12-03 14:36:49.464 UTC [63] LOG:  database system was shut down at 2026-12-03 14:36:49 UTC
 2026-12-03 14:36:49.468 UTC [1] LOG:  database system is ready to accept connections
 2026-12-03 14:37:24.504 UTC [94] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:24.504 UTC [94] DETAIL:  Key ("userId")=(cmx7nscny000021b3q0ni8yni) already exists.
 2026-12-03 14:37:24.504 UTC [94] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 2026-12-03 14:37:24.504 UTC [95] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:24.504 UTC [95] DETAIL:  Key ("userId")=(cmx7nscny000021b3q0ni8yni) already exists.
 2026-12-03 14:37:24.504 UTC [95] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 This user must also own the server process.
 2026-12-03 14:37:24.505 UTC [97] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:24.505 UTC [97] DETAIL:  Key ("userId")=(cmx7nscny000021b3q0ni8yni) already exists.
 2026-12-03 14:37:24.505 UTC [97] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 2026-12-03 14:37:24.505 UTC [96] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:24.505 UTC [96] DETAIL:  Key ("userId")=(cmx7nscny000021b3q0ni8yni) already exists.
 2026-12-03 14:37:24.505 UTC [96] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 2026-12-03 14:37:30.902 UTC [110] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:30.902 UTC [110] DETAIL:  Key ("userId")=(cmx7nsho3000021g7amshgjpe) already exists.
 2026-12-03 14:37:30.902 UTC [110] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 2026-12-03 14:37:30.902 UTC [106] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:30.902 UTC [106] DETAIL:  Key ("userId")=(cmx7nsho3000021g7amshgjpe) already exists.
 2026-12-03 14:37:30.902 UTC [106] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 2026-12-03 14:37:30.903 UTC [109] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:30.903 UTC [109] DETAIL:  Key ("userId")=(cmx7nsho3000021g7amshgjpe) already exists.
 2026-12-03 14:37:30.903 UTC [109] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 2026-12-03 14:37:30.904 UTC [108] ERROR:  duplicate key value violates unique constraint "idx_mentor_sessions_user_active"
 2026-12-03 14:37:30.904 UTC [108] DETAIL:  Key ("userId")=(cmx7nsho3000021g7amshgjpe) already exists.
 2026-12-03 14:37:30.904 UTC [108] STATEMENT:  INSERT INTO "public"."MentorSession" ("id","userId","mentorId","status","turnCount","startedAt","createdAt","updatedAt") VALUES ($1,$2,$3,CAST($4::text AS "public"."MentorSessionStatus"),$5,$6,$7,$8) RETURNING "public"."MentorSession"."id"
 
 The database cluster will be initialized with locale "en_US.utf8".
 The default database encoding has accordingly been set to "UTF8".
 The default text search configuration will be set to "english".
 
 Data page checksums are disabled.
 
 fixing permissions on existing directory /var/lib/postgresql/data ... ok
 creating subdirectories ... ok
 selecting dynamic shared memory implementation ... posix
 selecting default max_connections ... 100
 selecting default shared_buffers ... 128MB
 selecting default time zone ... Etc/UTC
 creating configuration files ... ok
 running bootstrap script ... ok
 performing post-bootstrap initialization ... ok
 syncing data to disk ... ok
 
 
 Success. You can now start the database server using:
 
     pg_ctl -D /var/lib/postgresql/data -l logfile start
 
 waiting for server to start....2026-12-03 14:36:49.163 UTC [47] LOG:  starting PostgreSQL 16.16 (Debian 16.16-1.pgdg13+1) on x86_64-pc-linux-gnu, compiled by gcc (Debian 14.2.0-19) 14.2.0, 64-bit
 2026-12-03 14:36:49.164 UTC [47] LOG:  listening on Unix socket "/var/run/postgresql/.s.PGSQL.5432"
 2026-12-03 14:36:49.166 UTC [50] LOG:  database system was shut down at 2026-12-03 14:36:48 UTC
 2026-12-03 14:36:49.169 UTC [47] LOG:  database system is ready to accept connections
  done
 server started
 CREATE DATABASE
 
 
 /usr/local/bin/docker-entrypoint.sh: ignoring /docker-entrypoint-initdb.d/*
 
 waiting for server to shut down...2026-12-03 14:36:49.345 UTC [47] LOG:  received fast shutdown request
 .2026-12-03 14:36:49.345 UTC [47] LOG:  aborting any active transactions
 2026-12-03 14:36:49.347 UTC [47] LOG:  background worker "logical replication launcher" (PID 53) exited with exit code 1
 2026-12-03 14:36:49.347 UTC [48] LOG:  shutting down
 2026-12-03 14:36:49.347 UTC [48] LOG:  checkpoint starting: shutdown immediate
 2026-12-03 14:36:49.418 UTC [48] LOG:  checkpoint complete: wrote 935 buffers (5.7%); 0 WAL file(s) added, 0 removed, 0 recycled; write=0.059 s, sync=0.011 s, total=0.072 s; sync files=301, longest=0.007 s, average=0.001 s; distance=4346 kB, estimate=4346 kB; lsn=0/1943088, redo lsn=0/1943088
 2026-12-03 14:36:49.426 UTC [47] LOG:  database system is shut down
  done
 server stopped
 
 PostgreSQL init process complete; ready for start up.
 
Stop and remove container: d639122d08774ae4b039947611038ee5_postgres16_6cd3bf
##[command]/usr/bin/docker rm --force 525cf3090d93445076a6fc22eceb5b8a929cd39173cf242e6c75e5a8597d08bc
525cf3090d93445076a6fc22eceb5b8a929cd39173cf242e6c75e5a8597d08bc
Remove container network: github_network_7427d5a0f47b4b4ea7e6fcb6495167f4
##[command]/usr/bin/docker network rm github_network_7427d5a0f47b4b4ea7e6fcb6495167f4
github_network_7427d5a0f47b4b4ea7e6fcb6495167f4
Cleaning up orphan processes
##[warning]Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/upload-artifact@v4. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/
