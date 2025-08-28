## Create DB
- Create DB called contactdb

## Install All Dependencies
```bash
npm i
```

## Run Migragtion
```bash
npx prisma migrate dev --name init
```

- create new .env file

- Add your DB credential to the .env file and remove the "{{}}"

```bash
DATABASE_URL="postgresql://postgres:{{"YOUR_PASSWORD"}}@localhost:5432/contactdb"
```

## Endpoint List
- /contacts GET (get all contacts)
- /contacts/:id GET (get single contact)
- /contacts DELETE (delete one contact)
- /contacts/:id PUT (update contact)
- /contacts POST (create new contact)


## Running the app

```bash
npm run start:dev
```

## Running Unit Test

```bash
npm run test
```
