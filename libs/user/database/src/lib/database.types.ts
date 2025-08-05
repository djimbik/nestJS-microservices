export interface UserTable {
  id: string
  email: string
  password_hash: string
  name: string
  created_at: Date
}

export interface Database {
  users: UserTable
}
