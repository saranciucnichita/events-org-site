import { NestFactory } from "@nestjs/core";
import { NestNodeApplication, NodeAdapter } from "@nestjs/platform-node";
import { AppModule } from "./app.module.js";
import { ValidationPipe } from "@nestjs/common/pipes/validation.pipe.js";
import { OpenAPIObject, SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter(),
  );
  app.useSecurityHeaders();
  app.enableCsrfProtection();
  app.enableCors({
    origin: "http://localhost:3000", // Next.js
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle("Event database")
    .setDescription("The event company API description")
    .setVersion("1.0")
    .addTag("EVENT")
    .build();
  const document: OpenAPIObject = SwaggerModule.createDocument(app, config);

  if (document.paths) {
    for (const pathItem of Object.values(document.paths)) {
      if (!pathItem) continue;

      const item = pathItem as Record<string, any>;
      for (const method of ["post", "put", "patch"] as const) {
        const operation = item[method];
        if (operation && !operation.requestBody) {
          operation.requestBody = {
            required: true,
            content: {
              "application/json": {
                schema: { type: "object", additionalProperties: true },
              },
            },
          };
        }
      }
    }
  }

  SwaggerModule.setup("api", app, document);

  await app.listen(process.env.PORT ?? 4000);
}
await bootstrap();
