import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document} from 'mongoose';

export type KafkaMessageDocument = KafkaMessage & Document;

@Schema({timestamps: true})
export class KafkaMessage {
  @Prop({required: true, unique: true})
  messageId!: string;

  @Prop({default: Date.now, expires: 60 * 60 * 24}) // TTL 24h
  createdAt!: Date;
}

export const KafkaMessageSchema = SchemaFactory.createForClass(KafkaMessage);
