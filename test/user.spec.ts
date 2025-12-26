import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
// import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe('UserController', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  // describe('POST /api/users ', () => {
  //   it('should be rejected if is invalid', async () => {
  //     const response = await request(app.getHttpServer())
  //       .post('/api/users')
  //       .send({
  //         username: '',
  //         password: '',
  //         name: '',
  //       });
  //     expect(response.status).toBe(400);
  //     expect(response.body.errors).toBeDefined();
  //   });
  // });
});
