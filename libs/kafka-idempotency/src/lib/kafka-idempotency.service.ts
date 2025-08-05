import {Injectable} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import {Model} from 'mongoose';
import {KafkaMessage, KafkaMessageDocument} from "./kafka-message.schema";

@Injectable()
export class KafkaIdempotencyService {
  constructor(
    @InjectModel(KafkaMessage.name)
    private readonly messageModel: Model<KafkaMessageDocument>,
  ) {
  }

  async isDuplicate(messageId: string): Promise<boolean> {
    const exists = await this.messageModel.findOne({messageId}).lean();
    return !!exists;
  }

  async markAsConsumed(messageId: string): Promise<void> {
    await this.messageModel.create({messageId});
  }
}
