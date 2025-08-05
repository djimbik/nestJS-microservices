import {Injectable} from "@nestjs/common";
import {InjectModel} from "@nestjs/mongoose";
import {
  Notification,
  NotificationDocument,
} from '@notification/database'
import {Model} from "mongoose";

@Injectable()
export class NotificationService {
  constructor(
    @InjectModel(Notification.name)
    private readonly model: Model<NotificationDocument>,
  ) {
  }

  async create(userId: string, message: string): Promise<Notification> {
    return this.model.create({userId, message})
  }

  async findAllByUserId(userId: string): Promise<Notification[]> {
    return this.model.find({userId}).sort({ createdAt: -1 }).exec()
  }
}
