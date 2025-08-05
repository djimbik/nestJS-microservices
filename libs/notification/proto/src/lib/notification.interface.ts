export interface GetNotificationsRequest {
  userId: string
}

export interface Notification {
  userId: string
  message: string
  createdAt: string
  read: boolean
}

export interface GetNotificationsResponse {
  notifications: Notification[]
}

export interface INotificationService {
  GetNotifications(request: GetNotificationsRequest): Promise<GetNotificationsResponse>
}
