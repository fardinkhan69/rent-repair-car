import { eq } from 'drizzle-orm';

import { getDb, users, userRoles } from '../../db';
import { AppError } from '../../lib/errors';
import type { UpdateMeInput} from './user.validation';

export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  imageUrl: string | null;
}

export interface UserRoleRecord {
  role: 'USER' | 'DRIVER' | 'CAR_OWNER' | 'REPAIR_SHOP' | 'ADMIN';
}

/**
 * Repository responsible for all user-related database operations.
 */
export class UserRepository {
  private get db() {
    return getDb();
  }

  async findById(userId: string): Promise<UserProfile | null> {
    const [row] = await this.db
      .select({ id: users.id, name: users.name, email: users.email, imageUrl: users.imageUrl })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!row) return null;
    return { ...row, phone: null };
  }

  async update(userId: string, input: UpdateMeInput): Promise<UserProfile | null> {
    const setFields: Record<string, unknown> = {};
    if (input.name !== undefined) setFields.name = input.name;
    if (input.imageUrl !== undefined) setFields.imageUrl = input.imageUrl;

    if (Object.keys(setFields).length === 0) {
      return this.findById(userId);
    }

    const [row] = await this.db
      .update(users)
      .set(setFields)
      .where(eq(users.id, userId))
      .returning({ id: users.id, name: users.name, email: users.email, imageUrl: users.imageUrl });

    if (!row) return null;
    return { ...row, phone: input.phone ?? null };
  }

  async listRoles(userId: string): Promise<UserRoleRecord[]> {
    const rows = await this.db
      .select({ role: userRoles.role })
      .from(userRoles)
      .where(eq(userRoles.userId, userId));

    return rows as UserRoleRecord[];
  }

  async addRole(
    userId: string,
    role: 'USER' | 'DRIVER' | 'CAR_OWNER' | 'REPAIR_SHOP' | 'ADMIN',
  ): Promise<UserRoleRecord> {
    // Check if role already exists
    const existing = await this.db
      .select({ role: userRoles.role })
      .from(userRoles)
      .where(eq(userRoles.userId, userId));

    if (existing.some((r) => r.role === role)) {
      return { role };
    }

    await this.db.insert(userRoles).values({ userId, role });
    return { role };
  }
}

export const userRepository = new UserRepository();
