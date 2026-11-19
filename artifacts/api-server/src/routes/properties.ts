import { timingSafeEqual } from "node:crypto";
import { Router, type IRouter, type Request, type Response } from "express";
import { asc, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { db, propertiesTable } from "@workspace/db";
import { logger } from "../lib/logger";

const router: IRouter = Router();
const propertyIdSchema = z.coerce.number().int().positive();
const propertySchema = z.object({
  title: z.string().trim().min(1).max(191),
  location: z.string().trim().min(1).max(191),
  category: z.enum(["Residences", "Apartments", "Commercial", "Mixed-use"]),
  status: z.enum(["Available", "Completed", "Coming soon"]),
  description: z.string().trim().min(1).max(5000),
  imageUrl: z.string().url().nullable(),
  units: z.number().int().min(0).max(999999),
  floors: z.number().int().min(0).max(999999),
  price: z.string().trim().max(128).nullable(),
});

function isAuthorized(req: Request): boolean {
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const suppliedCredentials = req.get("authorization")?.match(/^Basic\s+([A-Za-z0-9+/]+={0,2})$/i)?.[1];
  if (!expectedUsername || !expectedPassword || !suppliedCredentials) return false;

  const expected = Buffer.from(`${expectedUsername}:${expectedPassword}`);
  const supplied = Buffer.from(suppliedCredentials, "base64").toString("utf8");
  const suppliedBytes = Buffer.from(supplied);
  return expected.length === suppliedBytes.length && timingSafeEqual(expected, suppliedBytes);
}

router.get("/properties", async (_req, res) => {
  try {
    const properties = await db
      .select()
      .from(propertiesTable)
      .orderBy(desc(propertiesTable.createdAt));
    res.json(properties);
  } catch (error) {
    databaseError(res, error, "load");
  }
});

router.get("/properties/:id", async (req, res) => {
  const id = propertyIdSchema.safeParse(req.params.id);
  if (!id.success) {
    res.status(400).json({ message: "A valid property ID is required." });
    return;
  }

  try {
    const [property] = await db
      .select()
      .from(propertiesTable)
      .where(eq(propertiesTable.id, id.data))
      .limit(1);
    if (!property) {
      res.status(404).json({ message: "Property not found." });
      return;
    }
    res.json(property);
  } catch (error) {
    databaseError(res, error, "load");
  }
});

router.use("/admin/properties", (req, res, next) => {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
    res.status(503).json({ message: "Admin access is not configured on the server." });
    return;
  }
  if (!isAuthorized(req)) {
    res.status(401).json({ message: "A valid admin username and password are required." });
    return;
  }
  next();
});

function invalidInput(res: Response, error: z.ZodError) {
  res.status(400).json({
    message: "Please correct the property details and try again.",
    errors: error.flatten().fieldErrors,
  });
}

function databaseError(res: Response, error: unknown, action: "load" | "create" | "update" | "delete") {
  logger.error({ err: error }, `Unable to ${action} property data`);
  const pastTense = { load: "loaded", create: "created", update: "updated", delete: "deleted" }[action];
  res.status(500).json({ message: `The property data could not be ${pastTense}. Please try again.` });
}

router.get("/admin/properties", async (_req, res) => {
  try {
    const properties = await db
      .select()
      .from(propertiesTable)
      .orderBy(asc(propertiesTable.createdAt));
    res.json(properties);
  } catch (error) {
    databaseError(res, error, "load");
  }
});

router.get("/admin/properties/:id", async (req, res) => {
  const id = propertyIdSchema.safeParse(req.params.id);
  if (!id.success) {
    res.status(400).json({ message: "A valid property ID is required." });
    return;
  }

  try {
    const [property] = await db
      .select()
      .from(propertiesTable)
      .where(eq(propertiesTable.id, id.data))
      .limit(1);
    if (!property) {
      res.status(404).json({ message: "Property not found." });
      return;
    }
    res.json(property);
  } catch (error) {
    databaseError(res, error, "load");
  }
});

router.post("/admin/properties", async (req, res) => {
  const parsed = propertySchema.safeParse(req.body);
  if (!parsed.success) {
    invalidInput(res, parsed.error);
    return;
  }

  try {
    const result = await db.insert(propertiesTable).values(parsed.data);
    const propertyId = Number(result[0].insertId);
    const [property] = await db
      .select()
      .from(propertiesTable)
      .where(eq(propertiesTable.id, propertyId))
      .limit(1);
    res.status(201).json(property);
  } catch (error) {
    databaseError(res, error, "create");
  }
});

router.put("/admin/properties/:id", async (req, res) => {
  const id = propertyIdSchema.safeParse(req.params.id);
  const parsed = propertySchema.safeParse(req.body);
  if (!id.success) {
    res.status(400).json({ message: "A valid property ID is required." });
    return;
  }
  if (!parsed.success) {
    invalidInput(res, parsed.error);
    return;
  }

  try {
    await db
      .update(propertiesTable)
      .set(parsed.data)
      .where(eq(propertiesTable.id, id.data));
    const [property] = await db
      .select()
      .from(propertiesTable)
      .where(eq(propertiesTable.id, id.data))
      .limit(1);
    if (!property) {
      res.status(404).json({ message: "Property not found." });
      return;
    }
    res.json(property);
  } catch (error) {
    databaseError(res, error, "update");
  }
});

router.delete("/admin/properties/:id", async (req, res) => {
  const id = propertyIdSchema.safeParse(req.params.id);
  if (!id.success) {
    res.status(400).json({ message: "A valid property ID is required." });
    return;
  }

  try {
    const result = await db
      .delete(propertiesTable)
      .where(eq(propertiesTable.id, id.data));
    if (result[0].affectedRows === 0) {
      res.status(404).json({ message: "Property not found." });
      return;
    }
    res.status(204).end();
  } catch (error) {
    databaseError(res, error, "delete");
  }
});

export default router;
