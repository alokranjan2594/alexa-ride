import { Module } from '@nestjs/common';
import { PartnersModule } from '../partners/partners.module.js';
import { FleetController } from './fleet.controller.js';

@Module({ imports: [PartnersModule], controllers: [FleetController] })
export class FleetModule {}
