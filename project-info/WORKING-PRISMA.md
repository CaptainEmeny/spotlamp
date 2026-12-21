
## Creating The Database:

When working with the database, the schema should already be set. This means that you don't need to push any changes, and instead only generate the necessary functions to access the database.
```
npm install
npx prisma generate
```

If you made a change to the schema.table (like add new info, constraints):
```
npx prisma db pull
npx prisma generate
```


## What Each Does

### Push
```
npx prisma db push
```
Pushes any changes made to the **schema.sql** onto the prisma.schema file.


### Generate
```
npx prisma generate
```
Generates Typescript files for intellisense and proper type handling.