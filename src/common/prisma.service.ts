import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
// import { PrismaClient } from "generated/prisma/client";
import { PrismaClient } from 'generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

// export class PrismaService extends PrismaClient implements OnModuleInit {
//     constructor(@Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger){
//         const adapter = new PrismaMariaDb({
//             host: "localhost",
//             port: 3306,
//             user: 'root',
//             password: '',
//             connectionLimit: 5,
//             database: "belajar_nestjs_restful_api"
//         })
//         super({
//             adapter,
//             log: [
//                 {
//                     emit: "event",
//                     level: "info",
//                 },
//                 {
//                     emit: "event",
//                     level: "warn",
//                 },
//                 {
//                     emit: "event",
//                     level: "error",
//                 },
//                 {
//                     emit: "event",
//                     level: "query",
//                 }
//             ]
//         });
//     }
//     onModuleInit() {
//         this.$on('info', ((e) => {

//         }))
//         this.$on<never>('info', (e) => {
//             this.logger.info(e);
//         });
//         this.$on('warn', (e) => {
//             this.logger.warn(e);
//         });
//         this.$on('error', (e) => {
//             this.logger.error(e);
//         });
//         this.$on('query', (e) => {
//             this.logger.info(e);
//         });
//     }
// }

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {
    const adapter = new PrismaMariaDb({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: '',
      connectionLimit: 5,
      database: 'belajar_nestjs_restful_api',
    });
    super({
      // adapter,
      // adapter,
      adapter,
      log: [
        {
          emit: 'event',
          level: 'info',
        },
        {
          emit: 'event',
          level: 'warn',
        },
        {
          emit: 'event',
          level: 'error',
        },
        {
          emit: 'event',
          level: 'query',
        },
      ],
    });
  }
  onModuleInit() {
    // this.$on('query', (e) => {
    //     console.log('Query: ' + e.query);
    //     console.log('Duration: ' + e.duration + 'ms');
    // });
    this.$on('info' as never, (e) => {
      this.logger.info(e);
    });
    this.$on('warn' as never, (e) => {
      this.logger.warn(e);
    });
    this.$on('error' as never, (e) => {
      this.logger.error(e);
    });
    this.$on('query' as never, (e) => {
      this.logger.info(e);
    });
  }
}
