import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import * as express from "express";
import * as session from "express-session";
import { AppModule } from "./app.module";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle("Job-Portal-Apis")
    .setDescription("Job-Portal Backend")
    .setVersion("1.0")
    .addBearerAuth(
      { type: "http", scheme: "bearer", bearerFormat: "Authorization" },
      "Authorization"
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("apis", app, document);

  app.enableCors();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(
    session({
      secret: process.env.SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
    })
  );

  app.enableCors({ origin: "*", credentials: true });

  const apiValidationPipes: ValidationPipe = new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
    transformOptions: { enableImplicitConversion: true },
  });

  app.useGlobalPipes(apiValidationPipes);

  await app.listen(process.env.PORT || 3030);
}
bootstrap();
