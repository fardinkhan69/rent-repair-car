import { and, asc, desc, eq, gte, ilike, lte, or, sql, count } from "drizzle-orm";

import { getDb } from "../../db";
import { cars, carImages } from "../../db/schema";
import type { CreateCarInput, UpdateCarInput } from "./car.validation";

/* ────────────────────────────── Types ──────────────────────────── */

export interface CarRecord {
  id: string;
  ownerUserId: string;
  title: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  transmission: string;
  fuelType: string;
  seatCount: number;
  locationDivision: string;
  locationDistrict: string;
  locationArea: string;
  dailyRate: string;
  description: string | null;
  isActive: boolean;
  imageUrls: string[];
  createdAt: Date;
}

export interface CarFilters {
  brand?: string;
  transmission?: string;
  fuelType?: string;
  minPrice?: number;
  maxPrice?: number;
  seats?: number;
  search?: string;
  sortBy?: "price_asc" | "price_desc" | "newest" | "oldest";
  page?: number;
  limit?: number;
}

export interface PaginatedCars {
  cars: CarRecord[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/* ──────────────────────── Helper: build WHERE ─────────────────── */

function buildWhereConditions(filters: CarFilters) {
  const conditions = [eq(cars.isActive, true)];

  if (filters.brand) {
    conditions.push(ilike(cars.brand, filters.brand));
  }

  if (filters.transmission) {
    conditions.push(ilike(cars.transmission, filters.transmission));
  }

  if (filters.fuelType) {
    conditions.push(ilike(cars.fuelType, filters.fuelType));
  }

  if (filters.minPrice !== undefined) {
    conditions.push(gte(cars.dailyRate, String(filters.minPrice)));
  }

  if (filters.maxPrice !== undefined) {
    conditions.push(lte(cars.dailyRate, String(filters.maxPrice)));
  }

  if (filters.seats !== undefined) {
    conditions.push(gte(cars.seatCount, filters.seats));
  }

  if (filters.search) {
    const term = `%${filters.search}%`;
    conditions.push(
      or(
        ilike(cars.title, term),
        ilike(cars.brand, term),
        ilike(cars.model, term),
      )!,
    );
  }

  return and(...conditions);
}

/* ──────────────────────── Helper: ordering ───────────────────── */

function buildOrderBy(sortBy?: string) {
  switch (sortBy) {
    case "price_asc":
      return asc(cars.dailyRate);
    case "price_desc":
      return desc(cars.dailyRate);
    case "oldest":
      return asc(cars.createdAt);
    case "newest":
    default:
      return desc(cars.createdAt);
  }
}

/* ─────────────────────── Repository class ───────────────────── */

export class CarRepository {
  private get db() {
    return getDb();
  }

  /**
   * List cars with optional filters + pagination.
   * Images are fetched in a second query and merged to avoid
   * row-multiplication from a lateral left join.
   */
  async findAll(filters: CarFilters = {}): Promise<PaginatedCars> {
    const page = Math.max(1, filters.page ?? 1);
    const limit = Math.min(50, Math.max(1, filters.limit ?? 12));
    const offset = (page - 1) * limit;
    const where = buildWhereConditions(filters);
    const orderBy = buildOrderBy(filters.sortBy);

    // Count + rows in parallel
    const [totalResult, rows] = await Promise.all([
      this.db.select({ value: count() }).from(cars).where(where),
      this.db
        .select()
        .from(cars)
        .where(where)
        .orderBy(orderBy)
        .limit(limit)
        .offset(offset),
    ]);

    const total = totalResult[0]?.value ?? 0;

    if (rows.length === 0) {
      return { cars: [], total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    // Fetch images for returned car IDs
    const carIds = rows.map((r) => r.id);
    const images = await this.db
      .select()
      .from(carImages)
      .where(
        sql`${carImages.carId} IN (${sql.join(
          carIds.map((id) => sql`${id}`),
          sql`, `,
        )})`,
      )
      .orderBy(asc(carImages.sortOrder));

    const imageMap = new Map<string, string[]>();
    for (const img of images) {
      const existing = imageMap.get(img.carId) ?? [];
      existing.push(img.fileUrl);
      imageMap.set(img.carId, existing);
    }

    const carRecords: CarRecord[] = rows.map((row) => ({
      id: row.id,
      ownerUserId: row.ownerUserId,
      title: row.title,
      slug: row.slug,
      brand: row.brand,
      model: row.model,
      year: row.year,
      transmission: row.transmission,
      fuelType: row.fuelType,
      seatCount: row.seatCount,
      locationDivision: row.locationDivision,
      locationDistrict: row.locationDistrict,
      locationArea: row.locationArea,
      dailyRate: row.dailyRate,
      description: row.description,
      isActive: row.isActive,
      imageUrls: imageMap.get(row.id) ?? [],
      createdAt: row.createdAt,
    }));

    return {
      cars: carRecords,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(carId: string): Promise<CarRecord | null> {
    const row = await this.db
      .select()
      .from(cars)
      .where(and(eq(cars.id, carId), eq(cars.isActive, true)))
      .limit(1)
      .then((r) => r[0] ?? null);

    if (!row) return null;

    const images = await this.db
      .select()
      .from(carImages)
      .where(eq(carImages.carId, carId))
      .orderBy(asc(carImages.sortOrder));

    return {
      id: row.id,
      ownerUserId: row.ownerUserId,
      title: row.title,
      slug: row.slug,
      brand: row.brand,
      model: row.model,
      year: row.year,
      transmission: row.transmission,
      fuelType: row.fuelType,
      seatCount: row.seatCount,
      locationDivision: row.locationDivision,
      locationDistrict: row.locationDistrict,
      locationArea: row.locationArea,
      dailyRate: row.dailyRate,
      description: row.description,
      isActive: row.isActive,
      imageUrls: images.map((i) => i.fileUrl),
      createdAt: row.createdAt,
    };
  }

  async create(ownerUserId: string, input: CreateCarInput): Promise<CarRecord> {
    const slug = `${input.brand}-${input.model}-${Date.now()}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const [row] = await this.db
      .insert(cars)
      .values({
        ownerUserId,
        title: input.title,
        slug,
        brand: input.brand,
        model: input.model,
        year: input.year,
        transmission: input.transmission,
        fuelType: input.fuelType,
        seatCount: input.seatCount,
        locationDivision: input.locationDivision,
        locationDistrict: input.locationDistrict,
        locationArea: input.locationArea,
        dailyRate: String(input.dailyRate),
        description: input.description ?? null,
      })
      .returning();

    return {
      id: row.id,
      ownerUserId: row.ownerUserId,
      title: row.title,
      slug: row.slug,
      brand: row.brand,
      model: row.model,
      year: row.year,
      transmission: row.transmission,
      fuelType: row.fuelType,
      seatCount: row.seatCount,
      locationDivision: row.locationDivision,
      locationDistrict: row.locationDistrict,
      locationArea: row.locationArea,
      dailyRate: row.dailyRate,
      description: row.description,
      isActive: row.isActive,
      imageUrls: [],
      createdAt: row.createdAt,
    };
  }

  async update(carId: string, input: UpdateCarInput): Promise<CarRecord | null> {
    const values: Record<string, unknown> = { updatedAt: new Date() };

    if (input.title !== undefined) values.title = input.title;
    if (input.brand !== undefined) values.brand = input.brand;
    if (input.model !== undefined) values.model = input.model;
    if (input.year !== undefined) values.year = input.year;
    if (input.transmission !== undefined) values.transmission = input.transmission;
    if (input.fuelType !== undefined) values.fuelType = input.fuelType;
    if (input.seatCount !== undefined) values.seatCount = input.seatCount;
    if (input.locationDivision !== undefined) values.locationDivision = input.locationDivision;
    if (input.locationDistrict !== undefined) values.locationDistrict = input.locationDistrict;
    if (input.locationArea !== undefined) values.locationArea = input.locationArea;
    if (input.dailyRate !== undefined) values.dailyRate = String(input.dailyRate);
    if (input.description !== undefined) values.description = input.description;
    if (input.isActive !== undefined) values.isActive = input.isActive;

    const [row] = await this.db
      .update(cars)
      .set(values)
      .where(eq(cars.id, carId))
      .returning();

    if (!row) return null;

    const images = await this.db
      .select()
      .from(carImages)
      .where(eq(carImages.carId, carId))
      .orderBy(asc(carImages.sortOrder));

    return {
      id: row.id,
      ownerUserId: row.ownerUserId,
      title: row.title,
      slug: row.slug,
      brand: row.brand,
      model: row.model,
      year: row.year,
      transmission: row.transmission,
      fuelType: row.fuelType,
      seatCount: row.seatCount,
      locationDivision: row.locationDivision,
      locationDistrict: row.locationDistrict,
      locationArea: row.locationArea,
      dailyRate: row.dailyRate,
      description: row.description,
      isActive: row.isActive,
      imageUrls: images.map((i) => i.fileUrl),
      createdAt: row.createdAt,
    };
  }

  async deactivate(carId: string): Promise<CarRecord | null> {
    const [row] = await this.db
      .update(cars)
      .set({ isActive: false, updatedAt: new Date() })
      .where(eq(cars.id, carId))
      .returning();

    if (!row) return null;

    return {
      id: row.id,
      ownerUserId: row.ownerUserId,
      title: row.title,
      slug: row.slug,
      brand: row.brand,
      model: row.model,
      year: row.year,
      transmission: row.transmission,
      fuelType: row.fuelType,
      seatCount: row.seatCount,
      locationDivision: row.locationDivision,
      locationDistrict: row.locationDistrict,
      locationArea: row.locationArea,
      dailyRate: row.dailyRate,
      description: row.description,
      isActive: row.isActive,
      imageUrls: [],
      createdAt: row.createdAt,
    };
  }

  async addImages(carId: string, fileUrls: string[]): Promise<{ carId: string; imageUrls: string[] }> {
    if (fileUrls.length === 0) return { carId, imageUrls: [] };

    // Get the max existing sortOrder
    const existing = await this.db
      .select({ maxSort: sql<number>`COALESCE(MAX(${carImages.sortOrder}), -1)` })
      .from(carImages)
      .where(eq(carImages.carId, carId));

    let nextSort = (existing[0]?.maxSort ?? -1) + 1;

    const insertValues = fileUrls.map((url) => ({
      carId,
      fileUrl: url,
      sortOrder: nextSort++,
    }));

    await this.db.insert(carImages).values(insertValues);

    // Return all images for this car
    const allImages = await this.db
      .select()
      .from(carImages)
      .where(eq(carImages.carId, carId))
      .orderBy(asc(carImages.sortOrder));

    return { carId, imageUrls: allImages.map((i) => i.fileUrl) };
  }

  /**
   * Get distinct brands for filter options.
   */
  async getDistinctBrands(): Promise<string[]> {
    const rows = await this.db
      .selectDistinct({ brand: cars.brand })
      .from(cars)
      .where(eq(cars.isActive, true))
      .orderBy(asc(cars.brand));

    return rows.map((r) => r.brand);
  }
}

export const carRepository = new CarRepository();
