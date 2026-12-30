---
title: NestJS optional route parameters, and how to keep Swagger right
description: Why /reports/:id? fails in NestJS 11 and 12, three ways to make a route parameter optional, and what each one does to your Swagger document.
published: 2026-12-31
---

You want one handler to answer both `GET /reports` and `GET /reports/7`. In older NestJS versions you could write `:id?` and move on. In NestJS 11 and 12, on Express, the app doesn't start:

```text
Unexpected ? at index 12: /reports/:id?; visit https://git.new/pathToRegexpError for info
```

There are three ways to write it now. All three answer both addresses, but they give you different Swagger documents, and one of them gives you an invalid one. I fixed that bug in NestJS Swagger, and this article shows what to use until your version has the fix.

I ran every example on NestJS 12.8.0 with `@nestjs/swagger` 12.2.0, and on NestJS 11.2.16 with `@nestjs/swagger` 11.4.8. The results were the same on both.

## Why the question mark stopped working

NestJS 11 moved to Express 5. Express 5 uses a newer version of `path-to-regexp`, the package that reads route paths, and that version no longer accepts `?` after a parameter. Optional parts go in braces instead.

## Option 1: braces

```ts
@Get('reports{/:id}')
find(@Param('id') id?: string) {
  return id ? `report ${id}` : 'all reports';
}
```

The braces include the slash, so both `/reports` and `/reports/7` work.

The catch is in Swagger. The document lists only `/reports/{id}`, with `id` as required. Nobody who reads your docs can see that `/reports` exists. If you generate a client from the document, the client won't have it either.

## Option 2: a list of paths

```ts
@Get(['reports/:id', 'reports'])
find(@Param('id') id?: string) {
  return id ? `report ${id}` : 'all reports';
}
```

Now Swagger lists both addresses, which is what you want. But look at what it says about `/reports`:

```json
"/reports": {
  "get": {
    "parameters": [
      { "name": "id", "required": true, "in": "path", "schema": { "type": "string" } }
    ]
  }
}
```

It asks for an `id` in a path that has no place for one. That is invalid OpenAPI, and a validator such as Redocly CLI says so:

```text
Path parameter `id` is not used in the path `/reports`.
```

## Don't fix it with required: false

It is tempting to mark the parameter as optional:

```ts
@ApiParam({ name: 'id', required: false })
```

It makes things worse. In OpenAPI, a path parameter is always required, so now you have two errors:

```text
A path parameter must have `required: true`.
Path parameter `id` is not used in the path `/reports`.
```

OpenAPI has no optional path parameter. An address with the parameter and an address without it are two paths, and each needs its own entry.

## Option 3: two handlers

```ts
@Controller('reports')
export class ReportsController {
  @Get()
  findAll() {
    return 'all reports';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `report ${id}`;
  }
}
```

This is what I would use by default. The Swagger document is valid on every version I tried, `id` is a plain `string` instead of `string | undefined`, and each handler can have its own description and response type. A list and a single report usually return different things anyway.

## Where the bug was

When a handler has several paths, NestJS Swagger makes one entry for each path. It collected the parameters once, for the handler, and copied all of them to every entry. So `/reports` got the `id` that belongs to `/reports/:id`.

The fix checks each path parameter against the path it is about to be written on:

- If the path contains it, keep it.
- If only another path of the same handler contains it, leave it out.
- If no path contains it, keep it as before, so that existing documents don't change.

It also covers controllers with several paths, such as `@Controller(['teams/:teamId/users', 'users'])`, and `@All()`. My [pull request](https://github.com/nestjs/swagger/pull/4421) was merged on December 28, 2026. The newest release when I wrote this, 12.2.0, came out before that, so look for a later one.

## Until you have the fix

If you want to keep the list of paths, clean the document before you serve it:

```ts
import type { OpenAPIObject } from '@nestjs/swagger';

export function dropUnusedPathParams(document: OpenAPIObject) {
  for (const [path, item] of Object.entries(document.paths)) {
    for (const operation of Object.values(item)) {
      if (!Array.isArray(operation?.parameters)) continue;
      operation.parameters = operation.parameters.filter(
        (param: { in?: string; name?: string }) =>
          param.in !== 'path' || path.includes(`{${param.name}}`),
      );
    }
  }
  return document;
}
```

Call it between `createDocument` and `setup`:

```ts
const document = dropUnusedPathParams(SwaggerModule.createDocument(app, config));
SwaggerModule.setup('api', app, document);
```

After this, `/reports` has no parameters, `/reports/{id}` still has its `id`, and Redocly CLI finds no errors. When you move to a version with the fix, delete the function.

## Check your own document

You can find this kind of mistake in any API, not only in NestJS. Save the document as a file and run:

```text
npx @redocly/cli lint --extends=spec openapi.json
```

It takes a few seconds, and it is worth adding to your build if other people generate clients from your API.

## Which one to pick

- **Two handlers** when the two addresses return different things, or when you aren't sure.
- **A list of paths** when it really is one handler, with the clean-up function until you have the fix.
- **Braces** when the route isn't in your public docs.
