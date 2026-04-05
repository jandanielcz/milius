Milius - TODO App
=================

Assessment coding exercise. There are plenty issues unsolved (sync to sever, direct access to change page, nicer API errors,
validation, generated API docs, production build...).

## How to run

Go to monorepo root directory in terminal.

1. Edit `compose.yaml` and put some DB password there
2. Copy `be/.env` to `be/.env.local` and put same password to `DATABASE_URL` variable
3. run `docker compose up -d`
4. run migrations `docker compose exec -T api php bin/console doctrine:migrations:migrate --no-interaction`
5. go to `fe` directory by `cd fe`
   1. install dependencies `npm install`
   2. and run `npm run dev`
6. Then you can access URL provided in terminal 

## Key design choices explained

### Architecture and BE

- Symfony: task was balanced more towards front-end, so there was not much time for API, and because database was requirement,
  something with migrations solved sounded good.
- I have tried not to stay on DB / API side for too long, so not many changes done on top of basic symfony app.
- Auto-increment IDs changed to UUIDs I do consider them better default
- I needed to have some datetime to sort by, so that tasks are not shuffling on reload - did not use Timestampable or something,
  to not spend more time on adding dependency
- I have decided to skip authentication and authorization totally to have time for front-end

### FE

- I am using vuejs, because it was suggested in assessment description, I have started with basic vuejs app from builder
  (router, pinia)
- I have separated app into components (not too granular too soon - for example buttons on Note)
- I did separate Create/Edit form to its component too late, that was not clever of me :D
- I did choose to create my own styles - to make it more fun for me, not to optimize

# Other

- You can check `notes/ai-usage.md` to check how specifically I have used Claude Code for this assessment. I did want to 
  refresh my knowledge of vuejs, so I choose not to use it too much and BE was done by `make:entity` and similar anyway. 
