import { jest } from '@jest/globals'

export function createInsertMock(): {
  values: () => {
    execute: () => Promise<void>
  }
} {
  return {
    values: jest.fn(() => ({
      execute: jest.fn(() => Promise.resolve()),
    })),
  }
}

export function createSelectUserMock(user: Record<string, any> | undefined): {
  selectAll: () => {
    where: () => {
      executeTakeFirst: () => Promise<typeof user>
    }
  }
} {
  return {
    selectAll: jest.fn(() => ({
      where: jest.fn(() => ({
        executeTakeFirst: jest.fn(() => Promise.resolve(user)),
      })),
    })),
  }
}
