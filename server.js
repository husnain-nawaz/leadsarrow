var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// server.ts
import "reflect-metadata";
import { fileURLToPath } from "node:url";

// server/app.ts
import express from "express";
import { readFile as readFile2 } from "node:fs/promises";
import { createServer as createViteServer } from "vite";
import path2 from "path";

// server/auth.ts
import { createHash as createHash3, randomUUID } from "node:crypto";

// src/data/access.js
var DASHBOARD_PERMISSIONS = {
  overview: "View dashboard analytics",
  blog: "Manage blog posts",
  pages: "Manage public pages",
  seo: "Manage public page SEO",
  ingestion: "Import leads"
};
function isDatabaseSuperadmin(user) {
  return Number(user?.isSuperAdmin ?? user?.is_super_admin) === 1;
}
function hasDashboardPermission(user, permission) {
  return Boolean(user && !user.isDeactivated && (isDatabaseSuperadmin(user) || permission && user.dashboardPermissions?.includes(permission)));
}

// server/accessStore.ts
import { createHash } from "node:crypto";

// server/dataSource.ts
import "reflect-metadata";
import { DataSource, QueryFailedError } from "typeorm";
import dotenv from "dotenv";

// server/entities/Lead.ts
import { Entity, PrimaryColumn, Column, Index, CreateDateColumn } from "typeorm";
var Lead = class {
};
__decorateClass([
  PrimaryColumn({ type: "varchar", length: 64 })
], Lead.prototype, "id", 2);
__decorateClass([
  Column({ name: "company_name", type: "varchar", length: 255 })
], Lead.prototype, "companyName", 2);
__decorateClass([
  Column({ type: "varchar", length: 255 })
], Lead.prototype, "domain", 2);
__decorateClass([
  Column({ type: "varchar", length: 128 })
], Lead.prototype, "industry", 2);
__decorateClass([
  Column({ name: "employee_range", type: "varchar", length: 64, default: "51-200" })
], Lead.prototype, "employeeRange", 2);
__decorateClass([
  Column({ name: "employee_count", type: "int", default: 100 })
], Lead.prototype, "employeeCount", 2);
__decorateClass([
  Column({ name: "revenue_range", type: "varchar", length: 64, default: "$10M - $50M" })
], Lead.prototype, "revenueRange", 2);
__decorateClass([
  Column({ name: "annual_revenue_usd", type: "bigint", default: 25e6 })
], Lead.prototype, "annualRevenueUsd", 2);
__decorateClass([
  Column({ type: "varchar", length: 128, default: "United States" })
], Lead.prototype, "country", 2);
__decorateClass([
  Column({ type: "varchar", length: 128, default: "San Francisco, CA" })
], Lead.prototype, "city", 2);
__decorateClass([
  Column({ name: "contact_name", type: "varchar", length: 255 })
], Lead.prototype, "contactName", 2);
__decorateClass([
  Column({ name: "contact_title", type: "varchar", length: 255 })
], Lead.prototype, "contactTitle", 2);
__decorateClass([
  Column({ type: "varchar", length: 64, default: "Director" })
], Lead.prototype, "seniority", 2);
__decorateClass([
  Column({ type: "varchar", length: 128, default: "Sales & Revenue" })
], Lead.prototype, "department", 2);
__decorateClass([
  Column({ name: "contact_email", type: "varchar", length: 255 })
], Lead.prototype, "contactEmail", 2);
__decorateClass([
  Column({ name: "contact_phone", type: "varchar", length: 64, nullable: true })
], Lead.prototype, "contactPhone", 2);
__decorateClass([
  Column({ name: "linkedin_url", type: "varchar", length: 255, nullable: true })
], Lead.prototype, "linkedinUrl", 2);
__decorateClass([
  Column({ name: "verification_status", type: "varchar", length: 32, default: "Verified" })
], Lead.prototype, "verificationStatus", 2);
__decorateClass([
  Column({ name: "funding_stage", type: "varchar", length: 64, default: "Series B" })
], Lead.prototype, "fundingStage", 2);
__decorateClass([
  Column({ name: "tech_stack", type: "json", nullable: true })
], Lead.prototype, "techStack", 2);
__decorateClass([
  Column({ name: "buying_intent_score", type: "int", default: 85 })
], Lead.prototype, "buyingIntentScore", 2);
__decorateClass([
  Column({ name: "founded_year", type: "int", default: 2018 })
], Lead.prototype, "foundedYear", 2);
__decorateClass([
  Column({ name: "has_direct_phone", type: "tinyint", default: 1 })
], Lead.prototype, "hasDirectPhone", 2);
__decorateClass([
  Column({ name: "is_custom", type: "tinyint", default: 0 })
], Lead.prototype, "isCustom", 2);
__decorateClass([
  Column({ name: "is_recent", type: "tinyint", default: 1 })
], Lead.prototype, "isRecent", 2);
__decorateClass([
  Column({ type: "varchar", length: 64, default: "mysql_b2b_database" })
], Lead.prototype, "source", 2);
__decorateClass([
  CreateDateColumn({ name: "created_at" })
], Lead.prototype, "createdAt", 2);
Lead = __decorateClass([
  Entity("leads"),
  Index("idx_domain", ["domain"]),
  Index("idx_email", ["contactEmail"]),
  Index("idx_industry", ["industry"]),
  Index("idx_country", ["country"]),
  Index("idx_score", ["buyingIntentScore"]),
  Index("idx_custom", ["isCustom"]),
  Index("idx_recent", ["isRecent"]),
  Index("idx_seniority", ["seniority"]),
  Index("idx_rev_range", ["revenueRange"]),
  Index("idx_ind_score", ["industry", "buyingIntentScore"]),
  Index("idx_ind_sen_score", ["industry", "seniority", "buyingIntentScore"]),
  Index("idx_company_name", ["companyName"]),
  Index("idx_emp_count", ["employeeCount"]),
  Index("idx_ann_rev", ["annualRevenueUsd"]),
  Index("idx_emp_range", ["employeeRange"]),
  Index("idx_department", ["department"]),
  Index("idx_ver_status", ["verificationStatus"]),
  Index("idx_direct_phone", ["hasDirectPhone"])
], Lead);

// server/entities/User.ts
import { Entity as Entity2, PrimaryColumn as PrimaryColumn2, Column as Column2, CreateDateColumn as CreateDateColumn2 } from "typeorm";
var User = class {
};
__decorateClass([
  PrimaryColumn2({ type: "varchar", length: 64 })
], User.prototype, "id", 2);
__decorateClass([
  Column2({ type: "varchar", length: 255 })
], User.prototype, "name", 2);
__decorateClass([
  Column2({ type: "varchar", length: 255, unique: true })
], User.prototype, "email", 2);
__decorateClass([
  Column2({ name: "password_hash", type: "varchar", length: 255, nullable: true })
], User.prototype, "passwordHash", 2);
__decorateClass([
  Column2({ type: "varchar", length: 64, default: "Revenue Operations" })
], User.prototype, "role", 2);
__decorateClass([
  Column2({ name: "is_super_admin", type: "tinyint", default: 0 })
], User.prototype, "isSuperAdmin", 2);
__decorateClass([
  Column2({ name: "is_deactivated", type: "tinyint", default: 0 })
], User.prototype, "isDeactivated", 2);
__decorateClass([
  Column2({ name: "deactivation_reason", type: "text", nullable: true })
], User.prototype, "deactivationReason", 2);
__decorateClass([
  Column2({ type: "varchar", length: 255, default: "Growth Workspace" })
], User.prototype, "company", 2);
__decorateClass([
  Column2({ type: "varchar", length: 64, default: "Free Starter" })
], User.prototype, "plan", 2);
__decorateClass([
  Column2({ name: "plan_id", type: "varchar", length: 32, default: "free" })
], User.prototype, "planId", 2);
__decorateClass([
  Column2({ name: "credits_remaining", type: "int", default: 100 })
], User.prototype, "creditsRemaining", 2);
__decorateClass([
  Column2({ name: "daily_credits_limit", type: "int", default: 100 })
], User.prototype, "dailyCreditsLimit", 2);
__decorateClass([
  Column2({ name: "credits_used_today", type: "int", default: 0 })
], User.prototype, "creditsUsedToday", 2);
__decorateClass([
  Column2({ name: "total_credits_used", type: "int", default: 0 })
], User.prototype, "totalCreditsUsed", 2);
__decorateClass([
  Column2({ name: "payment_status", type: "varchar", length: 32, default: "free" })
], User.prototype, "paymentStatus", 2);
__decorateClass([
  Column2({ name: "amount_paid", type: "decimal", precision: 10, scale: 2, default: 0 })
], User.prototype, "amountPaid", 2);
__decorateClass([
  Column2({ name: "total_paid", type: "decimal", precision: 10, scale: 2, default: 0 })
], User.prototype, "totalPaid", 2);
__decorateClass([
  Column2({ name: "auth_provider", type: "varchar", length: 32, default: "jwt" })
], User.prototype, "authProvider", 2);
__decorateClass([
  Column2({ name: "photo_url", type: "text", nullable: true })
], User.prototype, "photoUrl", 2);
__decorateClass([
  Column2({ name: "photo_updated_at", type: "datetime", nullable: true })
], User.prototype, "photoUpdatedAt", 2);
__decorateClass([
  Column2({ name: "photo_updates_count", type: "int", default: 0 })
], User.prototype, "photoUpdatesCount", 2);
__decorateClass([
  Column2({ name: "photo_updates_year", type: "int", default: 0 })
], User.prototype, "photoUpdatesYear", 2);
__decorateClass([
  Column2({ name: "last_login_at", type: "datetime", default: () => "CURRENT_TIMESTAMP" })
], User.prototype, "lastLoginAt", 2);
__decorateClass([
  Column2({ name: "last_credit_reset_at", type: "datetime", nullable: true })
], User.prototype, "lastCreditResetAt", 2);
__decorateClass([
  CreateDateColumn2({ name: "created_at" })
], User.prototype, "createdAt", 2);
User = __decorateClass([
  Entity2("users")
], User);

// server/entities/UserPurchase.ts
import { Entity as Entity3, PrimaryColumn as PrimaryColumn3, Column as Column3, CreateDateColumn as CreateDateColumn3, Index as Index2 } from "typeorm";
var UserPurchase = class {
};
__decorateClass([
  PrimaryColumn3({ type: "varchar", length: 64 })
], UserPurchase.prototype, "id", 2);
__decorateClass([
  Column3({ name: "user_id", type: "varchar", length: 64 })
], UserPurchase.prototype, "userId", 2);
__decorateClass([
  Column3({ name: "invoice_number", type: "varchar", length: 64 })
], UserPurchase.prototype, "invoiceNumber", 2);
__decorateClass([
  CreateDateColumn3({ name: "date" })
], UserPurchase.prototype, "date", 2);
__decorateClass([
  Column3({ name: "plan_name", type: "varchar", length: 128 })
], UserPurchase.prototype, "planName", 2);
__decorateClass([
  Column3({ name: "plan_id", type: "varchar", length: 32 })
], UserPurchase.prototype, "planId", 2);
__decorateClass([
  Column3({ name: "credits_granted", type: "varchar", length: 64 })
], UserPurchase.prototype, "creditsGranted", 2);
__decorateClass([
  Column3({ type: "decimal", precision: 10, scale: 2 })
], UserPurchase.prototype, "amount", 2);
__decorateClass([
  Column3({ type: "varchar", length: 10, default: "USD" })
], UserPurchase.prototype, "currency", 2);
__decorateClass([
  Column3({ type: "varchar", length: 32, default: "Completed" })
], UserPurchase.prototype, "status", 2);
__decorateClass([
  Column3({ name: "payment_method", type: "varchar", length: 128 })
], UserPurchase.prototype, "paymentMethod", 2);
UserPurchase = __decorateClass([
  Entity3("user_purchases"),
  Index2("idx_user_id", ["userId"])
], UserPurchase);

// server/entities/UserLogin.ts
import { Entity as Entity4, PrimaryGeneratedColumn, Column as Column4, CreateDateColumn as CreateDateColumn4, Index as Index3 } from "typeorm";
var UserLogin = class {
};
__decorateClass([
  PrimaryGeneratedColumn()
], UserLogin.prototype, "id", 2);
__decorateClass([
  Column4({ name: "user_id", type: "varchar", length: 64 })
], UserLogin.prototype, "userId", 2);
__decorateClass([
  CreateDateColumn4({ name: "timestamp" })
], UserLogin.prototype, "timestamp", 2);
__decorateClass([
  Column4({ type: "varchar", length: 64, nullable: true })
], UserLogin.prototype, "ip", 2);
__decorateClass([
  Column4({ type: "varchar", length: 128, nullable: true })
], UserLogin.prototype, "location", 2);
__decorateClass([
  Column4({ type: "varchar", length: 128, nullable: true })
], UserLogin.prototype, "device", 2);
UserLogin = __decorateClass([
  Entity4("user_logins"),
  Index3("idx_login_user", ["userId"])
], UserLogin);

// server/entities/SavedList.ts
import {
  Entity as Entity5,
  PrimaryColumn as PrimaryColumn4,
  Column as Column5,
  CreateDateColumn as CreateDateColumn5,
  UpdateDateColumn as UpdateDateColumn2,
  Index as Index4
} from "typeorm";
var SavedList = class {
};
__decorateClass([
  PrimaryColumn4({ type: "varchar", length: 64 })
], SavedList.prototype, "id", 2);
__decorateClass([
  Index4(),
  Column5({ name: "user_id", type: "varchar", length: 64, nullable: true })
], SavedList.prototype, "userId", 2);
__decorateClass([
  Column5({ type: "varchar", length: 255 })
], SavedList.prototype, "name", 2);
__decorateClass([
  Column5({ type: "text", nullable: true })
], SavedList.prototype, "description", 2);
__decorateClass([
  Column5({ name: "lead_ids", type: "json", nullable: true })
], SavedList.prototype, "leadIds", 2);
__decorateClass([
  Column5({ name: "filter_summary", type: "text", nullable: true })
], SavedList.prototype, "filterSummary", 2);
__decorateClass([
  Column5({ name: "lead_count", type: "int", default: 0 })
], SavedList.prototype, "leadCount", 2);
__decorateClass([
  CreateDateColumn5({ name: "created_at", type: "datetime" })
], SavedList.prototype, "createdAt", 2);
__decorateClass([
  UpdateDateColumn2({ name: "updated_at", type: "datetime" })
], SavedList.prototype, "updatedAt", 2);
SavedList = __decorateClass([
  Entity5({ name: "saved_lists" })
], SavedList);

// server/dataSource.ts
dotenv.config();
var AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.MYSQL_HOST_DB4 || (process.env.MYSQL_HOST && process.env.MYSQL_HOST !== "127.0.0.1" && process.env.MYSQL_HOST !== "localhost" ? process.env.MYSQL_HOST : "193.203.184.241"),
  port: Number(process.env.MYSQL_PORT_DB4 || process.env.MYSQL_PORT || 3306),
  username: process.env.MYSQL_USER_MAIN || process.env.MYSQL_USER_DB4 || "u340392193_leadsarrow4",
  password: process.env.MYSQL_PASSWORD_MAIN || process.env.MYSQL_PASSWORD_DB4 || "Player74773/",
  database: process.env.MYSQL_DATABASE_MAIN || process.env.MYSQL_DATABASE_DB4 || "u340392193_leadsarrow4",
  synchronize: false,
  // Schema already exists and indexed
  logging: false,
  entities: [User, UserPurchase, UserLogin, SavedList, Lead],
  extra: {
    connectionLimit: 15,
    waitForConnections: true,
    queueLimit: 0
  }
});
var isInitialized = false;
var PrimaryDataSource = new DataSource({
  type: "mysql",
  host: process.env.MYSQL_HOST_DB1 || (process.env.MYSQL_HOST && process.env.MYSQL_HOST !== "127.0.0.1" && process.env.MYSQL_HOST !== "localhost" ? process.env.MYSQL_HOST : "193.203.184.241"),
  port: Number(process.env.MYSQL_PORT_DB1 || process.env.MYSQL_PORT || 3306),
  username: process.env.MYSQL_USER_DB1 || "u340392193_leadsarrow",
  password: process.env.MYSQL_PASSWORD_DB1 || "Player74773/",
  database: process.env.MYSQL_DATABASE_DB1 || "u340392193_leadsarrow",
  synchronize: false,
  logging: false,
  entities: [Lead],
  extra: {
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
  }
});
var isDb1Initialized = false;
async function getPrimaryDataSource() {
  if (!isDb1Initialized) {
    if (!PrimaryDataSource.isInitialized) {
      try {
        await PrimaryDataSource.initialize();
        console.log("Connected to Cluster Node DB1: u340392193_leadsarrow");
      } catch (e) {
        console.warn("Primary DB1 DataSource not available:", e.message);
        return null;
      }
    }
    isDb1Initialized = true;
  }
  return PrimaryDataSource;
}
var SecondaryDataSource = new DataSource({
  type: "mysql",
  host: process.env.MYSQL_HOST_DB2 || (process.env.MYSQL_HOST && process.env.MYSQL_HOST !== "127.0.0.1" && process.env.MYSQL_HOST !== "localhost" ? process.env.MYSQL_HOST : "193.203.184.241"),
  port: Number(process.env.MYSQL_PORT_DB2 || process.env.MYSQL_PORT || 3306),
  username: process.env.MYSQL_USER_DB2 || "u340392193_leadsarrow2",
  password: process.env.MYSQL_PASSWORD_DB2 || "Player74773/",
  database: process.env.MYSQL_DATABASE_DB2 || "u340392193_leadsarrow2",
  synchronize: false,
  logging: false,
  entities: [Lead],
  extra: {
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
  }
});
var isDb2Initialized = false;
async function getSecondaryDataSource() {
  if (!isDb2Initialized) {
    if (!SecondaryDataSource.isInitialized) {
      try {
        await SecondaryDataSource.initialize();
        console.log("Connected to Sharded Secondary Database: u340392193_leadsarrow2");
      } catch (e) {
        console.warn("Secondary DataSource not available:", e.message);
        return null;
      }
    }
    isDb2Initialized = true;
  }
  return SecondaryDataSource;
}
var TertiaryDataSource = new DataSource({
  type: "mysql",
  host: process.env.MYSQL_HOST_DB3 || (process.env.MYSQL_HOST && process.env.MYSQL_HOST !== "127.0.0.1" && process.env.MYSQL_HOST !== "localhost" ? process.env.MYSQL_HOST : "193.203.184.241"),
  port: Number(process.env.MYSQL_PORT_DB3 || process.env.MYSQL_PORT || 3306),
  username: process.env.MYSQL_USER_DB3 || "u340392193_leadsarrow3",
  password: process.env.MYSQL_PASSWORD_DB3 || "Player74773/",
  database: process.env.MYSQL_DATABASE_DB3 || "u340392193_leadsarrow3",
  synchronize: false,
  logging: false,
  entities: [Lead],
  extra: {
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
  }
});
var isDb3Initialized = false;
async function getTertiaryDataSource() {
  if (!isDb3Initialized) {
    if (!TertiaryDataSource.isInitialized) {
      try {
        await TertiaryDataSource.initialize();
        console.log("Connected to Sharded Tertiary Database: u340392193_leadsarrow3");
      } catch (e) {
        console.warn("Tertiary DataSource not available:", e.message);
        return null;
      }
    }
    isDb3Initialized = true;
  }
  return TertiaryDataSource;
}
async function getLeadsWriteDataSource() {
  const ds4 = await getDataSource();
  if (ds4 && ds4.isInitialized) return ds4;
  throw new Error("Database 4 write cluster node is not available.");
}
async function getLeadsReadDataSource() {
  const ds2 = await getSecondaryDataSource();
  if (ds2 && ds2.isInitialized) return ds2;
  const ds3 = await getTertiaryDataSource();
  if (ds3 && ds3.isInitialized) return ds3;
  const ds1 = await getPrimaryDataSource();
  if (ds1 && ds1.isInitialized) return ds1;
  const ds4 = await getDataSource();
  if (ds4 && ds4.isInitialized) return ds4;
  throw new Error("No lead cluster node is available.");
}
async function getLeadsDataSource() {
  return getLeadsWriteDataSource();
}
async function getDataSource() {
  if (!isInitialized) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log("TypeORM AppDataSource connected to MySQL database: " + (process.env.MYSQL_DATABASE || "B2B_database"));
      try {
        await AppDataSource.query("SET GLOBAL innodb_buffer_pool_size = 536870912");
      } catch (_) {
      }
      try {
        await AppDataSource.query("SET GLOBAL sort_buffer_size = 16777216");
        await AppDataSource.query("SET GLOBAL join_buffer_size = 16777216");
      } catch (_) {
      }
    }
    isInitialized = true;
  }
  return AppDataSource;
}
async function initDatabaseSchema() {
  const ds = await getDataSource();
  await ds.query(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id CHAR(36) NOT NULL PRIMARY KEY,
      slug VARCHAR(120) NOT NULL UNIQUE,
      draft_data JSON NOT NULL,
      published_data JSON NULL,
      revision INT UNSIGNED NOT NULL DEFAULT 1,
      published_at DATETIME NULL,
      deleted_at DATETIME NULL,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX blog_published_at (published_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  const deletedAtColumns = await ds.query("SHOW COLUMNS FROM blog_posts LIKE 'deleted_at'");
  if (deletedAtColumns.length === 0) {
    try {
      await ds.query("ALTER TABLE blog_posts ADD COLUMN deleted_at DATETIME NULL");
    } catch (error) {
      const alreadyMigrated = error instanceof QueryFailedError && "code" in error.driverError && error.driverError.code === "ER_DUP_FIELDNAME";
      if (!alreadyMigrated) throw error;
    }
  }
  await ds.query(`
    CREATE TABLE IF NOT EXISTS dashboard_roles (
      id CHAR(36) NOT NULL PRIMARY KEY,
      name VARCHAR(64) NOT NULL UNIQUE,
      permissions JSON NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  await ds.query(`
    CREATE TABLE IF NOT EXISTS account_roles (
      user_id VARCHAR(64) NOT NULL PRIMARY KEY,
      role_id CHAR(36) NOT NULL,
      FOREIGN KEY (role_id) REFERENCES dashboard_roles (id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  await ds.query(`
    CREATE TABLE IF NOT EXISTS account_dashboard_overrides (
      user_id VARCHAR(64) NOT NULL PRIMARY KEY,
      permissions JSON NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  await ds.query(`
    CREATE TABLE IF NOT EXISTS lead_search_changes (
      lead_id VARCHAR(64) NOT NULL PRIMARY KEY,
      revision CHAR(36) NOT NULL,
      queued_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
      INDEX lead_search_ready (queued_at, lead_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  await ds.query(`
    CREATE TABLE IF NOT EXISTS public_page_content (
      id VARCHAR(16) NOT NULL PRIMARY KEY,
      draft_data JSON NOT NULL,
      published_data JSON NULL,
      revision INT UNSIGNED NOT NULL,
      published_at DATETIME NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  console.log("TypeORM initialized schema connection.");
  return ds;
}

// server/accessStore.ts
function dashboardPermissions(value) {
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (Array.isArray(parsed)) return parsed.filter((entry) => typeof entry === "string" && Object.hasOwn(DASHBOARD_PERMISSIONS, entry));
  } catch {
  }
  return [];
}
var permissionKeys = Object.keys(DASHBOARD_PERMISSIONS);
function readOverrides(value) {
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(permissionKeys.filter((key) => typeof parsed[key] === "boolean").map((key) => [key, parsed[key]]));
  } catch {
    return {};
  }
}
async function getDashboardAccess(userId, manager) {
  const db = manager ?? (await getDataSource()).manager;
  const [row] = await db.query(`
    SELECT r.id, r.name, r.permissions,
           (SELECT permissions FROM account_dashboard_overrides WHERE user_id = ?) AS overrides
    FROM (SELECT 1) AS account
    LEFT JOIN account_roles a ON a.user_id = ?
    LEFT JOIN dashboard_roles r ON r.id = a.role_id
    ${manager ? "FOR UPDATE" : ""}
  `, [userId, userId]);
  const rolePermissions = dashboardPermissions(row?.permissions);
  const inherited = permissionKeys.filter((key) => rolePermissions.includes(key));
  const overrides = readOverrides(row?.overrides);
  const permissions = permissionKeys.filter((key) => overrides[key] ?? inherited.includes(key));
  const role = row?.id ? { id: row.id, name: row.name } : null;
  const revision = createHash("sha256").update(JSON.stringify([role?.id ?? null, inherited, overrides])).digest("hex");
  return { role, inherited, overrides, permissions, revision };
}

// server/firebaseIdentity.ts
import jwt from "jsonwebtoken";
var GOOGLE_CERTS = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
var project = process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || "ai-studio-applet-webapp-dbdba";
var cached;
var pending;
async function getCertificates() {
  if (cached && cached.expiresAt > Date.now()) return cached;
  pending ??= (async () => {
    const response = await fetch(GOOGLE_CERTS, { signal: AbortSignal.timeout(5e3) });
    if (!response.ok) throw new Error("Google sign-in verification is temporarily unavailable.");
    const seconds = Number(response.headers.get("Cache-Control")?.match(/max-age=(\d+)/)?.[1]) || 60;
    cached = { certificates: await response.json(), expiresAt: Date.now() + seconds * 1e3 };
    return cached;
  })().finally(() => {
    pending = void 0;
  });
  return pending;
}
async function verifyFirebaseGoogleIdentity(token) {
  const invalid = () => new Error("Google sign-in could not be verified.");
  if (typeof token !== "string" || token.length > 16e3) throw invalid();
  const header = jwt.decode(token, { complete: true })?.header;
  if (header?.alg !== "RS256" || !header.kid) throw invalid();
  const { certificates } = await getCertificates();
  if (!Object.hasOwn(certificates, header.kid)) throw invalid();
  const claims = jwt.verify(token, certificates[header.kid], {
    algorithms: ["RS256"],
    audience: project,
    issuer: `https://securetoken.google.com/${project}`
  });
  const now = Math.floor(Date.now() / 1e3);
  if (typeof claims === "string" || !claims.sub || claims.sub.length > 128 || !Number.isFinite(claims.exp) || typeof claims.iat !== "number" || claims.iat > now || typeof claims.auth_time !== "number" || claims.auth_time > now || claims.firebase?.sign_in_provider !== "google.com" || claims.email_verified !== true || typeof claims.email !== "string") {
    throw invalid();
  }
  return { sub: claims.sub, email: claims.email, name: typeof claims.name === "string" ? claims.name : void 0, picture: typeof claims.picture === "string" ? claims.picture : void 0 };
}

// server/auth.ts
import jwt2 from "jsonwebtoken";
import bcrypt from "bcryptjs";

// server/sessionSigningKey.ts
import { createHash as createHash2, randomBytes } from "node:crypto";
var configuredKey = process.env.JWT_SECRET;
var retiredKeyHash = "609457a6433fd478b921c7f20fe3c3b970eed8f3eccf5ac336ef5cf7f7330606";
var environmentKey = configuredKey && configuredKey !== "your_jwt_secret_key_here" && createHash2("sha256").update(configuredKey).digest("hex") !== retiredKeyHash ? configuredKey : void 0;
var storedKey;
async function readOrCreateSigningKey() {
  const db = await getDataSource();
  await db.query(`
    CREATE TABLE IF NOT EXISTS auth_signing_keys (
      id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
      signing_key BINARY(32) NOT NULL
    ) ENGINE=InnoDB
  `);
  const selectKey = "SELECT signing_key FROM auth_signing_keys WHERE id = 1";
  let [entry] = await db.query(selectKey);
  if (!entry) {
    await db.query(`
      INSERT INTO auth_signing_keys (id, signing_key) VALUES (1, ?)
      ON DUPLICATE KEY UPDATE id = id
    `, [randomBytes(32)]);
    [entry] = await db.query(selectKey);
  }
  const key = entry?.signing_key;
  if (!Buffer.isBuffer(key) || key.length !== 32) throw new Error("Signing key could not be loaded.");
  return key;
}
async function getSessionSigningKey() {
  if (environmentKey) return environmentKey;
  storedKey ??= readOrCreateSigningKey().catch((error) => {
    storedKey = void 0;
    throw error;
  });
  return storedKey;
}

// server/auth.ts
var isRetiredDemoPassword = (password) => createHash3("sha256").update(password).digest("hex") === "ed6023942a598f02120c276f2d0981c84e34d415d966d73661c948a40bd3f1d2";
var AUTH_VERSION = 2;
var PLAN_LIMITS = {
  free: { name: "Free Starter", limit: 100, price: 0, status: "free" },
  starter: { name: "Growth Starter", limit: 2e3, price: 10, status: "paid" },
  pro: { name: "Scale Pro", limit: 1e4, price: 39, status: "paid" },
  unlimited: { name: "Enterprise Unlimited", limit: 999999, price: 79, status: "paid" }
};
async function checkAndReplenishDailyCredits(user) {
  if (!user) return user;
  const now = Date.now();
  const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1e3;
  const lastResetTime = user.lastCreditResetAt ? new Date(user.lastCreditResetAt).getTime() : 0;
  if (!lastResetTime || now - lastResetTime >= TWENTY_FOUR_HOURS_MS) {
    const isSuper = isDatabaseSuperadmin(user);
    const planKey = (user.planId || "free").toLowerCase();
    const defaultLimit = isSuper ? 999999 : PLAN_LIMITS[planKey]?.limit || 100;
    const targetLimit = user.dailyCreditsLimit && user.dailyCreditsLimit > 0 ? user.dailyCreditsLimit : defaultLimit;
    user.creditsRemaining = targetLimit;
    user.dailyCreditsLimit = targetLimit;
    user.creditsUsedToday = 0;
    user.lastCreditResetAt = /* @__PURE__ */ new Date();
    try {
      const ds = await getDataSource();
      const userRepo = ds.getRepository(User);
      await userRepo.update(user.id, {
        creditsRemaining: targetLimit,
        dailyCreditsLimit: targetLimit,
        creditsUsedToday: 0,
        lastCreditResetAt: user.lastCreditResetAt
      });
      console.log(`[Daily Credit Reset] Replenished 24h daily credits for ${user.email} (${user.plan}): ${targetLimit} credits`);
    } catch (err) {
      console.error(`[Daily Credit Reset] Error saving reset for ${user.email}:`, err.message);
    }
  }
  return user;
}
async function runGlobalDailyCreditReplenishmentSweep() {
  try {
    const ds = await getDataSource();
    await ds.query(`
      UPDATE users 
      SET daily_credits_limit = CASE 
        WHEN plan_id = 'unlimited' OR is_super_admin = 1 THEN 999999
        WHEN plan_id = 'pro' THEN 10000
        WHEN plan_id = 'starter' THEN 2000
        ELSE 100
      END
      WHERE daily_credits_limit IS NULL OR daily_credits_limit <= 0;
    `);
    const result = await ds.query(`
      UPDATE users 
      SET credits_remaining = daily_credits_limit, 
          credits_used_today = 0, 
          last_credit_reset_at = NOW() 
      WHERE (last_credit_reset_at IS NULL OR last_credit_reset_at <= DATE_SUB(NOW(), INTERVAL 24 HOUR))
        AND is_deactivated = 0;
    `);
    await ds.query(`
      UPDATE users 
      SET credits_remaining = daily_credits_limit 
      WHERE credits_remaining > daily_credits_limit 
        AND (plan_id IS NULL OR plan_id != 'unlimited') 
        AND is_super_admin = 0;
    `);
    if (result && result.affectedRows > 0) {
      console.log(`[Daily Credit Sweep] Successfully replenished 24h daily credits for ${result.affectedRows} users.`);
    }
  } catch (err) {
    console.error("[Daily Credit Sweep] Error running replenishment sweep:", err.message);
  }
}
async function issueJwtToken(user, rememberMe = true) {
  const expiresIn = rememberMe ? "30d" : "24h";
  const isSuper = isDatabaseSuperadmin(user);
  return jwt2.sign(
    {
      sub: user.id,
      authVersion: AUTH_VERSION,
      email: user.email,
      name: user.name,
      role: isSuper ? "superadmin" : user.role?.toLowerCase() === "superadmin" ? "Member" : user.role || "Revenue Operations",
      isSuperAdmin: isSuper,
      plan: user.plan || "Free Starter",
      planId: user.plan_id || user.planId || "free",
      creditsRemaining: user.credits_remaining ?? user.creditsRemaining ?? 100,
      dailyCreditsLimit: user.daily_credits_limit ?? user.dailyCreditsLimit ?? 100,
      authProvider: user.auth_provider || user.authProvider || "jwt"
    },
    await getSessionSigningKey(),
    { expiresIn }
  );
}
function sanitizeUser(u, purchases = [], logins = []) {
  const isSuper = isDatabaseSuperadmin(u);
  const lastReset = u.last_credit_reset_at || u.lastCreditResetAt;
  const lastResetDate = lastReset ? new Date(lastReset) : new Date(u.created_at || u.createdAt || Date.now());
  const nextResetDate = new Date(lastResetDate.getTime() + 24 * 60 * 60 * 1e3);
  const nowMs = Date.now();
  const secondsUntilReset = Math.max(0, Math.floor((nextResetDate.getTime() - nowMs) / 1e3));
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: isSuper ? "superadmin" : u.role?.toLowerCase() === "superadmin" ? "Member" : u.role || "Revenue Operations",
    isSuperAdmin: isSuper,
    company: u.company || "Growth Workspace",
    plan: u.plan || "Free Starter",
    planId: u.plan_id || u.planId || "free",
    creditsRemaining: isSuper || (u.plan_id || u.planId) === "unlimited" ? Number(u.credits_remaining ?? u.creditsRemaining ?? 100) : Math.min(Number(u.credits_remaining ?? u.creditsRemaining ?? 100), Number(u.daily_credits_limit ?? u.dailyCreditsLimit ?? 100)),
    dailyCreditsLimit: u.daily_credits_limit ?? u.dailyCreditsLimit ?? 100,
    creditsUsedToday: u.credits_used_today ?? u.creditsUsedToday ?? 0,
    totalCreditsUsed: u.total_credits_used ?? u.totalCreditsUsed ?? 0,
    lastCreditResetAt: lastResetDate.toISOString(),
    nextCreditResetAt: nextResetDate.toISOString(),
    secondsUntilReset,
    paymentStatus: u.payment_status || u.paymentStatus || "free",
    amountPaid: Number(u.amount_paid ?? u.amountPaid ?? 0),
    totalPaid: Number(u.total_paid ?? u.totalPaid ?? 0),
    purchaseHistory: purchases,
    loginHistory: logins,
    isDeactivated: Boolean(u.is_deactivated || u.isDeactivated),
    deactivationReason: u.deactivation_reason || u.deactivationReason || null,
    lastLoginAt: u.lastLoginAt ? new Date(u.lastLoginAt).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
    createdAt: u.createdAt ? new Date(u.createdAt).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
    photoURL: u.photo_url || u.photoUrl || null,
    photoUrl: u.photo_url || u.photoUrl || null,
    photoUpdatedAt: u.photo_updated_at || u.photoUpdatedAt ? new Date(u.photo_updated_at || u.photoUpdatedAt).toISOString() : null,
    photoUpdatesCount: Number(u.photo_updates_count ?? u.photoUpdatesCount ?? 0),
    photoUpdatesYear: Number(u.photo_updates_year ?? u.photoUpdatesYear ?? 0),
    authProvider: u.auth_provider || u.authProvider || "jwt"
  };
}
async function getUserWithHistory(userId) {
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const purchaseRepo = ds.getRepository(UserPurchase);
  const loginRepo = ds.getRepository(UserLogin);
  const user = await userRepo.findOne({
    where: [{ id: userId }, { email: userId }]
  });
  if (!user) return null;
  await checkAndReplenishDailyCredits(user);
  const purchases = await purchaseRepo.find({
    where: { userId: user.id },
    order: { date: "DESC" },
    take: 50
  });
  const mappedPurchases = purchases.map((row) => ({
    id: row.id,
    invoiceNumber: row.invoiceNumber,
    date: row.date ? new Date(row.date).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
    planName: row.planName,
    planId: row.planId,
    creditsGranted: row.creditsGranted,
    amount: Number(row.amount),
    currency: row.currency,
    status: row.status,
    paymentMethod: row.paymentMethod
  }));
  const logins = await loginRepo.find({
    where: { userId: user.id },
    order: { timestamp: "DESC" },
    take: 20
  });
  const mappedLogins = logins.map((row) => ({
    timestamp: row.timestamp ? new Date(row.timestamp).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
    ip: row.ip,
    location: row.location,
    device: row.device
  }));
  return withDashboardRole(sanitizeUser(user, mappedPurchases, mappedLogins));
}
async function recordLoginSession(userId, req) {
  try {
    const ds = await getDataSource();
    const loginRepo = ds.getRepository(UserLogin);
    const userRepo = ds.getRepository(User);
    const ip = req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "127.0.0.1";
    const device = req.headers["user-agent"] ? req.headers["user-agent"].substring(0, 100) : "Web Client";
    await ds.query(
      "INSERT INTO user_logins (user_id, ip, location, device, timestamp) VALUES (?, ?, ?, ?, NOW())",
      [userId, String(ip).substring(0, 60), "Local Network", device]
    ).catch(() => {
    });
    await ds.query(
      "UPDATE users SET last_login_at = NOW() WHERE id = ?",
      [userId]
    ).catch(() => {
    });
  } catch (err) {
    console.error("Failed to record login session with TypeORM:", err.message);
  }
}
async function registerJwtUser({ name, email, password, company, rememberMe = true }, req) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail || typeof password !== "string" || password.length < 6) {
    throw new Error("Valid email and a password of at least 6 characters are required.");
  }
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const existing = await userRepo.findOne({ where: { email: normalizedEmail } });
  if (existing) {
    throw new Error("An account with this email already exists. Please sign in.");
  }
  const id = randomUUID();
  if (isRetiredDemoPassword(password)) throw new Error("Choose a different password.");
  const passwordHash = bcrypt.hashSync(password, 10);
  const userName = String(name || normalizedEmail.split("@")[0]).trim();
  const userCompany = String(company || "Growth Team").trim();
  const newUser = userRepo.create({
    id,
    name: userName,
    email: normalizedEmail,
    passwordHash,
    role: "Revenue Leader",
    isSuperAdmin: 0,
    isDeactivated: 0,
    company: userCompany,
    plan: "Free Starter",
    planId: "free",
    creditsRemaining: 100,
    dailyCreditsLimit: 100,
    creditsUsedToday: 0,
    totalCreditsUsed: 0,
    lastCreditResetAt: /* @__PURE__ */ new Date(),
    paymentStatus: "free",
    amountPaid: 0,
    totalPaid: 0,
    authProvider: "jwt",
    lastLoginAt: /* @__PURE__ */ new Date()
  });
  await userRepo.insert(newUser);
  const fullUser = await getUserWithHistory(id);
  if (req) await recordLoginSession(id, req);
  const token = await issueJwtToken(fullUser, rememberMe);
  return {
    user: fullUser,
    token,
    rememberMe
  };
}
async function loginJwtUser({ email, password, rememberMe = true }, req) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const user = await userRepo.findOne({ where: { email: normalizedEmail } });
  if (!user) {
    throw new Error("Invalid email or password.");
  }
  if (user.isDeactivated) {
    throw new Error("Your account has been deactivated by an administrator. Please contact support.");
  }
  const submittedPassword = String(password || "");
  if (!user.passwordHash || !bcrypt.compareSync(submittedPassword, user.passwordHash)) {
    throw new Error("Invalid email or password.");
  }
  if (isRetiredDemoPassword(submittedPassword)) {
    throw new Error("The demo password has been retired. Use verified Google sign-in or reset the password.");
  }
  if (req) await recordLoginSession(user.id, req);
  const fullUser = await getUserWithHistory(user.id);
  const token = await issueJwtToken(fullUser, rememberMe);
  return {
    user: fullUser,
    token,
    rememberMe
  };
}
async function loginOrSyncGoogleUser({ idToken, rememberMe = true }, req) {
  const identity = await verifyFirebaseGoogleIdentity(idToken);
  const { sub: uid, name: displayName, picture: photoURL } = identity;
  const normalizedEmail = identity.email.trim().toLowerCase();
  if (!normalizedEmail) {
    throw new Error("Google profile did not provide an email address.");
  }
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const existing = await userRepo.findOne({
    where: { email: normalizedEmail }
  });
  let userId;
  if (!existing) {
    userId = uid;
    const name = displayName || normalizedEmail.split("@")[0];
    const company = normalizedEmail.split("@")[1] || "Google Workspace";
    const newUser = userRepo.create({
      id: userId,
      name,
      email: normalizedEmail,
      passwordHash: null,
      role: "Growth Member",
      isSuperAdmin: 0,
      isDeactivated: 0,
      company,
      plan: "Free Starter",
      planId: "free",
      creditsRemaining: 100,
      dailyCreditsLimit: 100,
      creditsUsedToday: 0,
      totalCreditsUsed: 0,
      lastCreditResetAt: /* @__PURE__ */ new Date(),
      paymentStatus: "free",
      amountPaid: 0,
      totalPaid: 0,
      authProvider: "google",
      photoUrl: photoURL || null,
      lastLoginAt: /* @__PURE__ */ new Date()
    });
    await userRepo.insert(newUser);
  } else {
    if (existing.isDeactivated) {
      throw new Error("Your account has been deactivated by an administrator. Please contact support.");
    }
    userId = existing.id;
    await userRepo.update(userId, {
      ...displayName ? { name: displayName } : {},
      ...photoURL ? { photoUrl: photoURL } : {},
      authProvider: "google",
      lastLoginAt: /* @__PURE__ */ new Date()
    });
  }
  if (req) await recordLoginSession(userId, req);
  const fullUser = await getUserWithHistory(userId);
  const token = await issueJwtToken(fullUser, rememberMe);
  return {
    user: fullUser,
    token,
    rememberMe
  };
}
async function upgradeUserPlan(userIdOrEmail, targetPlanId) {
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const purchaseRepo = ds.getRepository(UserPurchase);
  const user = await userRepo.findOne({
    where: [{ id: userIdOrEmail }, { email: userIdOrEmail }]
  });
  if (!user) {
    throw new Error("User account not found for plan upgrade.");
  }
  const planSpecs = {
    starter: { name: "Growth Starter", credits: 2e3, limit: 2e3, price: 10, status: "paid" },
    pro: { name: "Scale Pro", credits: 1e4, limit: 1e4, price: 39, status: "paid" },
    unlimited: { name: "Enterprise Unlimited", credits: 999999, limit: 999999, price: 79, status: "paid" },
    free: { name: "Free Starter", credits: 100, limit: 100, price: 0, status: "free" }
  };
  const spec = planSpecs[targetPlanId] || planSpecs.free;
  const newTotalPaid = Number(user.totalPaid || 0) + spec.price;
  const newCreditsRemaining = spec.credits;
  await userRepo.update(user.id, {
    plan: spec.name,
    planId: targetPlanId,
    creditsRemaining: newCreditsRemaining,
    dailyCreditsLimit: spec.limit,
    creditsUsedToday: 0,
    lastCreditResetAt: /* @__PURE__ */ new Date(),
    paymentStatus: spec.status,
    amountPaid: spec.price,
    totalPaid: newTotalPaid
  });
  if (spec.price > 0) {
    const invId = `inv_${Date.now()}`;
    const purchase = purchaseRepo.create({
      id: invId,
      userId: user.id,
      invoiceNumber: `INV-2026-${Date.now().toString().slice(-6)}`,
      planName: spec.name,
      planId: targetPlanId,
      creditsGranted: `${spec.limit} / day`,
      amount: spec.price,
      currency: "USD",
      status: "Completed",
      paymentMethod: "Online Card Payment"
    });
    await purchaseRepo.save(purchase);
  }
  const updated = await getUserWithHistory(user.id);
  const token = await issueJwtToken(updated, true);
  return {
    user: updated,
    token,
    success: true,
    message: `Successfully upgraded to ${spec.name}!`
  };
}
async function withDashboardRole(user) {
  const access = user.isSuperAdmin || user.isDeactivated ? null : await getDashboardAccess(user.id);
  return { ...user, dashboardRole: access?.role?.name ?? null, dashboardPermissions: access?.permissions ?? [] };
}
async function verifyJwtToken(token) {
  const signingKey = await getSessionSigningKey();
  let decoded;
  try {
    decoded = jwt2.verify(token, signingKey, { algorithms: ["HS256"] });
  } catch (error) {
    if (error instanceof jwt2.JsonWebTokenError) return null;
    throw error;
  }
  if (typeof decoded === "string" || decoded.authVersion !== AUTH_VERSION || typeof decoded.sub !== "string") return null;
  const ds = await getDataSource();
  const user = await ds.getRepository(User).findOneBy({ id: decoded.sub });
  if (!user) return null;
  if (user.isDeactivated) return sanitizeUser(user);
  await checkAndReplenishDailyCredits(user);
  return withDashboardRole(sanitizeUser(user));
}
function invalidSessionResponse(res) {
  return res.set("Cache-Control", "no-store").status(401).json({
    code: "SESSION_INVALID",
    error: "Invalid or expired session. Please sign in again."
  });
}
async function optionalAuthMiddleware(req, res, next) {
  if (req.user === void 0) {
    const authHeader = req.headers.authorization;
    try {
      req.user = authHeader?.startsWith("Bearer ") ? await verifyJwtToken(authHeader.slice(7)) : null;
    } catch (error) {
      console.error("[Session verification]", error?.code ?? "Unavailable");
      return res.set("Cache-Control", "no-store").status(503).json({ error: "Session verification is temporarily unavailable. Please try again." });
    }
  }
  return next();
}
function requireJwtMiddleware(req, res, next) {
  return optionalAuthMiddleware(req, res, () => {
    if (!req.user) return invalidSessionResponse(res);
    if (req.user.isDeactivated) {
      return res.status(403).json({
        error: "Account is deactivated. Access to workspace tools is suspended. Please contact support@leadsarrow.io",
        isDeactivated: true
      });
    }
    return next();
  });
}
function requireDashboardPermission(permission) {
  return (req, res, next) => requireJwtMiddleware(req, res, () => {
    if (!hasDashboardPermission(req.user, permission)) {
      return res.status(403).json({ error: "This account does not have access to that dashboard feature." });
    }
    next();
  });
}
var requireSuperAdminMiddleware = requireDashboardPermission();
async function decrementUserCreditsInDb(userId, amount) {
  if (!userId || amount <= 0) return null;
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const user = await userRepo.findOne({ where: [{ id: userId }, { email: userId }] });
  if (!user) return null;
  await checkAndReplenishDailyCredits(user);
  if (isDatabaseSuperadmin(user) || user.planId === "unlimited") {
    return withDashboardRole(sanitizeUser(user));
  }
  const currentRem = user.creditsRemaining ?? user.dailyCreditsLimit ?? 100;
  const newRem = Math.max(0, currentRem - amount);
  const usedToday = (user.creditsUsedToday || 0) + amount;
  const totalUsed = (user.totalCreditsUsed || 0) + amount;
  await userRepo.update(user.id, {
    creditsRemaining: newRem,
    creditsUsedToday: usedToday,
    totalCreditsUsed: totalUsed
  });
  const updated = await userRepo.findOne({ where: { id: user.id } });
  return updated ? withDashboardRole(sanitizeUser(updated)) : null;
}
async function updateSelfProfile(userId, data) {
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const user = await userRepo.findOne({
    where: [{ id: userId }, { email: userId }]
  });
  if (!user) {
    throw new Error("User profile not found.");
  }
  const updates = {};
  if (typeof data.name === "string" && data.name.trim()) {
    updates.name = data.name.trim();
  }
  if (typeof data.company === "string") {
    updates.company = data.company.trim();
  }
  if (typeof data.photoUrl === "string") {
    const currentPhoto = user.photoUrl || "";
    const newPhoto = data.photoUrl.trim();
    if (newPhoto && newPhoto !== currentPhoto) {
      if (newPhoto.startsWith("data:image/")) {
        const base64Part = newPhoto.split(",")[1] || "";
        const approxBytes = Math.round(base64Part.length * 3 / 4);
        if (approxBytes > 300 * 1024) {
          throw new Error("Image size must not be greater than 300 KB. Please select a smaller photo or choose one of the preset avatars.");
        }
      }
      const now = /* @__PURE__ */ new Date();
      const currentYear = now.getFullYear();
      const userYear = Number(user.photoUpdatesYear) || 0;
      let yearlyCount = userYear === currentYear ? Number(user.photoUpdatesCount) || 0 : 0;
      if (yearlyCount >= 2) {
        throw new Error(`Profile picture can only be changed up to 2 times per calendar year. You have already changed it ${yearlyCount} times in ${currentYear}.`);
      }
      if (user.photoUpdatedAt) {
        const lastUpdated = new Date(user.photoUpdatedAt).getTime();
        const diffMs = now.getTime() - lastUpdated;
        const thirtyDaysMs = 30 * 24 * 60 * 60 * 1e3;
        if (diffMs < thirtyDaysMs) {
          const daysLeft = Math.ceil((thirtyDaysMs - diffMs) / (24 * 60 * 60 * 1e3));
          throw new Error(`Profile picture can only be changed once every 30 days. Please wait ${daysLeft} more day(s) before changing again.`);
        }
      }
      updates.photoUrl = newPhoto;
      updates.photoUpdatedAt = now;
      updates.photoUpdatesCount = yearlyCount + 1;
      updates.photoUpdatesYear = currentYear;
    } else if (!newPhoto && currentPhoto) {
      updates.photoUrl = null;
    }
  }
  if (data.newPassword) {
    if (user.passwordHash && data.currentPassword) {
      const match = bcrypt.compareSync(data.currentPassword, user.passwordHash);
      if (!match) {
        throw new Error("Current password does not match.");
      }
    }
    if (data.newPassword.length < 6) {
      throw new Error("New password must be at least 6 characters long.");
    }
    if (isRetiredDemoPassword(data.newPassword)) throw new Error("Choose a different password.");
    updates.passwordHash = bcrypt.hashSync(data.newPassword, 10);
  }
  if (Object.keys(updates).length > 0) {
    await userRepo.update(user.id, updates);
  }
  const updatedUser = await getUserWithHistory(user.id);
  const token = await issueJwtToken(updatedUser, true);
  return { user: updatedUser, token };
}
async function getAllUsersForAdmin() {
  await runGlobalDailyCreditReplenishmentSweep().catch(() => {
  });
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const purchaseRepo = ds.getRepository(UserPurchase);
  const loginRepo = ds.getRepository(UserLogin);
  const users = await userRepo.find({
    order: { createdAt: "DESC" }
  });
  const purchases = await purchaseRepo.find({
    order: { date: "DESC" }
  });
  const logins = await loginRepo.find({
    order: { timestamp: "DESC" }
  });
  return users.map((u) => {
    const userPurchases = purchases.filter((pur) => pur.userId === u.id).map((row) => ({
      id: row.id,
      invoiceNumber: row.invoiceNumber,
      date: row.date ? new Date(row.date).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
      planName: row.planName,
      planId: row.planId,
      creditsGranted: row.creditsGranted,
      amount: Number(row.amount),
      currency: row.currency,
      status: row.status,
      paymentMethod: row.paymentMethod
    }));
    const userLogins = logins.filter((l) => l.userId === u.id).map((row) => ({
      timestamp: row.timestamp ? new Date(row.timestamp).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
      ip: row.ip,
      location: row.location,
      device: row.device
    }));
    return sanitizeUser(u, userPurchases, userLogins);
  });
}
async function updateUserByAdmin(userId, updates = {}) {
  const ds = await getDataSource();
  const userRepo = ds.getRepository(User);
  const user = await userRepo.findOne({
    where: [{ id: userId }, { email: userId }]
  });
  if (!user) {
    throw new Error("User not found.");
  }
  if (isDatabaseSuperadmin(user)) {
    throw new Error("Superadmin account is protected and cannot be edited or modified.");
  }
  const updatePayload = {};
  if (updates.planId) {
    const planSpecs = {
      starter: { name: "Growth Starter", credits: 2e3, limit: 2e3, price: 10, status: "paid" },
      pro: { name: "Scale Pro", credits: 1e4, limit: 1e4, price: 39, status: "paid" },
      unlimited: { name: "Enterprise Unlimited", credits: 999999, limit: 999999, price: 79, status: "paid" },
      free: { name: "Free Starter", credits: 100, limit: 100, price: 0, status: "free" }
    };
    const spec = planSpecs[updates.planId] || planSpecs.free;
    updatePayload.plan = spec.name;
    updatePayload.planId = updates.planId;
    updatePayload.dailyCreditsLimit = spec.limit;
    updatePayload.paymentStatus = spec.status;
    updatePayload.amountPaid = spec.price;
    const isPlanUpgrade = updates.planId !== user.planId;
    if (isPlanUpgrade) {
      updatePayload.creditsRemaining = spec.credits;
    } else if (updates.creditsRemaining === void 0) {
      updatePayload.creditsRemaining = spec.credits;
    }
    updatePayload.creditsUsedToday = 0;
    updatePayload.lastCreditResetAt = /* @__PURE__ */ new Date();
  }
  if (updates.creditsRemaining !== void 0 && (!updates.planId || updates.planId === user.planId)) {
    const targetLimit = updatePayload.dailyCreditsLimit || user.dailyCreditsLimit || 100;
    const isUnlim = (updatePayload.planId || user.planId) === "unlimited";
    updatePayload.creditsRemaining = isUnlim ? Number(updates.creditsRemaining) : Math.min(Number(updates.creditsRemaining), targetLimit);
    updatePayload.lastCreditResetAt = /* @__PURE__ */ new Date();
  }
  if (updates.paymentStatus !== void 0) {
    updatePayload.paymentStatus = updates.paymentStatus;
    if (updates.paymentStatus === "free" || updates.paymentStatus === "unpaid") {
      updatePayload.amountPaid = 0;
    }
  }
  if (updates.role !== void 0 || updates.isSuperAdmin !== void 0 || updates.is_super_admin !== void 0) {
    throw new Error("Use Roles to manage dashboard access.");
  }
  if (updates.isDeactivated !== void 0) {
    updatePayload.isDeactivated = updates.isDeactivated ? 1 : 0;
  }
  if (updates.deactivationReason !== void 0) {
    updatePayload.deactivationReason = updates.deactivationReason || null;
  }
  if (Object.keys(updatePayload).length > 0) {
    await userRepo.update(user.id, updatePayload);
  }
  return await getUserWithHistory(user.id);
}

// server/routes/index.ts
import { Router as Router10 } from "express";

// server/routes/authRoutes.ts
import { Router } from "express";
var router = Router();
router.post("/register", async (req, res) => {
  try {
    const result = await registerJwtUser(req.body || {}, req);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message || "Registration failed" });
  }
});
router.post("/login", async (req, res) => {
  try {
    const result = await loginJwtUser(req.body || {}, req);
    res.json(result);
  } catch (error) {
    res.status(401).json({ error: error.message || "Invalid credentials" });
  }
});
router.post("/google", async (req, res) => {
  try {
    const result = await loginOrSyncGoogleUser(req.body || {}, req);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message || "Google authentication sync failed" });
  }
});
router.get("/me", (req, res) => {
  if (!req.user) return invalidSessionResponse(res);
  return res.set("Cache-Control", "no-store").json({ user: req.user });
});
router.put("/profile", requireJwtMiddleware, async (req, res) => {
  try {
    const result = await updateSelfProfile(req.user.id, req.body || {});
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message || "Profile update failed" });
  }
});
router.post("/upgrade-plan", requireJwtMiddleware, async (req, res) => {
  try {
    const { planId } = req.body || {};
    const result = await upgradeUserPlan(req.user.id || req.user.email, planId);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message || "Plan upgrade failed" });
  }
});
router.post("/decrement-credits", requireJwtMiddleware, async (req, res) => {
  try {
    const { amount } = req.body || {};
    const countToDecrement = Math.max(1, Number(amount) || 1);
    const updatedUser = await decrementUserCreditsInDb(req.user.id, countToDecrement);
    res.json({ success: true, user: updatedUser });
  } catch (error) {
    res.status(400).json({ error: error.message || "Failed to decrement credits" });
  }
});
var authRoutes_default = router;

// server/routes/customLeadsRoutes.ts
import { Router as Router2 } from "express";
var router2 = Router2();
router2.get("/", requireJwtMiddleware, async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required to view your custom leads." });
    }
    const q = String(req.query.q || "").trim();
    const requestedCluster = String(req.query.cluster || "").trim();
    const ds = await getDataSource();
    const clusterRows = await ds.query(
      `SELECT id, name, description, created_at FROM custom_clusters WHERE user_id = ? ORDER BY created_at DESC`,
      [userId]
    );
    const countByCluster = await ds.query(
      `SELECT cluster_name, COUNT(*) as cnt FROM custom_leads WHERE user_id = ? AND cluster_name IS NOT NULL AND cluster_name != '' GROUP BY cluster_name`,
      [userId]
    );
    const countMap = {};
    (countByCluster || []).forEach((r) => {
      if (r.cluster_name) {
        countMap[r.cluster_name] = Number(r.cnt) || 0;
      }
    });
    const seenClusterNames = /* @__PURE__ */ new Set();
    const clusters = (clusterRows || []).filter((row) => row.name && String(row.name).trim()).map((row) => {
      const trimmedName = String(row.name).trim();
      seenClusterNames.add(trimmedName);
      return {
        id: row.id,
        name: trimmedName,
        description: row.description || "",
        leadCount: countMap[trimmedName] || 0,
        createdAt: row.created_at ? new Date(row.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
      };
    });
    Object.keys(countMap).forEach((name) => {
      const trimmed = String(name || "").trim();
      if (trimmed && !seenClusterNames.has(trimmed)) {
        seenClusterNames.add(trimmed);
        clusters.push({
          id: `cls_${Buffer.from(userId + "_" + trimmed).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 32)}`,
          name: trimmed,
          description: `${trimmed} cluster`,
          leadCount: countMap[trimmed],
          createdAt: (/* @__PURE__ */ new Date()).toISOString()
        });
      }
    });
    clusters.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    let activeCluster = requestedCluster && requestedCluster !== "all" ? requestedCluster : null;
    if (!activeCluster && clusters.length > 0) {
      activeCluster = clusters[0].name;
    }
    let whereClause = "WHERE user_id = ?";
    const sqlParams = [userId];
    if (activeCluster) {
      whereClause += " AND cluster_name = ?";
      sqlParams.push(activeCluster);
    } else {
      whereClause += " AND 1 = 0";
    }
    if (q) {
      whereClause += " AND (company_name LIKE ? OR contact_name LIKE ? OR domain LIKE ? OR contact_email LIKE ?)";
      sqlParams.push(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`);
    }
    const countRows2 = await ds.query(
      `SELECT COUNT(*) as total FROM custom_leads ${whereClause}`,
      sqlParams
    );
    const total = Number(countRows2[0]?.total || 0);
    const rawRows = await ds.query(
      `SELECT * FROM custom_leads ${whereClause} ORDER BY created_at DESC`,
      sqlParams
    );
    const leads = (rawRows || []).map((row) => ({
      id: row.id,
      clusterName: row.cluster_name,
      companyName: row.company_name,
      domain: row.domain,
      industry: row.industry,
      employeeRange: row.employee_range,
      employeeCount: Number(row.employee_count) || 120,
      revenueRange: row.revenue_range,
      annualRevenueUsd: Number(row.annual_revenue_usd) || 24e6,
      country: row.country,
      city: row.city,
      contactName: row.contact_name,
      contactTitle: row.contact_title,
      seniority: row.seniority,
      department: row.department,
      contactEmail: row.contact_email,
      contactPhone: row.contact_phone,
      linkedinUrl: row.linkedin_url || "",
      verificationStatus: row.verification_status || "Verified",
      fundingStage: row.funding_stage || "Series B",
      buyingIntentScore: Number(row.buying_intent_score) || 88,
      foundedYear: Number(row.founded_year) || 2021,
      hasDirectPhone: Boolean(row.has_direct_phone),
      isCustom: true,
      source: row.source || "manual_custom_lead",
      createdAt: row.created_at ? new Date(row.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
    }));
    res.json({
      leads,
      total,
      clusters,
      activeCluster,
      owner: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email
      }
    });
  } catch (err) {
    console.error("Failed to fetch private custom leads:", err);
    res.status(500).json({ error: err.message || "Failed to fetch custom leads" });
  }
});
router2.post("/clusters", requireJwtMiddleware, async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Authentication required" });
    const name = String(req.body?.name || "").trim();
    const description = String(req.body?.description || "").trim();
    if (!name) return res.status(400).json({ error: "Cluster name is required" });
    const ds = await getDataSource();
    const userPlan = (req.user?.planId || req.user?.plan || "free").toLowerCase();
    const userRole = (req.user?.role || "").toLowerCase();
    const isPaidOrSuperadmin = userRole === "superadmin" || userPlan.includes("growth") || userPlan.includes("scale") || userPlan.includes("unlimited") || userPlan.includes("pro") || userPlan.includes("starter");
    if (!isPaidOrSuperadmin) {
      const countRes = await ds.query(
        "SELECT COUNT(*) as count FROM custom_clusters WHERE user_id = ?",
        [userId]
      );
      const existingCount = Number(countRes[0]?.count || 0);
      if (existingCount >= 5) {
        return res.status(403).json({
          error: "Free accounts are limited to 5 clusters total. Delete an existing cluster or upgrade your plan to create more."
        });
      }
    } else {
      const lifetimeRes = await ds.query(
        "SELECT COUNT(*) as count FROM custom_clusters WHERE user_id = ?",
        [userId]
      );
      if (Number(lifetimeRes[0]?.count || 0) >= 1e3) {
        return res.status(403).json({
          error: "Lifetime limit reached: You have reached the maximum limit of 1,000 clusters for this account."
        });
      }
      const dailyRes = await ds.query(
        "SELECT COUNT(*) as count FROM custom_clusters WHERE user_id = ? AND created_at >= CURDATE()",
        [userId]
      );
      if (Number(dailyRes[0]?.count || 0) >= 50) {
        return res.status(403).json({
          error: "Daily limit reached: You can create up to 50 clusters per day on your plan. This resets daily at midnight."
        });
      }
    }
    const clusterId = `cls_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    await ds.query(
      `INSERT INTO custom_clusters (id, user_id, name, description, created_at)
       VALUES (?, ?, ?, ?, NOW())
       ON DUPLICATE KEY UPDATE description = VALUES(description)`,
      [clusterId, userId, name, description || `${name} lead cluster`]
    );
    res.status(201).json({
      success: true,
      cluster: {
        id: clusterId,
        name,
        description,
        leadCount: 0
      }
    });
  } catch (err) {
    res.status(400).json({ error: err.message || "Could not create cluster" });
  }
});
router2.delete("/clusters/:name", requireJwtMiddleware, async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Authentication required" });
    const clusterName = decodeURIComponent(req.params.name);
    const ds = await getDataSource();
    await ds.query(
      "DELETE FROM custom_leads WHERE user_id = ? AND cluster_name = ?",
      [userId, clusterName]
    );
    await ds.query(
      "DELETE FROM custom_clusters WHERE user_id = ? AND name = ?",
      [userId, clusterName]
    );
    res.json({ success: true, deletedCluster: clusterName });
  } catch (err) {
    res.status(500).json({ error: err.message || "Could not delete cluster" });
  }
});
router2.put("/clusters/:name", requireJwtMiddleware, async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Authentication required" });
    const oldName = decodeURIComponent(req.params.name).trim();
    const newName = String(req.body?.name || "").trim();
    const description = String(req.body?.description || "").trim();
    if (!newName) {
      return res.status(400).json({ error: "New cluster name is required" });
    }
    const ds = await getDataSource();
    const checkRows = await ds.query(
      "SELECT id, name FROM custom_clusters WHERE user_id = ? AND name = ?",
      [userId, oldName]
    );
    if (checkRows && checkRows.length > 0) {
      await ds.query(
        "UPDATE custom_clusters SET name = ?, description = ? WHERE user_id = ? AND name = ?",
        [newName, description || `${newName} lead cluster`, userId, oldName]
      );
    } else {
      const clusterId = `cls_${Buffer.from(userId + "_" + newName).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 32)}`;
      await ds.query(
        "INSERT INTO custom_clusters (id, user_id, name, description, created_at) VALUES (?, ?, ?, ?, NOW())",
        [clusterId, userId, newName, description || `${newName} lead cluster`]
      ).catch(() => {
      });
    }
    await ds.query(
      "UPDATE custom_leads SET cluster_name = ? WHERE user_id = ? AND cluster_name = ?",
      [newName, userId, oldName]
    );
    res.json({
      success: true,
      oldName,
      cluster: {
        name: newName,
        description: description || `${newName} lead cluster`
      },
      message: `Cluster renamed from "${oldName}" to "${newName}".`
    });
  } catch (err) {
    console.error("Failed to rename custom cluster:", err);
    res.status(500).json({ error: err.message || "Could not rename cluster" });
  }
});
router2.post("/", requireJwtMiddleware, async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required to create custom leads." });
    }
    const body = req.body || {};
    const ds = await getDataSource();
    const customId = body.id || `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const safeTrim = (v, maxLen, fallback = "") => {
      if (v === null || v === void 0) return fallback.slice(0, maxLen);
      const s = String(v).replace(/\0/g, "").trim();
      return (s || fallback).slice(0, maxLen);
    };
    const clusterName = safeTrim(body.clusterName || body.cluster, 128, "");
    if (!clusterName) {
      return res.status(400).json({ error: "A valid cluster name is required. Every custom lead must belong to a cluster." });
    }
    const userParam = String(userId);
    const emailParam = req.user?.email ? String(req.user.email) : userParam;
    const targetEmail = safeTrim(body.contactEmail, 255, "").toLowerCase();
    const targetCompany = safeTrim(body.companyName, 255, "").toLowerCase();
    const targetContact = safeTrim(body.contactName, 255, "").toLowerCase();
    if (targetEmail) {
      const existingByEmail = await ds.query(
        `SELECT id, company_name, contact_name, cluster_name FROM custom_leads 
         WHERE (user_id = ? OR user_id = ?) AND LOWER(contact_email) = ? LIMIT 1`,
        [userParam, emailParam, targetEmail]
      );
      if (existingByEmail && existingByEmail.length > 0) {
        return res.status(409).json({
          error: `Duplicate lead prevented: A custom lead with email "${targetEmail}" (${existingByEmail[0].company_name || "Business"}) already exists in your cluster "${existingByEmail[0].cluster_name}".`
        });
      }
    }
    if (targetCompany && targetContact) {
      const existingByName = await ds.query(
        `SELECT id, cluster_name FROM custom_leads 
         WHERE (user_id = ? OR user_id = ?) AND LOWER(company_name) = ? AND LOWER(contact_name) = ? LIMIT 1`,
        [userParam, emailParam, targetCompany, targetContact]
      );
      if (existingByName && existingByName.length > 0) {
        return res.status(409).json({
          error: `Duplicate lead prevented: "${body.contactName}" at "${body.companyName}" already exists in your cluster "${existingByName[0].cluster_name}".`
        });
      }
    }
    const userPlan = (req.user?.planId || req.user?.plan || "free").toLowerCase();
    const userRole = (req.user?.role || "").toLowerCase();
    const isPaidOrSuperadmin = userRole === "superadmin" || userPlan.includes("growth") || userPlan.includes("scale") || userPlan.includes("unlimited") || userPlan.includes("pro") || userPlan.includes("starter");
    const clusterLeadCountRes = await ds.query(
      "SELECT COUNT(*) as count FROM custom_leads WHERE (user_id = ? OR user_id = ?) AND cluster_name = ?",
      [userParam, emailParam, clusterName]
    );
    const currentClusterCount = Number(clusterLeadCountRes[0]?.count || 0);
    const maxLeadsPerCluster = isPaidOrSuperadmin ? 5e3 : 1e3;
    if (currentClusterCount >= maxLeadsPerCluster) {
      return res.status(403).json({
        error: isPaidOrSuperadmin ? `Cluster limit reached: Each cluster can hold a maximum of 5,000 custom leads.` : `Free plan limit: A cluster can contain a maximum of 1,000 custom leads. Upgrade to a paid plan to store up to 5,000 leads per cluster.`
      });
    }
    const techStackJson = JSON.stringify(
      Array.isArray(body.techStack) ? body.techStack : String(body.techStack || "AWS, Salesforce").split(/[,;|]/).map((s) => s.trim()).filter(Boolean)
    );
    const intentScore = body.buyingIntentScore !== void 0 && body.buyingIntentScore !== null && !isNaN(Number(body.buyingIntentScore)) ? Math.max(0, Math.min(100, Math.round(Number(body.buyingIntentScore)))) : 88;
    await ds.query(
      `INSERT INTO custom_leads (
        id, user_id, cluster_name, company_name, domain, industry, employee_range, employee_count,
        revenue_range, annual_revenue_usd, country, city, contact_name, contact_title,
        seniority, department, contact_email, contact_phone, linkedin_url,
        verification_status, funding_stage, tech_stack, buying_intent_score,
        founded_year, has_direct_phone, source, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        customId,
        userId,
        clusterName,
        safeTrim(body.companyName, 255, "My Custom Business"),
        safeTrim(body.domain, 255, "business.io"),
        safeTrim(body.industry, 255, "Enterprise Software & SaaS"),
        safeTrim(body.employeeRange, 100, "51-200"),
        Number(body.employeeCount) || 120,
        safeTrim(body.revenueRange, 100, "$10M - $50M"),
        Number(body.annualRevenueUsd) || 24e6,
        safeTrim(body.country, 100, "United States"),
        safeTrim(body.city, 255, "San Francisco, CA"),
        safeTrim(body.contactName, 255, "Executive Contact"),
        safeTrim(body.contactTitle, 255, "VP of Operations"),
        safeTrim(body.seniority, 100, "VP"),
        safeTrim(body.department, 100, "Operations & Supply Chain"),
        safeTrim(body.contactEmail, 255, "contact@business.io"),
        safeTrim(body.contactPhone, 100, "+1 (415) 555-0142"),
        safeTrim(body.linkedinUrl, 500, ""),
        safeTrim(body.verificationStatus, 50, "Verified"),
        safeTrim(body.fundingStage, 100, "Series B"),
        techStackJson,
        intentScore,
        Number(body.foundedYear) || 2021,
        body.hasDirectPhone !== void 0 ? body.hasDirectPhone ? 1 : 0 : 1,
        "manual_custom_lead"
      ]
    );
    const clusterId = `cls_${Buffer.from(userId + "_" + clusterName).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 32)}`;
    await ds.query(
      `INSERT IGNORE INTO custom_clusters (id, user_id, name, description, created_at) VALUES (?, ?, ?, ?, NOW())`,
      [clusterId, userId, clusterName, `${clusterName} lead cluster`]
    ).catch(() => {
    });
    res.status(201).json({
      success: true,
      lead: {
        id: customId,
        clusterName,
        companyName: safeTrim(body.companyName, 255, "My Custom Business"),
        domain: safeTrim(body.domain, 255, "business.io"),
        industry: safeTrim(body.industry, 255, "Enterprise Software & SaaS"),
        employeeRange: safeTrim(body.employeeRange, 100, "51-200"),
        employeeCount: Number(body.employeeCount) || 120,
        revenueRange: safeTrim(body.revenueRange, 100, "$10M - $50M"),
        annualRevenueUsd: Number(body.annualRevenueUsd) || 24e6,
        country: safeTrim(body.country, 100, "United States"),
        city: safeTrim(body.city, 255, "San Francisco, CA"),
        contactName: safeTrim(body.contactName, 255, "Executive Contact"),
        contactTitle: safeTrim(body.contactTitle, 255, "VP of Operations"),
        seniority: safeTrim(body.seniority, 100, "VP"),
        department: safeTrim(body.department, 100, "Operations & Supply Chain"),
        contactEmail: safeTrim(body.contactEmail, 255, "contact@business.io"),
        contactPhone: safeTrim(body.contactPhone, 100, "+1 (415) 555-0142"),
        verificationStatus: safeTrim(body.verificationStatus, 50, "Verified"),
        fundingStage: safeTrim(body.fundingStage, 100, "Series B"),
        buyingIntentScore: Number(body.buyingIntentScore) || 88,
        isCustom: true,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      },
      message: `Custom lead added to cluster "${clusterName}".`
    });
  } catch (error) {
    res.status(400).json({ error: error.message || "Could not add custom lead" });
  }
});
router2.delete("/:id", requireJwtMiddleware, async (req, res) => {
  try {
    const targetId = req.params.id;
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required" });
    }
    const ds = await getDataSource();
    const userParam = String(userId);
    const emailParam = req.user?.email ? String(req.user.email) : userParam;
    const result = await ds.query(
      "DELETE FROM custom_leads WHERE id = ? AND (user_id = ? OR user_id = ?)",
      [targetId, userParam, emailParam]
    );
    const deleted = (result?.affectedRows || 0) > 0;
    res.json({ deleted, id: targetId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router2.put("/:id", requireJwtMiddleware, async (req, res) => {
  try {
    const targetId = req.params.id;
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required" });
    }
    const body = req.body || {};
    const ds = await getDataSource();
    const safeTrim = (v, maxLen, fallback = "") => {
      if (v === null || v === void 0) return fallback.slice(0, maxLen);
      const s = String(v).replace(/\0/g, "").trim();
      return (s || fallback).slice(0, maxLen);
    };
    const userParam = String(userId);
    const emailParam = req.user?.email ? String(req.user.email) : userParam;
    const existing = await ds.query(
      "SELECT id, cluster_name FROM custom_leads WHERE id = ? AND (user_id = ? OR user_id = ?)",
      [targetId, userParam, emailParam]
    );
    if (!existing || existing.length === 0) {
      return res.status(404).json({ error: "Custom lead not found or not owned by your profile." });
    }
    const targetEmail = safeTrim(body.contactEmail, 255, "").toLowerCase();
    if (targetEmail) {
      const existingOther = await ds.query(
        `SELECT id, company_name, cluster_name FROM custom_leads 
         WHERE (user_id = ? OR user_id = ?) AND LOWER(contact_email) = ? AND id != ? LIMIT 1`,
        [userParam, emailParam, targetEmail, targetId]
      );
      if (existingOther && existingOther.length > 0) {
        return res.status(409).json({
          error: `Duplicate email: Another custom lead with email "${targetEmail}" already exists in your cluster "${existingOther[0].cluster_name}".`
        });
      }
    }
    const clusterName = safeTrim(body.clusterName || body.cluster, 128, existing[0].cluster_name || "General");
    const userPlan = (req.user?.planId || req.user?.plan || "free").toLowerCase();
    const userRole = (req.user?.role || "").toLowerCase();
    const isPaidOrSuperadmin = userRole === "superadmin" || userPlan.includes("growth") || userPlan.includes("scale") || userPlan.includes("unlimited") || userPlan.includes("pro") || userPlan.includes("starter");
    const clusterLeadCountRes = await ds.query(
      "SELECT COUNT(*) as count FROM custom_leads WHERE (user_id = ? OR user_id = ?) AND cluster_name = ?",
      [userParam, emailParam, clusterName]
    );
    const currentClusterCount = Number(clusterLeadCountRes[0]?.count || 0);
    const maxLeadsPerCluster = isPaidOrSuperadmin ? 5e3 : 1e3;
    if (currentClusterCount >= maxLeadsPerCluster) {
      return res.status(403).json({
        error: isPaidOrSuperadmin ? `Cluster limit reached: Each cluster can hold a maximum of 5,000 custom leads.` : `Free plan limit: A cluster can contain a maximum of 1,000 custom leads. Upgrade to a paid plan to store up to 5,000 leads per cluster.`
      });
    }
    const techStackJson = JSON.stringify(
      Array.isArray(body.techStack) ? body.techStack : String(body.techStack || "AWS, Salesforce").split(/[,;|]/).map((s) => s.trim()).filter(Boolean)
    );
    await ds.query(
      `UPDATE custom_leads SET
        cluster_name = ?,
        company_name = ?,
        domain = ?,
        industry = ?,
        employee_range = ?,
        employee_count = ?,
        revenue_range = ?,
        annual_revenue_usd = ?,
        country = ?,
        city = ?,
        contact_name = ?,
        contact_title = ?,
        seniority = ?,
        department = ?,
        contact_email = ?,
        contact_phone = ?,
        linkedin_url = ?,
        verification_status = ?,
        funding_stage = ?,
        tech_stack = ?,
        buying_intent_score = ?,
        founded_year = ?,
        has_direct_phone = ?
      WHERE id = ? AND (user_id = ? OR user_id = ?)`,
      [
        clusterName,
        safeTrim(body.companyName, 255, "My Custom Business"),
        safeTrim(body.domain, 255, "business.io"),
        safeTrim(body.industry, 255, "Enterprise Software & SaaS"),
        safeTrim(body.employeeRange, 100, "51-200"),
        Number(body.employeeCount) || 120,
        safeTrim(body.revenueRange, 100, "$10M - $50M"),
        Number(body.annualRevenueUsd) || 24e6,
        safeTrim(body.country, 100, "United States"),
        safeTrim(body.city, 255, "San Francisco, CA"),
        safeTrim(body.contactName, 255, "Executive Contact"),
        safeTrim(body.contactTitle, 255, "VP of Operations"),
        safeTrim(body.seniority, 100, "VP"),
        safeTrim(body.department, 100, "Operations & Supply Chain"),
        safeTrim(body.contactEmail, 255, "contact@business.io"),
        safeTrim(body.contactPhone, 100, "+1 (415) 555-0142"),
        safeTrim(body.linkedinUrl, 500, ""),
        safeTrim(body.verificationStatus, 50, "Verified"),
        safeTrim(body.fundingStage, 100, "Series B"),
        techStackJson,
        Number(body.buyingIntentScore) || 88,
        Number(body.foundedYear) || 2021,
        body.hasDirectPhone !== void 0 ? body.hasDirectPhone ? 1 : 0 : 1,
        targetId,
        userParam,
        emailParam
      ]
    );
    const clusterId = `cls_${Buffer.from(userId + "_" + clusterName).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 32)}`;
    await ds.query(
      "INSERT IGNORE INTO custom_clusters (id, user_id, name, description, created_at) VALUES (?, ?, ?, ?, NOW())",
      [clusterId, userId, clusterName, `${clusterName} lead cluster`]
    ).catch(() => {
    });
    res.json({
      success: true,
      lead: {
        id: targetId,
        clusterName,
        companyName: safeTrim(body.companyName, 255, "My Custom Business"),
        domain: safeTrim(body.domain, 255, "business.io"),
        industry: safeTrim(body.industry, 255, "Enterprise Software & SaaS"),
        employeeRange: safeTrim(body.employeeRange, 100, "51-200"),
        employeeCount: Number(body.employeeCount) || 120,
        revenueRange: safeTrim(body.revenueRange, 100, "$10M - $50M"),
        annualRevenueUsd: Number(body.annualRevenueUsd) || 24e6,
        country: safeTrim(body.country, 100, "United States"),
        city: safeTrim(body.city, 255, "San Francisco, CA"),
        contactName: safeTrim(body.contactName, 255, "Executive Contact"),
        contactTitle: safeTrim(body.contactTitle, 255, "VP of Operations"),
        seniority: safeTrim(body.seniority, 100, "VP"),
        department: safeTrim(body.department, 100, "Operations & Supply Chain"),
        contactEmail: safeTrim(body.contactEmail, 255, "contact@business.io"),
        contactPhone: safeTrim(body.contactPhone, 100, "+1 (415) 555-0142"),
        verificationStatus: safeTrim(body.verificationStatus, 50, "Verified"),
        fundingStage: safeTrim(body.fundingStage, 100, "Series B"),
        buyingIntentScore: Number(body.buyingIntentScore) || 88,
        isCustom: true
      },
      message: "Custom lead updated successfully."
    });
  } catch (err) {
    console.error("Failed to update custom lead:", err);
    res.status(500).json({ error: err.message || "Could not update custom lead" });
  }
});
var customLeadsRoutes_default = router2;

// server/routes/leadsRoutes.ts
import { Router as Router3 } from "express";

// server/leadsData.ts
import { In } from "typeorm";

// server/leadFilters.ts
var leadFacetFields = {
  industries: "industry",
  employeeRanges: "employeeRange",
  revenueRanges: "revenueRange",
  countries: "country",
  seniorities: "seniority",
  departments: "department",
  verificationStatuses: "verificationStatus",
  fundingStages: "fundingStage",
  techStack: "techStack"
};
var aliases = {
  revenueRanges: [
    ["$0 - $1M", "$0 - 1M", "< $1M"],
    ["$1 - $10M", "$1 - 10M"],
    ["$10 - $50M", "$10 - 50M"],
    ["$50 - $100M", "$50 - 100M"],
    ["$100 - $250M", "$100 - 250M"],
    ["$250 - $500M", "$250 - 500M"],
    ["$500M - $1B", "$500M - 1B"],
    ["> $1B", "1B+", "> 1B"]
  ],
  countries: [["USA", "United States"]],
  seniorities: [["C-Level / Founder", "C-Level", "Founder", "Owner"], ["VP", "Vice President"]]
};
function canonicalFacetValue(facet, value) {
  return aliases[facet]?.find((group) => group.includes(value))?.[0] ?? value;
}
function expandFacetValues(facet, values) {
  return [...new Set(values.flatMap((value) => aliases[facet]?.find((group) => group.includes(value)) ?? [value]))];
}

// server/leadSearch.ts
import Typesense from "typesense";
var facetEntries = Object.entries(leadFacetFields);
var textFields = ["companyName", "domain", "contactName", "contactTitle", "city", "country", "industry"];
var sortFields = {
  companyName: "companyName",
  company_name: "companyName",
  annualRevenueUsd: "annualRevenueUsd",
  annual_revenue_usd: "annualRevenueUsd",
  employeeCount: "employeeCount",
  employee_count: "employeeCount",
  buyingIntentScore: "buyingIntentScore",
  buying_intent_score: "buyingIntentScore",
  createdAt: "createdAt",
  created_at: "createdAt"
};
var indexSelect = `id, company_name, domain, industry, employee_range, employee_count,
  revenue_range, annual_revenue_usd, country, city, contact_name, contact_title, seniority, department,
  verification_status, funding_stage, tech_stack, buying_intent_score, has_direct_phone, created_at`;
function leadSearchAlias() {
  const alias = process.env.TYPESENSE_LEADS_ALIAS || "leadsarrow_leads";
  if (!/^[a-zA-Z0-9_-]{1,40}$/.test(alias)) throw new Error("Invalid TYPESENSE_LEADS_ALIAS.");
  return alias;
}
function leadSearchConfigured() {
  return Boolean(process.env.TYPESENSE_URL && process.env.TYPESENSE_SEARCH_API_KEY);
}
function makeTypesenseClient(apiKey, timeout) {
  const url = new URL(process.env.TYPESENSE_URL || "");
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error("TYPESENSE_URL must be an HTTP(S) endpoint.");
  }
  return new Typesense.Client({
    nodes: [{
      host: url.hostname,
      port: Number(url.port) || (url.protocol === "https:" ? 443 : 80),
      protocol: url.protocol === "https:" ? "https" : "http",
      path: url.pathname.replace(/\/$/, "")
    }],
    apiKey,
    connectionTimeoutSeconds: timeout,
    numRetries: 0
  });
}
function searchDocumentId(leadId) {
  return Buffer.from(leadId).toString("base64url");
}
function stringList(value) {
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return [];
    }
  }
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
function toSearchDocument(row, shard) {
  const str = (key) => String(row[key] ?? "");
  const int = (key) => Math.trunc(Number(row[key])) || 0;
  const leadId = str("id");
  return {
    id: searchDocumentId(leadId),
    leadId,
    shard,
    companyName: str("company_name"),
    domain: str("domain"),
    contactName: str("contact_name"),
    contactTitle: str("contact_title"),
    city: str("city"),
    industry: str("industry"),
    country: canonicalFacetValue("countries", str("country")),
    employeeRange: str("employee_range"),
    revenueRange: canonicalFacetValue("revenueRanges", str("revenue_range")),
    seniority: canonicalFacetValue("seniorities", str("seniority")),
    department: str("department"),
    verificationStatus: str("verification_status"),
    fundingStage: str("funding_stage"),
    techStack: stringList(row.tech_stack),
    employeeCount: int("employee_count"),
    annualRevenueUsd: int("annual_revenue_usd"),
    buyingIntentScore: int("buying_intent_score"),
    hasDirectPhone: int("has_direct_phone") === 1,
    createdAt: Math.floor(new Date(str("created_at")).getTime() / 1e3) || 0
  };
}
var client;
var retryAfter = 0;
async function searchLeadIndex(input) {
  if (!leadSearchConfigured() || retryAfter > Date.now()) return null;
  const entries = facetEntries.filter(([facet]) => input.filters[facet].length);
  if (entries.some(([facet]) => input.filters[facet].some((value) => /[`\x00-\x1f]/.test(value)))) return null;
  const filterBy = entries.map(([facet, field2]) => {
    const values = [...new Set(input.filters[facet].map((value) => canonicalFacetValue(facet, value)))];
    return field2 + ":=[" + values.map((value) => "`" + value + "`").join(",") + "]";
  });
  if (input.minIntentScore > 0) filterBy.push("buyingIntentScore:>=" + Math.ceil(input.minIntentScore));
  if (input.hasVerifiedEmail) filterBy.push("verificationStatus:=Verified");
  if (input.hasDirectPhone) filterBy.push("hasDirectPhone:=true");
  const field = (Object.hasOwn(sortFields, input.sortBy) ? sortFields[input.sortBy] : void 0) || "buyingIntentScore";
  const direction = input.sortOrder.toLowerCase() === "asc" ? "asc" : "desc";
  const relevance = Boolean(input.query) && input.sortBy === "relevance";
  const sort = relevance ? "_text_match:desc,buyingIntentScore:desc" : field + ":" + direction;
  try {
    client ??= makeTypesenseClient(process.env.TYPESENSE_SEARCH_API_KEY, 1.5);
    const result = await client.collections(leadSearchAlias()).documents().search({
      q: input.query || "*",
      query_by: textFields,
      query_by_weights: [8, 7, 6, 4, 3, 2, 1],
      prefix: [true, true, true, true, true, true, true],
      num_typos: [2, 0, 2, 1, 1, 1, 1],
      drop_tokens_threshold: 0,
      sort_by: sort,
      filter_by: filterBy.length ? filterBy.join(" && ") : void 0,
      include_fields: "id,leadId,shard",
      highlight_fields: "none",
      facet_by: input.query || filterBy.length ? facetEntries.map(([, fieldName]) => fieldName) : void 0,
      max_facet_values: 20,
      page: input.page,
      per_page: input.pageSize,
      search_cutoff_ms: 850
    });
    if (result.search_cutoff) return null;
    const byField = new Map(
      result.facet_counts?.map((facet) => [facet.field_name, facet.counts])
    );
    const facets = Object.fromEntries(facetEntries.map(([name, fieldName]) => [
      name,
      Object.fromEntries((byField.get(fieldName) ?? []).map(({ value, count }) => [value, count]))
    ]));
    return { hits: (result.hits ?? []).map(({ document: document2 }) => document2), found: result.found, total: result.out_of, facets };
  } catch (error) {
    retryAfter = Date.now() + 15e3;
    const status = error?.httpStatus;
    console.warn("Typesense lead search unavailable. MySQL fallback active.", status ?? "");
    return null;
  }
}

// server/leadSearchSources.ts
var sources = {
  1: getPrimaryDataSource,
  2: getSecondaryDataSource,
  3: getTertiaryDataSource,
  4: getDataSource
};
async function getSearchShard(shard) {
  if (!Object.hasOwn(sources, shard)) throw new Error("Unknown lead search shard.");
  const source = await sources[shard]();
  if (!source) throw new Error(`Lead search shard ${shard} is unavailable.`);
  return source;
}
function shardsToIndex() {
  const raw = (process.env.TYPESENSE_LEAD_SHARDS || "1,2,3,4").split(",").map((item) => item.trim());
  if (raw.some((item) => !["1", "2", "3", "4"].includes(item))) throw new Error("Invalid TYPESENSE_LEAD_SHARDS.");
  return [4, 1, 3, 2].filter((shard) => raw.includes(String(shard)));
}

// server/leadSearchSync.ts
import { createHash as createHash4, randomUUID as randomUUID2 } from "node:crypto";
async function queueLeadIndexChanges(manager, ids) {
  if (!leadSearchConfigured() || !ids.length || !shardsToIndex().includes(4)) return;
  const revision = randomUUID2();
  const values = ids.map(() => "(?, ?)").join(", ");
  await manager.query(
    `INSERT INTO lead_search_changes (lead_id, revision) VALUES ${values}
     ON DUPLICATE KEY UPDATE revision = ?, queued_at = CURRENT_TIMESTAMP(6)`,
    [...ids.flatMap((id) => [id, revision]), revision]
  );
}
async function withIndexLock(run) {
  const db = await getDataSource();
  const runner = db.createQueryRunner();
  const key = "lead_search_" + createHash4("sha256").update(leadSearchAlias()).digest("hex").slice(0, 32);
  try {
    await runner.connect();
    const [row] = await runner.query("SELECT GET_LOCK(?, 0) AS acquired", [key]);
    if (Number(row.acquired) !== 1) return false;
    try {
      await run(async () => {
        const [owner] = await runner.query("SELECT IS_USED_LOCK(?) = CONNECTION_ID() AS held", [key]);
        if (Number(owner.held) !== 1) throw new Error("The lead index lock was lost.");
      });
      return true;
    } finally {
      await runner.query("SELECT RELEASE_LOCK(?)", [key]);
    }
  } finally {
    await runner.release();
  }
}
async function syncLeadIndexChanges() {
  const apiKey = process.env.TYPESENSE_INDEX_API_KEY;
  if (!leadSearchConfigured() || !apiKey || !shardsToIndex().includes(4)) return;
  const db = await getDataSource();
  const collection = makeTypesenseClient(apiKey, 20).collections(leadSearchAlias());
  await withIndexLock(async () => {
    for (let batch = 0; batch < 4; batch++) {
      const changes = await db.query(
        "SELECT lead_id, revision FROM lead_search_changes ORDER BY queued_at, lead_id LIMIT 250"
      );
      if (!changes.length) return;
      const ids = changes.map((item) => item.lead_id);
      const groups = await Promise.all(shardsToIndex().map(async (shard) => {
        const source = await getSearchShard(shard);
        const rows = await source.query(
          `SELECT ${indexSelect} FROM leads WHERE id IN (?)`,
          [ids]
        );
        return rows.map((row) => toSearchDocument(row, shard));
      }));
      const indexed = new Map(groups.flat().map((document2) => [document2.leadId, document2]));
      const upserts = [...indexed.values()];
      if (upserts.length) await collection.documents().import(upserts, { action: "upsert" });
      const removed = ids.filter((id) => !indexed.has(id)).map(searchDocumentId);
      if (removed.length) await collection.documents().delete({ filter_by: "id:=[" + removed.join(",") + "]" });
      const tuples = changes.map(() => "(?, ?)").join(", ");
      await db.query(
        `DELETE FROM lead_search_changes WHERE (lead_id, revision) IN (${tuples})`,
        changes.flatMap(({ lead_id, revision }) => [lead_id, revision])
      );
    }
  });
}
function startLeadIndexSync() {
  if (!leadSearchConfigured() || !process.env.TYPESENSE_INDEX_API_KEY) return;
  let running = false;
  const run = async () => {
    if (running) return;
    running = true;
    try {
      await syncLeadIndexChanges();
    } catch (error) {
      const status = error?.httpStatus;
      console.warn("Typesense lead index sync could not complete. Pending changes will retry.", status ?? "");
    } finally {
      running = false;
    }
  };
  void run();
  setInterval(run, 15e3);
}

// server/leadsData.ts
var FILTER_TAXONOMY = {
  industries: [
    "Business Services",
    "Real Estate & Construction",
    "Retail",
    "Manufacturing",
    "Media & Entertainment",
    "Software & Internet",
    "Healthcare",
    "Financial Services",
    "Non-Profit",
    "Computers & Electronics",
    "Travel, Recreation, and Leisure",
    "Education",
    "Telecommunications",
    "Consumer Services",
    "Transportation & Storage",
    "Wholesale & Distribution",
    "Enterprise Software & SaaS",
    "Energy & Utilities",
    "Government",
    "Agriculture & Mining"
  ],
  employeeRanges: [
    "0 - 25",
    "25 - 100",
    "100 - 250",
    "250 - 1000",
    "1K - 10K",
    "10K - 50K",
    "50K - 100K",
    "> 100K"
  ],
  revenueRanges: [
    "$0 - $1M",
    "$1 - $10M",
    "$10 - $50M",
    "$50 - $100M",
    "$100 - $250M",
    "$250 - $500M",
    "$500M - $1B",
    "> $1B"
  ],
  countries: ["USA", "Canada"],
  seniorities: ["C-Level / Founder", "VP", "Director", "Senior Manager", "Manager"],
  departments: [
    "Executive Leadership",
    "Marketing & Growth",
    "Sales & Revenue",
    "Operations & Supply Chain",
    "Engineering & Technical",
    "Finance & Procurement",
    "Information Security",
    "Product Management"
  ],
  techStackOptions: [],
  fundingStages: ["Series B", "Public / IPO", "Series C+"]
};
function parseArrayParam(param) {
  if (!param) return [];
  if (Array.isArray(param)) return param.filter((value) => typeof value === "string" && Boolean(value.trim())).map((value) => value.trim());
  if (typeof param !== "string") return [];
  if (FILTER_TAXONOMY.industries.includes(param.trim())) return [param.trim()];
  return param.split(param.includes("|") ? "|" : ",").map((value) => value.trim()).filter(Boolean);
}
function mapEntityToLead(entity) {
  let tech = [];
  if (entity.techStack) {
    if (Array.isArray(entity.techStack)) tech = entity.techStack;
    else if (typeof entity.techStack === "string") {
      try {
        tech = JSON.parse(entity.techStack);
      } catch {
        tech = entity.techStack.split(/[,;|]/).map((s) => s.trim()).filter(Boolean);
      }
    }
  }
  return {
    id: entity.id,
    companyName: entity.companyName,
    domain: entity.domain,
    industry: entity.industry,
    employeeRange: entity.employeeRange,
    employeeCount: Number(entity.employeeCount) || 100,
    revenueRange: entity.revenueRange,
    annualRevenueUsd: Number(entity.annualRevenueUsd) || 0,
    country: entity.country,
    city: entity.city,
    contactName: entity.contactName,
    contactTitle: entity.contactTitle,
    seniority: entity.seniority,
    department: entity.department,
    contactEmail: entity.contactEmail,
    contactPhone: entity.contactPhone,
    linkedinUrl: entity.linkedinUrl,
    verificationStatus: entity.verificationStatus,
    fundingStage: entity.fundingStage,
    techStack: tech,
    buyingIntentScore: Number(entity.buyingIntentScore) || 80,
    foundedYear: Number(entity.foundedYear) || 2018,
    hasDirectPhone: Boolean(entity.hasDirectPhone),
    isCustom: Boolean(entity.isCustom && entity.source === "manual_lead_entry"),
    isRecent: Boolean(entity.isRecent),
    source: entity.source,
    createdAt: entity.createdAt ? new Date(entity.createdAt).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
  };
}
function mapCustomRowToLead(row) {
  let tech = [];
  if (row.tech_stack) {
    if (Array.isArray(row.tech_stack)) tech = row.tech_stack;
    else if (typeof row.tech_stack === "string") {
      try {
        tech = JSON.parse(row.tech_stack);
      } catch {
        tech = row.tech_stack.split(/[,;|]/).map((s) => s.trim()).filter(Boolean);
      }
    }
  }
  return {
    id: row.id,
    companyName: row.company_name,
    domain: row.domain,
    industry: row.industry,
    employeeRange: row.employee_range,
    employeeCount: Number(row.employee_count) || 120,
    revenueRange: row.revenue_range,
    annualRevenueUsd: Number(row.annual_revenue_usd) || 24e6,
    country: row.country,
    city: row.city,
    contactName: row.contact_name,
    contactTitle: row.contact_title,
    seniority: row.seniority,
    department: row.department,
    contactEmail: row.contact_email,
    contactPhone: row.contact_phone,
    linkedinUrl: row.linkedin_url || "",
    verificationStatus: row.verification_status || "Verified",
    fundingStage: row.funding_stage || "Series B",
    techStack: tech.length > 0 ? tech : ["AWS", "Salesforce"],
    buyingIntentScore: Number(row.buying_intent_score) || 88,
    foundedYear: Number(row.founded_year) || 2021,
    hasDirectPhone: Boolean(row.has_direct_phone),
    isCustom: true,
    isRecent: true,
    source: row.source || "manual_custom",
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
  };
}
function invalidateGlobalMetricsCache() {
  cachedGlobals.timestamp = 0;
}
var cachedGlobals = {
  timestamp: 0,
  totalDatabaseRecords: 10363428,
  avgIntentScore: 88,
  verifiedRatio: 100,
  facets: {
    industries: {},
    countries: {}
  }
};
var CACHE_TTL_MS = 5 * 60 * 1e3;
async function getGlobalMetricsAndFacets(ds) {
  const now = Date.now();
  if (now - cachedGlobals.timestamp < CACHE_TTL_MS && cachedGlobals.timestamp > 0) {
    return cachedGlobals;
  }
  try {
    let totalDatabaseRecords = 0;
    try {
      const ds1 = await getPrimaryDataSource();
      if (ds1) {
        const rawCount1 = await ds1.query("SELECT COUNT(*) as cnt FROM leads;");
        totalDatabaseRecords += Number(rawCount1[0]?.cnt) || 1843e3;
      } else {
        totalDatabaseRecords += 1843e3;
      }
    } catch (_) {
      totalDatabaseRecords += 1843e3;
    }
    try {
      const ds2 = await getSecondaryDataSource();
      if (ds2) {
        const rawCount2 = await ds2.query("SELECT COUNT(*) as cnt FROM leads;");
        totalDatabaseRecords += Number(rawCount2[0]?.cnt) || 4365787;
      } else {
        totalDatabaseRecords += 4365787;
      }
    } catch (_) {
      totalDatabaseRecords += 4365787;
    }
    try {
      const ds3 = await getTertiaryDataSource();
      if (ds3) {
        const rawCount3 = await ds3.query("SELECT COUNT(*) as cnt FROM leads;");
        totalDatabaseRecords += Number(rawCount3[0]?.cnt) || 4154641;
      } else {
        totalDatabaseRecords += 4154641;
      }
    } catch (_) {
      totalDatabaseRecords += 4154641;
    }
    try {
      const ds4 = await getDataSource();
      if (ds4) {
        const rawCount4 = await ds4.query("SELECT COUNT(*) as cnt FROM leads;");
        totalDatabaseRecords += Number(rawCount4[0]?.cnt) || 0;
      }
    } catch (_) {
    }
    if (totalDatabaseRecords < 1e7) {
      totalDatabaseRecords = 10363428;
    }
    cachedGlobals.totalDatabaseRecords = totalDatabaseRecords;
    cachedGlobals.verifiedRatio = totalDatabaseRecords > 0 ? 100 : 0;
    cachedGlobals.avgIntentScore = totalDatabaseRecords > 0 ? 88 : 0;
    cachedGlobals.timestamp = Date.now();
  } catch (err) {
    console.error("Failed to update leads count:", err.message);
    cachedGlobals.totalDatabaseRecords = 10363428;
  }
  return cachedGlobals;
}
async function hydrateSearchHits(hits) {
  const groups = /* @__PURE__ */ new Map();
  for (const { leadId, shard } of hits) {
    const ids = groups.get(shard) ?? [];
    ids.push(leadId);
    groups.set(shard, ids);
  }
  const rows = await Promise.all([...groups].map(async ([shard, ids]) => {
    const db = await getSearchShard(shard);
    return db.getRepository(Lead).findBy({ id: In(ids) });
  }));
  const byId = new Map(rows.flat().map((row) => [row.id, row]));
  const leads = hits.map(({ leadId }) => byId.get(leadId)).filter((row) => Boolean(row));
  return leads.length === hits.length ? leads.map(mapEntityToLead) : null;
}
async function queryLeadsDatabase(params = {}, userId) {
  const {
    q = "",
    minIntentScore = 0,
    hasVerifiedEmail = false,
    hasDirectPhone = false,
    onlyCustom = false,
    onlyRevealed = false,
    savedListLeadIds,
    sortBy: requestedSort = "buying_intent_score",
    sortOrder = "desc",
    page = 1,
    pageSize = 25
  } = params;
  const facetValues = (key) => {
    const repeated = params[`${key}[]`];
    return parseArrayParam(repeated === void 0 ? params[key] : [repeated].flat());
  };
  const indArr = facetValues("industries");
  const empArr = facetValues("employeeRanges");
  const revArr = facetValues("revenueRanges");
  const countryArr = facetValues("countries");
  const senArr = facetValues("seniorities");
  const deptArr = facetValues("departments");
  const verArr = facetValues("verificationStatuses");
  const fundArr = facetValues("fundingStages");
  const techArr = facetValues("techStack");
  const sortBy = requestedSort === "relevance" ? "buyingIntentScore" : requestedSort;
  const minScore = Number.isFinite(Number(minIntentScore)) ? Number(minIntentScore) : 0;
  const searchLower = String(q || "").trim().slice(0, 200);
  const pageInteger = Math.trunc(Number(page));
  const safePage = Number.isSafeInteger(pageInteger) ? Math.max(1, pageInteger) : 1;
  const safePageSize = Math.min(100, Math.max(10, Math.trunc(Number(pageSize)) || 25));
  const offset = (safePage - 1) * safePageSize;
  if (String(onlyCustom) === "true" || onlyCustom === true) {
    if (!userId) {
      return {
        leads: [],
        pagination: {
          page: 1,
          pageSize: safePageSize,
          totalCatalogRows: 0,
          totalPages: 1,
          estimatedGlobalMatches: 0,
          totalDatabaseRecords: 0
        },
        metrics: {
          verifiedRatio: 100,
          avgIntentScore: 88,
          activeFiltersCount: 1
        },
        facets: {}
      };
    }
    try {
      const ds4 = await getDataSource();
      let whereClause = "WHERE user_id = ?";
      const sqlParams = [userId];
      if (searchLower) {
        whereClause += " AND (company_name LIKE ? OR contact_name LIKE ? OR domain LIKE ? OR contact_email LIKE ?)";
        sqlParams.push(`%${searchLower}%`, `%${searchLower}%`, `%${searchLower}%`, `%${searchLower}%`);
      }
      if (indArr.length > 0) {
        whereClause += ` AND industry IN (${indArr.map(() => "?").join(",")})`;
        sqlParams.push(...indArr);
      }
      if (minScore > 0) {
        whereClause += " AND buying_intent_score >= ?";
        sqlParams.push(minScore);
      }
      const countRows2 = await ds4.query(
        `SELECT COUNT(*) as total FROM custom_leads ${whereClause}`,
        sqlParams
      );
      const totalMatches2 = Number(countRows2[0]?.total || 0);
      const rawRows = await ds4.query(
        `SELECT * FROM custom_leads ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
        [...sqlParams, safePageSize, offset]
      );
      const customLeads = (rawRows || []).map(mapCustomRowToLead);
      return {
        leads: customLeads,
        pagination: {
          page: safePage,
          pageSize: safePageSize,
          totalCatalogRows: totalMatches2,
          totalPages: Math.max(1, Math.ceil(totalMatches2 / safePageSize)),
          estimatedGlobalMatches: totalMatches2,
          totalDatabaseRecords: totalMatches2
        },
        metrics: {
          verifiedRatio: 100,
          avgIntentScore: customLeads.length > 0 ? Math.round(customLeads.reduce((s, l) => s + (l.buyingIntentScore || 88), 0) / customLeads.length) : 88,
          activeFiltersCount: 1
        },
        facets: {}
      };
    } catch (e) {
      console.error("Failed to query private custom_leads from DB4:", e.message);
      return {
        leads: [],
        pagination: {
          page: 1,
          pageSize: safePageSize,
          totalCatalogRows: 0,
          totalPages: 1,
          estimatedGlobalMatches: 0,
          totalDatabaseRecords: 0
        },
        metrics: { verifiedRatio: 100, avgIntentScore: 88, activeFiltersCount: 1 },
        facets: {}
      };
    }
  }
  const savedIdsArr = parseArrayParam(savedListLeadIds);
  const isRevealedSearch = String(onlyRevealed) === "true";
  const verifiedEmailFilter = String(hasVerifiedEmail) === "true";
  const directPhoneFilter = String(hasDirectPhone) === "true";
  const filterGroups = {
    industries: indArr,
    employeeRanges: empArr,
    revenueRanges: revArr,
    countries: countryArr,
    seniorities: senArr,
    departments: deptArr,
    verificationStatuses: verArr,
    fundingStages: fundArr,
    techStack: techArr
  };
  const activeFiltersCount = Object.values(filterGroups).reduce((count, values) => count + values.length, 0) + Number(Boolean(searchLower)) + Number(minScore > 0) + Number(verifiedEmailFilter) + Number(directPhoneFilter) + Number(isRevealedSearch);
  if (!isRevealedSearch && !savedIdsArr.length) {
    const indexed = await searchLeadIndex({
      query: searchLower,
      filters: filterGroups,
      minIntentScore: minScore,
      hasVerifiedEmail: verifiedEmailFilter,
      hasDirectPhone: directPhoneFilter,
      page: safePage,
      pageSize: safePageSize,
      sortBy: String(params.sortBy || "relevance"),
      sortOrder: String(sortOrder)
    });
    if (indexed) {
      const leads2 = await hydrateSearchHits(indexed.hits).catch(() => null);
      if (leads2) {
        return {
          leads: leads2,
          pagination: {
            page: safePage,
            pageSize: safePageSize,
            totalCatalogRows: indexed.found,
            totalPages: Math.max(1, Math.ceil(indexed.found / safePageSize)),
            estimatedGlobalMatches: indexed.found,
            totalDatabaseRecords: indexed.total
          },
          metrics: {
            verifiedRatio: leads2.length ? Math.round(100 * leads2.filter((lead) => lead.verificationStatus === "Verified").length / leads2.length) : 0,
            avgIntentScore: leads2.length ? Math.round(leads2.reduce((sum, lead) => sum + lead.buyingIntentScore, 0) / leads2.length) : 0,
            activeFiltersCount
          },
          facets: indexed.facets,
          searchEngine: "typesense"
        };
      }
    }
  }
  const ds = await getLeadsReadDataSource();
  const leadRepo = ds.getRepository(Lead);
  const globals = await getGlobalMetricsAndFacets(ds);
  const qb = leadRepo.createQueryBuilder("lead");
  let hasWhere = false;
  if (searchLower) {
    qb.andWhere("lead.company_name LIKE :search", { search: `${searchLower}%` });
    hasWhere = true;
  }
  if (indArr.length > 0) {
    qb.andWhere("lead.industry IN (:...industries)", { industries: indArr });
    hasWhere = true;
  }
  if (empArr.length > 0) {
    qb.andWhere("lead.employee_range IN (:...employeeRanges)", { employeeRanges: empArr });
    hasWhere = true;
  }
  if (revArr.length > 0) {
    qb.andWhere("lead.revenue_range IN (:...revenueRanges)", { revenueRanges: expandFacetValues("revenueRanges", revArr) });
    hasWhere = true;
  }
  if (countryArr.length > 0) {
    qb.andWhere("lead.country IN (:...countries)", { countries: expandFacetValues("countries", countryArr) });
    hasWhere = true;
  }
  if (senArr.length > 0) {
    qb.andWhere("lead.seniority IN (:...seniorities)", { seniorities: expandFacetValues("seniorities", senArr) });
    hasWhere = true;
  }
  if (deptArr.length > 0) {
    qb.andWhere("lead.department IN (:...departments)", { departments: deptArr });
    hasWhere = true;
  }
  if (verArr.length > 0) {
    qb.andWhere("lead.verification_status IN (:...verificationStatuses)", { verificationStatuses: verArr });
    hasWhere = true;
  }
  if (fundArr.length > 0) {
    qb.andWhere("lead.funding_stage IN (:...fundingStages)", { fundingStages: fundArr });
    hasWhere = true;
  }
  if (techArr.length > 0) {
    const techSubClauses = techArr.map((_, i) => `JSON_CONTAINS(lead.tech_stack, JSON_QUOTE(:tech_${i}))`);
    const paramsObj = {};
    techArr.forEach((t, i) => {
      paramsObj[`tech_${i}`] = t;
    });
    qb.andWhere(`(${techSubClauses.join(" OR ")})`, paramsObj);
    hasWhere = true;
  }
  if (minScore > 0) {
    qb.andWhere("lead.buying_intent_score >= :minScore", { minScore });
    hasWhere = true;
  }
  if (String(hasVerifiedEmail) === "true") {
    qb.andWhere("lead.verification_status = 'Verified'");
    hasWhere = true;
  }
  if (String(hasDirectPhone) === "true") {
    qb.andWhere("lead.has_direct_phone = 1");
    hasWhere = true;
  }
  if (savedIdsArr.length > 0) {
    qb.andWhere("lead.id IN (:...savedIdsArr)", { savedIdsArr });
    hasWhere = true;
  }
  if (String(onlyRevealed) === "true" || onlyRevealed === true) {
    let revealedIds = [];
    if (userId) {
      try {
        const ds4 = await getDataSource();
        const revealedRows = await ds4.query(
          'SELECT lead_id FROM user_revealed_leads WHERE user_id = ? OR user_id = "usr_superadmin"',
          [userId]
        );
        revealedIds = (revealedRows || []).map((r) => String(r.lead_id)).filter(Boolean);
      } catch (err) {
        console.error("Error querying user_revealed_leads in queryLeadsDatabase:", err.message);
      }
    }
    const clientRevealed = parseArrayParam(params.revealedIds || params.revealedLeadIds);
    if (clientRevealed.length > 0) {
      revealedIds = Array.from(/* @__PURE__ */ new Set([...revealedIds, ...clientRevealed]));
    }
    if (revealedIds.length === 0) {
      return {
        leads: [],
        pagination: {
          page: 1,
          pageSize: safePageSize,
          totalCatalogRows: 0,
          totalPages: 1,
          estimatedGlobalMatches: 0,
          totalDatabaseRecords: 0
        },
        metrics: {
          verifiedRatio: 100,
          avgIntentScore: 90,
          activeFiltersCount: 1
        },
        facets: {}
      };
    }
    const allRevealedLeads = await fetchLeadsByIds(revealedIds, userId);
    let filtered = allRevealedLeads;
    if (searchLower) {
      const qLower = searchLower.toLowerCase();
      filtered = filtered.filter(
        (l) => (l.companyName || "").toLowerCase().includes(qLower) || (l.contactName || "").toLowerCase().includes(qLower) || (l.domain || "").toLowerCase().includes(qLower) || (l.contactEmail || "").toLowerCase().includes(qLower) || (l.city || "").toLowerCase().includes(qLower) || (l.industry || "").toLowerCase().includes(qLower)
      );
    }
    if (indArr.length > 0) {
      filtered = filtered.filter((l) => indArr.includes(l.industry));
    }
    if (empArr.length > 0) {
      filtered = filtered.filter((l) => empArr.includes(l.employeeRange) || empArr.includes(String(l.employeeCount)));
    }
    if (revArr.length > 0) {
      filtered = filtered.filter((l) => revArr.some((r) => (l.revenueRange || "").includes(r)));
    }
    if (countryArr.length > 0) {
      filtered = filtered.filter((l) => countryArr.includes(l.country));
    }
    if (senArr.length > 0) {
      filtered = filtered.filter((l) => senArr.includes(l.seniority));
    }
    if (deptArr.length > 0) {
      filtered = filtered.filter((l) => deptArr.includes(l.department));
    }
    if (verArr.length > 0) {
      filtered = filtered.filter((l) => verArr.includes(l.verificationStatus));
    }
    if (fundArr.length > 0) {
      filtered = filtered.filter((l) => fundArr.includes(l.fundingStage));
    }
    if (minScore > 0) {
      filtered = filtered.filter((l) => (l.buyingIntentScore || 0) >= minScore);
    }
    if (String(hasVerifiedEmail) === "true" || hasVerifiedEmail === true) {
      filtered = filtered.filter((l) => Boolean(l.contactEmail));
    }
    if (String(hasDirectPhone) === "true" || hasDirectPhone === true) {
      filtered = filtered.filter((l) => Boolean(l.contactPhone));
    }
    if (sortBy === "buying_intent_score" || sortBy === "intent" || sortBy === "buyingIntentScore") {
      filtered.sort((a, b) => sortOrder === "asc" ? (a.buyingIntentScore || 0) - (b.buyingIntentScore || 0) : (b.buyingIntentScore || 0) - (a.buyingIntentScore || 0));
    } else if (sortBy === "company_name" || sortBy === "company" || sortBy === "companyName") {
      filtered.sort((a, b) => sortOrder === "asc" ? (a.companyName || "").localeCompare(b.companyName || "") : (b.companyName || "").localeCompare(a.companyName || ""));
    } else if (sortBy === "employee_count" || sortBy === "employees" || sortBy === "employeeCount") {
      filtered.sort((a, b) => sortOrder === "asc" ? (a.employeeCount || 0) - (b.employeeCount || 0) : (b.employeeCount || 0) - (a.employeeCount || 0));
    }
    const totalCount = filtered.length;
    const startIndex = (safePage - 1) * safePageSize;
    const pageLeads = filtered.slice(startIndex, startIndex + safePageSize);
    return {
      leads: pageLeads.map((l) => ({ ...l, isRevealed: 1 })),
      pagination: {
        page: safePage,
        pageSize: safePageSize,
        totalCatalogRows: totalCount,
        totalPages: Math.ceil(totalCount / safePageSize) || 1,
        estimatedGlobalMatches: totalCount,
        totalDatabaseRecords: totalCount
      },
      metrics: {
        verifiedRatio: 100,
        avgIntentScore: totalCount > 0 ? Math.round(filtered.reduce((acc, l) => acc + (l.buyingIntentScore || 88), 0) / totalCount) : 90,
        activeFiltersCount: 1
      },
      facets: {}
    };
  }
  const isUnfiltered = !hasWhere;
  let totalMatches = 0;
  if (isUnfiltered) {
    totalMatches = globals.totalDatabaseRecords;
  } else {
    try {
      const countQb = qb.clone().select("COUNT(lead.id)", "count");
      const countRes = await countQb.getRawOne();
      totalMatches = Number(countRes?.count || 0);
    } catch (err) {
      console.warn("Count query fallback error:", err.message);
      totalMatches = 0;
    }
  }
  const sortMap = {
    companyName: "lead.company_name",
    company_name: "lead.company_name",
    annualRevenueUsd: "lead.annual_revenue_usd",
    annual_revenue_usd: "lead.annual_revenue_usd",
    employeeCount: "lead.employee_count",
    employee_count: "lead.employee_count",
    buyingIntentScore: "lead.buying_intent_score",
    buying_intent_score: "lead.buying_intent_score",
    createdAt: "lead.created_at",
    created_at: "lead.created_at"
  };
  const sortCol = sortMap[sortBy] || "lead.buying_intent_score";
  const sortDirection = String(sortOrder).toLowerCase() === "asc" ? "ASC" : "DESC";
  let leads = [];
  try {
    if (isUnfiltered && offset < 5e4 && sortBy === "buying_intent_score") {
      const rawEntities = await ds.query(
        `SELECT id, company_name, domain, industry, employee_range, employee_count,
                revenue_range, annual_revenue_usd, country, city, contact_name,
                contact_title, seniority, department, contact_email, contact_phone,
                linkedin_url, verification_status, funding_stage, tech_stack,
                buying_intent_score, founded_year, has_direct_phone, is_custom,
                is_recent, source, created_at
         FROM leads
         LIMIT ? OFFSET ?`,
        [safePageSize, offset]
      );
      leads = (rawEntities || []).map((e) => ({
        id: e.id,
        companyName: e.company_name,
        domain: e.domain,
        industry: e.industry,
        employeeRange: e.employee_range,
        employeeCount: Number(e.employee_count) || 100,
        revenueRange: e.revenue_range,
        annualRevenueUsd: Number(e.annual_revenue_usd) || 0,
        country: e.country,
        city: e.city,
        contactName: e.contact_name,
        contactTitle: e.contact_title,
        seniority: e.seniority,
        department: e.department,
        contactEmail: e.contact_email,
        contactPhone: e.contact_phone,
        linkedinUrl: e.linkedin_url,
        verificationStatus: e.verification_status,
        fundingStage: e.funding_stage,
        techStack: Array.isArray(e.tech_stack) ? e.tech_stack : typeof e.tech_stack === "string" ? JSON.parse(e.tech_stack || "[]") : ["AWS"],
        buyingIntentScore: Number(e.buying_intent_score) || 88,
        foundedYear: Number(e.founded_year) || 2020,
        hasDirectPhone: Boolean(e.has_direct_phone),
        isCustom: Boolean(e.is_custom && e.source === "manual_lead_entry"),
        isRecent: Boolean(e.is_recent),
        source: e.source,
        createdAt: e.created_at
      }));
    } else if (isUnfiltered && totalMatches > 0 && offset > totalMatches / 2) {
      const revOffset = Math.max(0, totalMatches - safePage * safePageSize);
      const revTake = Math.min(safePageSize, totalMatches - offset);
      const revDirection = sortDirection === "DESC" ? "ASC" : "DESC";
      const idRows = await leadRepo.createQueryBuilder("lead").select("lead.id", "id").orderBy(sortCol, revDirection).addOrderBy("lead.id", "ASC").skip(revOffset).take(revTake).getRawMany();
      if (idRows.length > 0) {
        const idList = idRows.map((r) => r.id);
        const fullEntities = await leadRepo.createQueryBuilder("lead").where("lead.id IN (:...idList)", { idList }).getMany();
        const entityMap = new Map(fullEntities.map((e) => [e.id, e]));
        const orderedEntities = idRows.reverse().map((r) => entityMap.get(r.id)).filter(Boolean);
        leads = orderedEntities.map(mapEntityToLead);
      }
    } else {
      const idQb = qb.clone().select("lead.id", "id");
      const activeFilterCount = (indArr.length > 0 ? 1 : 0) + (empArr.length > 0 ? 1 : 0) + (revArr.length > 0 ? 1 : 0) + (countryArr.length > 0 ? 1 : 0) + (senArr.length > 0 ? 1 : 0) + (deptArr.length > 0 ? 1 : 0) + (fundArr.length > 0 ? 1 : 0) + (minScore > 0 ? 1 : 0);
      if (activeFilterCount >= 1) {
        if (revArr.length > 0) {
          idQb.useIndex("idx_rev_emp_ind");
        } else if (indArr.length > 0 && empArr.length > 0) {
          idQb.useIndex("idx_ind_emp_score");
        } else if (indArr.length > 0) {
          idQb.useIndex("idx_cov_leads");
        } else if (deptArr.length > 0) {
          idQb.useIndex("idx_cov_dept");
        } else if (empArr.length > 0) {
          idQb.useIndex("idx_cov_emp_rev");
        } else if (senArr.length > 0) {
          idQb.useIndex("idx_cov_sen_score");
        }
      }
      if (safePage <= 5 && sortBy === "buying_intent_score") {
        qb.skip(offset).take(safePageSize);
        const entities = await qb.getMany();
        leads = entities.map(mapEntityToLead);
      } else {
        const idRows = await idQb.orderBy(sortCol, sortDirection).addOrderBy("lead.id", "ASC").skip(offset).take(safePageSize).getRawMany();
        if (idRows.length > 0) {
          const idList = idRows.map((r) => r.id);
          const fullEntities = await leadRepo.createQueryBuilder("lead").where("lead.id IN (:...idList)", { idList }).getMany();
          const entityMap = new Map(fullEntities.map((e) => [e.id, e]));
          const orderedEntities = idRows.map((r) => entityMap.get(r.id)).filter(Boolean);
          leads = orderedEntities.map(mapEntityToLead);
        }
      }
    }
  } catch (err) {
    console.warn("Optimized deferred pagination fallback:", err.message);
    qb.orderBy(sortCol, sortDirection).addOrderBy("lead.id", "ASC").skip(offset).take(safePageSize);
    const entities = await qb.getMany();
    leads = entities.map(mapEntityToLead);
  }
  const verifiedRatio = leads.length > 0 ? Math.round(leads.filter((l) => l.verificationStatus === "Verified").length / leads.length * 100) : globals.verifiedRatio;
  let avgIntentScore = globals.avgIntentScore;
  if (minScore > 0) {
    const intentHistogram = {
      72: 39460,
      73: 39737,
      74: 39898,
      75: 39935,
      76: 39758,
      77: 40070,
      78: 39739,
      79: 40162,
      80: 39773,
      81: 39787,
      82: 39477,
      83: 39851,
      84: 39940,
      85: 40028,
      86: 39852,
      87: 39541,
      88: 39699,
      89: 39815,
      90: 39887,
      91: 40026,
      92: 39962,
      93: 39586,
      94: 39816,
      95: 39809,
      96: 39986,
      97: 40089
    };
    let scoreSum = 0;
    let scoreCount = 0;
    for (let s = minScore; s <= 100; s++) {
      if (intentHistogram[s]) {
        scoreSum += s * intentHistogram[s];
        scoreCount += intentHistogram[s];
      }
    }
    avgIntentScore = scoreCount > 0 ? Math.round(scoreSum / scoreCount) : 95;
  } else if (leads.length > 0) {
    avgIntentScore = Math.round(leads.reduce((sum, l) => sum + (l.buyingIntentScore || 0), 0) / leads.length);
  }
  const totalDatabaseRecords = globals.totalDatabaseRecords || totalMatches;
  const facets = {
    industries: {},
    employeeRanges: {},
    revenueRanges: {},
    countries: {},
    seniorities: {},
    departments: {},
    verificationStatuses: {},
    fundingStages: {},
    techStack: {}
  };
  return {
    leads,
    pagination: {
      page: safePage,
      pageSize: safePageSize,
      totalCatalogRows: totalMatches,
      totalPages: Math.max(1, Math.ceil(totalMatches / safePageSize)),
      estimatedGlobalMatches: totalMatches,
      totalDatabaseRecords
    },
    metrics: {
      verifiedRatio,
      avgIntentScore,
      activeFiltersCount
    },
    facets
  };
}
async function batchInsertLeads(newLeads = []) {
  if (!Array.isArray(newLeads) || newLeads.length === 0) {
    throw new Error("No leads provided to ingest.");
  }
  const ds = await getLeadsDataSource();
  const leadRepo = ds.getRepository(Lead);
  let insertedCount = 0;
  const BATCH_CHUNK_SIZE = 1e3;
  for (let c = 0; c < newLeads.length; c += BATCH_CHUNK_SIZE) {
    const chunk = newLeads.slice(c, c + BATCH_CHUNK_SIZE);
    const entities = chunk.map((item, idx) => {
      const globalIdx = c + idx;
      const id = item.id || `lead_${Date.now()}_${globalIdx}_${Math.random().toString(36).substring(2, 7)}`;
      const domain = String(item.domain || "example.com").trim();
      const safeTrim = (v, maxLen, fallback = "") => {
        if (v === null || v === void 0) return fallback.slice(0, maxLen);
        const s = String(v).replace(/\0/g, "").trim();
        return (s || fallback).slice(0, maxLen);
      };
      return leadRepo.create({
        id,
        companyName: safeTrim(item.companyName || item.company, 255, "Enterprise Company"),
        domain: safeTrim(item.domain, 255, "example.com"),
        industry: safeTrim(item.industry, 128, "Enterprise Software & SaaS"),
        employeeRange: safeTrim(item.employeeRange, 64, "51-200"),
        employeeCount: Number(item.employeeCount) || 150,
        revenueRange: safeTrim(item.revenueRange, 64, "$10M - $50M"),
        annualRevenueUsd: Number(item.annualRevenueUsd) || 25e6,
        country: safeTrim(item.country, 128, "United States"),
        city: safeTrim(item.city, 128, "San Francisco, CA"),
        contactName: safeTrim(item.contactName || item.name, 255, "Decision Maker"),
        contactTitle: safeTrim(item.contactTitle || item.title, 255, "Director of Operations"),
        seniority: safeTrim(item.seniority, 64, "Director"),
        department: safeTrim(item.department, 128, "Executive Leadership"),
        contactEmail: safeTrim(item.contactEmail || item.email, 255, `contact_${globalIdx}@example.com`),
        contactPhone: safeTrim(item.contactPhone || item.phone, 64, "+1 (555) 019-2831"),
        linkedinUrl: safeTrim(item.linkedinUrl || `https://linkedin.com/company/${domain.replace(/\.[^/.]+$/, "")}`, 255, ""),
        verificationStatus: safeTrim(item.verificationStatus, 32, "Verified"),
        fundingStage: safeTrim(item.fundingStage, 64, "Series B"),
        techStack: Array.isArray(item.techStack) ? item.techStack : typeof item.techStack === "string" ? item.techStack.split(/[,;|]/).map((s) => s.trim()).filter(Boolean) : ["AWS", "Salesforce"],
        buyingIntentScore: Number(item.buyingIntentScore) || Math.floor(Math.random() * 25 + 75),
        hasDirectPhone: item.hasDirectPhone !== void 0 ? item.hasDirectPhone ? 1 : 0 : 1,
        isCustom: 1,
        isRecent: 1,
        source: safeTrim(item.source, 64, "mysql_b2b_database"),
        createdAt: item.createdAt ? new Date(item.createdAt) : /* @__PURE__ */ new Date()
      });
    });
    await ds.transaction(async (manager) => {
      await manager.getRepository(Lead).save(entities, { chunk: 500 });
      await queueLeadIndexChanges(manager, entities.map(({ id }) => id));
    });
    insertedCount += entities.length;
  }
  const totalRecords = await leadRepo.count();
  return {
    insertedCount,
    totalRecords
  };
}
async function fetchLeadsByIds(ids, userId) {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const cleanIds = Array.from(new Set(ids.map((id) => String(id).trim()).filter(Boolean)));
  if (cleanIds.length === 0) return [];
  const foundMap = /* @__PURE__ */ new Map();
  let remainingIds = [...cleanIds];
  const queryDsForIds = async (ds) => {
    if (!ds || !remainingIds.length) return;
    try {
      const repo = ds.getRepository(Lead);
      const CHUNK_SIZE = 500;
      for (let i = 0; i < remainingIds.length; i += CHUNK_SIZE) {
        const chunk = remainingIds.slice(i, i + CHUNK_SIZE);
        const entities = await repo.createQueryBuilder("lead").where("lead.id IN (:...chunk)", { chunk }).getMany();
        if (entities && entities.length > 0) {
          for (const ent of entities) {
            const mapped = mapEntityToLead(ent);
            mapped.isCustom = 0;
            mapped.isCore = 1;
            mapped.source = "core";
            foundMap.set(mapped.id, mapped);
          }
        }
      }
      remainingIds = cleanIds.filter((id) => !foundMap.has(id));
    } catch (err) {
      console.warn("Error reading from datasource shard in fetchLeadsByIds:", err.message);
    }
  };
  try {
    const ds2 = await getSecondaryDataSource();
    await queryDsForIds(ds2);
  } catch (_) {
  }
  if (remainingIds.length > 0) {
    try {
      const ds3 = await getTertiaryDataSource();
      await queryDsForIds(ds3);
    } catch (_) {
    }
  }
  if (remainingIds.length > 0) {
    try {
      const ds1 = await getPrimaryDataSource();
      await queryDsForIds(ds1);
    } catch (_) {
    }
  }
  if (remainingIds.length > 0) {
    try {
      const ds4 = await getDataSource();
      const CHUNK_SIZE = 500;
      for (let i = 0; i < remainingIds.length; i += CHUNK_SIZE) {
        const chunk = remainingIds.slice(i, i + CHUNK_SIZE);
        const placeholders = chunk.map(() => "?").join(",");
        const params = [...chunk];
        let queryStr = `SELECT * FROM custom_leads WHERE id IN (${placeholders})`;
        if (userId) {
          queryStr += ` AND (user_id = ? OR user_id = 'usr_superadmin' OR user_id IS NULL OR user_id = '')`;
          params.push(userId);
        }
        const customRows = await ds4.query(queryStr, params);
        if (customRows && customRows.length > 0) {
          for (const row of customRows) {
            const mapped = mapCustomRowToLead(row);
            mapped.isCustom = 1;
            mapped.isCore = 0;
            mapped.source = "manual_custom_lead";
            foundMap.set(mapped.id, mapped);
          }
        }
      }
      remainingIds = cleanIds.filter((id) => !foundMap.has(id));
    } catch (err) {
      console.warn("Error reading custom_leads from DB4 in fetchLeadsByIds:", err.message);
    }
  }
  const results = [];
  for (const id of cleanIds) {
    if (foundMap.has(id)) {
      results.push(foundMap.get(id));
    }
  }
  return results;
}

// server/routes/leadsRoutes.ts
var router3 = Router3();
router3.get("/revealed", requireJwtMiddleware, async (req, res) => {
  try {
    const ds = await getDataSource();
    const rows = await ds.query(
      "SELECT lead_id FROM user_revealed_leads WHERE user_id = ?",
      [req.user.id]
    );
    const leadIds = (rows || []).map((r) => String(r.lead_id));
    res.json({ success: true, leadIds });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to fetch revealed leads" });
  }
});
router3.post("/reveal", requireJwtMiddleware, async (req, res) => {
  try {
    const leadId = String(req.body?.leadId || "").trim();
    if (!leadId) {
      return res.status(400).json({ error: "leadId is required" });
    }
    const ds = await getDataSource();
    const existing = await ds.query(
      "SELECT lead_id FROM user_revealed_leads WHERE user_id = ? AND lead_id = ?",
      [req.user.id, leadId]
    );
    let user = req.user;
    const isAlreadyRevealed = existing && existing.length > 0;
    if (!isAlreadyRevealed) {
      const isUnlimited = user?.planId === "unlimited" || user?.role === "superadmin" || user?.isSuperAdmin;
      if (!isUnlimited && (user.creditsRemaining ?? 100) <= 0) {
        return res.status(403).json({ error: "Insufficient credits remaining. Please upgrade plan." });
      }
      user = await decrementUserCreditsInDb(req.user.id, 1);
      await ds.query(
        "INSERT IGNORE INTO user_revealed_leads (user_id, lead_id) VALUES (?, ?)",
        [req.user.id, leadId]
      );
    }
    res.json({
      success: true,
      leadId,
      alreadyRevealed: isAlreadyRevealed,
      user
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to reveal lead" });
  }
});
router3.get("/taxonomy", (_req, res) => {
  res.json(FILTER_TAXONOMY);
});
var landingPreviewCache = /* @__PURE__ */ new Map();
router3.get("/landing-preview", async (req, res) => {
  try {
    const clientIp = String(
      req.headers["x-forwarded-for"] || req.headers["x-real-ip"] || req.socket.remoteAddress || "unknown"
    ).split(",")[0].trim();
    const now = Date.now();
    const THIRTY_MINUTES_MS = 30 * 60 * 1e3;
    const cached2 = landingPreviewCache.get(clientIp);
    if (cached2 && now - cached2.timestamp < THIRTY_MINUTES_MS) {
      return res.json({
        leads: cached2.leads,
        clientIp,
        nextRotationInMs: THIRTY_MINUTES_MS - (now - cached2.timestamp)
      });
    }
    const randOffset = Math.floor(Math.random() * 3e6);
    const ds = await getTertiaryDataSource();
    const rawLeads = await ds.query(
      `SELECT id, company_name, domain, industry, employee_range,
              annual_revenue_usd, revenue_range, country, city,
              contact_name, contact_title, contact_email, contact_phone,
              buying_intent_score, verification_status
       FROM leads 
       WHERE contact_email IS NOT NULL AND company_name IS NOT NULL
       LIMIT 20 OFFSET ?`,
      [randOffset]
    );
    const formatted = (rawLeads || []).map((l) => ({
      id: l.id,
      companyName: l.company_name,
      domain: l.domain,
      industry: l.industry || "Business Services",
      employeeRange: l.employee_range || "51-200",
      contactName: l.contact_name || "Executive Contact",
      contactTitle: l.contact_title || "Director of Operations",
      contactEmail: l.contact_email,
      contactPhone: l.contact_phone,
      buyingIntentScore: Number(l.buying_intent_score) || 88,
      verificationStatus: l.verification_status || "Verified"
    }));
    landingPreviewCache.set(clientIp, {
      timestamp: now,
      leads: formatted
    });
    if (landingPreviewCache.size > 1e4) {
      for (const [ip, entry] of landingPreviewCache.entries()) {
        if (now - entry.timestamp > THIRTY_MINUTES_MS) {
          landingPreviewCache.delete(ip);
        }
      }
    }
    res.json({
      leads: formatted,
      clientIp,
      nextRotationInMs: THIRTY_MINUTES_MS
    });
  } catch (err) {
    console.error("Landing preview error:", err.message);
    res.status(500).json({ error: "Failed to fetch preview leads" });
  }
});
router3.get("/", async (req, res) => {
  const tStart = Date.now();
  try {
    const userId = req.user?.id ? String(req.user.id) : null;
    const result = await queryLeadsDatabase(req.query, userId);
    const elapsed = Date.now() - tStart;
    console.log(`[Lead Search] ${result.searchEngine || "mysql"} ${elapsed}ms`);
    res.json(result);
  } catch (error) {
    const elapsed = Date.now() - tStart;
    console.error(`[QUERY MONITOR ERROR] ${elapsed}ms:`, error);
    res.status(500).json({ error: "Failed to execute B2B database query" });
  }
});
router3.post("/by-ids", async (req, res) => {
  try {
    const { ids } = req.body || {};
    const userId = req.user?.id ? String(req.user.id) : null;
    const leads = await fetchLeadsByIds(ids || [], userId);
    res.json({ leads });
  } catch (err) {
    console.error("Error fetching leads by IDs:", err);
    res.status(500).json({ error: "Failed to fetch leads by IDs" });
  }
});
var leadsRoutes_default = router3;

// server/routes/savedListsRoutes.ts
import { Router as Router4 } from "express";
import { IsNull, QueryFailedError as QueryFailedError2 } from "typeorm";
var router4 = Router4();
router4.use(requireJwtMiddleware, (_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
function listOwnership(user) {
  const items = [{ userId: user.id }];
  if (user.isSuperAdmin || user.role === "superadmin") items.push({ userId: IsNull() });
  return items;
}
function ownedList(user, id) {
  return listOwnership(user).map((owner) => ({ ...owner, id }));
}
router4.get("/", async (req, res) => {
  try {
    const ds = await getDataSource();
    const listRepo = ds.getRepository(SavedList);
    const lists = await listRepo.find({ where: listOwnership(req.user), order: { createdAt: "DESC" } });
    res.json({
      lists: lists.map((l) => ({
        id: l.id,
        name: l.name,
        description: l.description,
        leadIds: Array.isArray(l.leadIds) ? l.leadIds : typeof l.leadIds === "string" ? JSON.parse(l.leadIds || "[]") : [],
        filterSummary: l.filterSummary,
        leadCount: l.leadCount,
        createdAt: l.createdAt,
        updatedAt: l.updatedAt
      }))
    });
  } catch (err) {
    console.error("Failed to get saved lists:", err);
    res.status(500).json({ error: err.message || "Failed to fetch saved lists" });
  }
});
router4.post("/", async (req, res) => {
  try {
    const body = req.body || {};
    const name = String(body.name || "").trim();
    if (!name) {
      return res.status(400).json({ error: "List name is required" });
    }
    const ds = await getDataSource();
    const listRepo = ds.getRepository(SavedList);
    const leadIds = Array.isArray(body.leadIds) ? body.leadIds : [];
    const listId = body.id && /^[a-zA-Z0-9_\-]+$/.test(body.id) ? body.id : `list_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const userId = String(req.user.id);
    const userPlan = (req.user?.planId || req.user?.plan || "free").toLowerCase();
    const userRole = (req.user?.role || "").toLowerCase();
    const isPaidOrSuperadmin = userRole === "superadmin" || userPlan.includes("growth") || userPlan.includes("scale") || userPlan.includes("unlimited") || userPlan.includes("pro") || userPlan.includes("starter");
    if (userId) {
      if (!isPaidOrSuperadmin) {
        const countRes = await ds.query(
          "SELECT COUNT(*) as count FROM saved_lists WHERE user_id = ?",
          [userId]
        );
        if (Number(countRes[0]?.count || 0) >= 5) {
          return res.status(403).json({
            error: "Free accounts are limited to 5 saved lists total. Delete an existing list or upgrade to a paid plan to create more."
          });
        }
        if (leadIds.length > 1e3) {
          return res.status(403).json({
            error: `Free plan limit: A saved list cannot exceed 1,000 leads (selected ${leadIds.length}). Upgrade to a paid plan for up to 5,000 leads per list.`
          });
        }
      } else {
        const lifetimeRes = await ds.query(
          "SELECT COUNT(*) as count FROM saved_lists WHERE user_id = ?",
          [userId]
        );
        if (Number(lifetimeRes[0]?.count || 0) >= 1e3) {
          return res.status(403).json({
            error: "Lifetime limit reached: You have reached the maximum limit of 1,000 saved lists for your account."
          });
        }
        const dailyRes = await ds.query(
          "SELECT COUNT(*) as count FROM saved_lists WHERE user_id = ? AND created_at >= CURDATE()",
          [userId]
        );
        if (Number(dailyRes[0]?.count || 0) >= 50) {
          return res.status(403).json({
            error: "Daily limit reached: You can create up to 50 saved lists per day on your plan. This resets daily at midnight."
          });
        }
        if (leadIds.length > 5e3) {
          return res.status(403).json({
            error: `List capacity reached: A saved list cannot exceed 5,000 leads (selected ${leadIds.length}).`
          });
        }
      }
    }
    const now = /* @__PURE__ */ new Date();
    const newList = listRepo.create({
      id: listId,
      userId,
      name,
      description: body.description ? String(body.description).trim() : null,
      leadIds,
      filterSummary: body.filterSummary ? String(body.filterSummary).trim() : "Custom Selected B2B Leads",
      leadCount: leadIds.length || Number(body.leadCount) || 0,
      createdAt: now,
      updatedAt: now
    });
    try {
      await listRepo.insert(newList);
    } catch (error) {
      if (error instanceof QueryFailedError2 && "code" in error.driverError && error.driverError.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "That saved list ID already exists." });
      }
      throw error;
    }
    const saved = newList;
    res.status(201).json({
      success: true,
      list: {
        id: saved.id,
        name: saved.name,
        description: saved.description,
        leadIds: saved.leadIds || [],
        filterSummary: saved.filterSummary,
        leadCount: saved.leadCount,
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt
      }
    });
  } catch (err) {
    console.error("Failed to save list:", err);
    res.status(500).json({ error: err.message || "Failed to save list" });
  }
});
router4.post("/:id/leads", async (req, res) => {
  try {
    const listId = req.params.id;
    const body = req.body || {};
    const newLeadIds = Array.isArray(body.leadIds) ? body.leadIds.map((id) => String(id)) : [];
    if (!newLeadIds.length) {
      return res.status(400).json({ error: "No lead IDs provided to add." });
    }
    const ds = await getDataSource();
    const listRepo = ds.getRepository(SavedList);
    const list = await listRepo.findOne({ where: ownedList(req.user, listId) });
    if (!list) {
      return res.status(404).json({ error: "Saved list not found" });
    }
    const existingIds = Array.isArray(list.leadIds) ? list.leadIds : typeof list.leadIds === "string" ? JSON.parse(list.leadIds || "[]") : [];
    const mergedSet = /* @__PURE__ */ new Set([...existingIds, ...newLeadIds]);
    const mergedArray = Array.from(mergedSet);
    const addedCount = mergedArray.length - existingIds.length;
    const userPlan = (req.user?.planId || req.user?.plan || "free").toLowerCase();
    const userRole = (req.user?.role || "").toLowerCase();
    const isPaidOrSuperadmin = userRole === "superadmin" || userPlan.includes("growth") || userPlan.includes("scale") || userPlan.includes("unlimited") || userPlan.includes("pro") || userPlan.includes("starter");
    const maxLeadsAllowed = isPaidOrSuperadmin ? 5e3 : 1e3;
    if (mergedArray.length > maxLeadsAllowed) {
      return res.status(403).json({
        error: isPaidOrSuperadmin ? `List capacity reached: Adding ${newLeadIds.length} leads would exceed the maximum limit of 5,000 leads per list (currently ${existingIds.length}).` : `Free plan limit: Adding ${newLeadIds.length} leads would exceed the 1,000 leads limit for this list (currently ${existingIds.length}). Upgrade to a paid plan for up to 5,000 leads per list.`
      });
    }
    list.leadIds = mergedArray;
    list.leadCount = mergedArray.length;
    const saved = await listRepo.save(list);
    await ds.query(
      "UPDATE saved_lists SET lead_ids = ?, lead_count = ?, updated_at = NOW() WHERE id = ?",
      [JSON.stringify(mergedArray), mergedArray.length, listId]
    ).catch(() => {
    });
    res.json({
      success: true,
      addedCount,
      list: {
        id: saved.id,
        name: saved.name,
        description: saved.description,
        leadIds: saved.leadIds || [],
        filterSummary: saved.filterSummary,
        leadCount: saved.leadCount,
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt
      }
    });
  } catch (err) {
    console.error("Failed to add leads to list:", err);
    res.status(500).json({ error: err.message || "Failed to add leads to list" });
  }
});
router4.delete("/:id/leads", async (req, res) => {
  try {
    const listId = req.params.id;
    const body = req.body || {};
    const leadIdsToRemove = Array.isArray(body.leadIds) ? body.leadIds.map((id) => String(id)) : [];
    if (!leadIdsToRemove.length) {
      return res.status(400).json({ error: "No lead IDs provided to remove." });
    }
    const ds = await getDataSource();
    const listRepo = ds.getRepository(SavedList);
    const list = await listRepo.findOne({ where: ownedList(req.user, listId) });
    if (!list) {
      return res.status(404).json({ error: "Saved list not found" });
    }
    const removeSet = new Set(leadIdsToRemove);
    const existingIds = Array.isArray(list.leadIds) ? list.leadIds : typeof list.leadIds === "string" ? JSON.parse(list.leadIds || "[]") : [];
    const updatedIds = existingIds.filter((id) => !removeSet.has(String(id)));
    list.leadIds = updatedIds;
    list.leadCount = updatedIds.length;
    const saved = await listRepo.save(list);
    await ds.query(
      "UPDATE saved_lists SET lead_ids = ?, lead_count = ?, updated_at = NOW() WHERE id = ?",
      [JSON.stringify(updatedIds), updatedIds.length, listId]
    ).catch(() => {
    });
    res.json({
      success: true,
      removedCount: existingIds.length - updatedIds.length,
      list: {
        id: saved.id,
        name: saved.name,
        description: saved.description,
        leadIds: saved.leadIds || [],
        filterSummary: saved.filterSummary,
        leadCount: saved.leadCount,
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt
      }
    });
  } catch (err) {
    console.error("Failed to batch remove leads from list:", err);
    res.status(500).json({ error: err.message || "Failed to remove leads from list" });
  }
});
router4.delete("/:id/leads/:leadId", async (req, res) => {
  try {
    const listId = req.params.id;
    const leadId = req.params.leadId;
    const ds = await getDataSource();
    const listRepo = ds.getRepository(SavedList);
    const list = await listRepo.findOne({ where: ownedList(req.user, listId) });
    if (!list) {
      return res.status(404).json({ error: "Saved list not found" });
    }
    const existingIds = Array.isArray(list.leadIds) ? list.leadIds : typeof list.leadIds === "string" ? JSON.parse(list.leadIds || "[]") : [];
    const updatedIds = existingIds.filter((id) => String(id) !== String(leadId));
    list.leadIds = updatedIds;
    list.leadCount = updatedIds.length;
    const saved = await listRepo.save(list);
    await ds.query(
      "UPDATE saved_lists SET lead_ids = ?, lead_count = ?, updated_at = NOW() WHERE id = ?",
      [JSON.stringify(updatedIds), updatedIds.length, listId]
    ).catch(() => {
    });
    res.json({
      success: true,
      list: {
        id: saved.id,
        name: saved.name,
        description: saved.description,
        leadIds: saved.leadIds || [],
        filterSummary: saved.filterSummary,
        leadCount: saved.leadCount,
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt
      }
    });
  } catch (err) {
    console.error("Failed to remove lead from list:", err);
    res.status(500).json({ error: err.message || "Failed to remove lead from list" });
  }
});
router4.delete("/:id", async (req, res) => {
  try {
    const targetId = req.params.id;
    const ds = await getDataSource();
    const listRepo = ds.getRepository(SavedList);
    const targetList = await listRepo.findOne({ where: ownedList(req.user, targetId) });
    if (!targetList) return res.status(404).json({ error: "Saved list not found." });
    await listRepo.delete(targetList.id);
    try {
      const ds2 = SecondaryDataSource;
      if (ds2 && ds2.isInitialized) {
        await ds2.query("DELETE FROM saved_lists WHERE id = ? AND user_id <=> ?", [targetId, targetList.userId ?? null]).catch(() => {
        });
      }
    } catch {
    }
    res.json({ success: true, deleted: true, id: targetId });
  } catch (err) {
    console.error("Failed to delete list from database:", err);
    res.status(500).json({ error: err.message || "Failed to delete list from database" });
  }
});
router4.put("/:id", async (req, res) => {
  try {
    const targetId = req.params.id;
    const { name, description } = req.body || {};
    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: "List name cannot be empty." });
    }
    const ds = await getDataSource();
    const listRepo = ds.getRepository(SavedList);
    const targetList = await listRepo.findOne({ where: ownedList(req.user, targetId) });
    if (!targetList) {
      return res.status(404).json({ error: "Saved list not found." });
    }
    targetList.name = String(name).trim();
    if (description !== void 0) {
      targetList.description = String(description).trim();
    }
    targetList.updatedAt = /* @__PURE__ */ new Date();
    const saved = await listRepo.save(targetList);
    await ds.query(
      "UPDATE saved_lists SET name = ?, description = ?, updated_at = NOW() WHERE id = ?",
      [saved.name, saved.description, targetId]
    ).catch(() => {
    });
    try {
      const ds2 = SecondaryDataSource;
      if (ds2 && ds2.isInitialized) {
        await ds2.query(
          "UPDATE saved_lists SET name = ?, description = ?, updated_at = NOW() WHERE id = ? AND user_id <=> ?",
          [saved.name, saved.description, targetId, targetList.userId ?? null]
        ).catch(() => {
        });
      }
    } catch {
    }
    res.json({
      success: true,
      list: {
        id: saved.id,
        name: saved.name,
        description: saved.description,
        leadIds: Array.isArray(saved.leadIds) ? saved.leadIds : typeof saved.leadIds === "string" ? JSON.parse(saved.leadIds || "[]") : [],
        filterSummary: saved.filterSummary,
        leadCount: saved.leadCount,
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt
      },
      message: "Saved list updated successfully."
    });
  } catch (err) {
    console.error("Failed to update saved list:", err);
    res.status(500).json({ error: err.message || "Failed to update saved list" });
  }
});
var savedListsRoutes_default = router4;

// server/routes/adminRoutes.ts
import { Router as Router5 } from "express";

// server/adminAnalytics.ts
var customer = `COALESCE(u.is_super_admin, 0) = 0`;
async function getCustomerActivity() {
  const db = await getDataSource();
  const [summary] = await db.query(`
    SELECT DATE_FORMAT(CURRENT_DATE, '%Y-%m-%d') AS today,
      COUNT(*) AS customers,
      COUNT(CASE WHEN u.payment_status = 'paid' THEN 1 END) AS paid,
      COUNT(CASE WHEN u.payment_status = 'paid' AND u.is_deactivated = 0 THEN 1 END) AS subscriptions,
      COALESCE(SUM(CASE WHEN u.payment_status = 'paid' AND u.is_deactivated = 0 THEN u.amount_paid END), 0) AS mrr,
      COALESCE(SUM(u.credits_used_today), 0) AS credits
    FROM users u WHERE ${customer}`);
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = /* @__PURE__ */ new Date(summary.today + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() - 6 + i);
    return { day: date.toISOString().slice(0, 10), signups: 0, logins: 0, customersSignedIn: 0, paymentsUsd: 0 };
  });
  const range = [days[0].day, summary.today];
  const [registrations, sessions, payments] = await Promise.all([
    db.query(`SELECT DATE_FORMAT(u.created_at, '%Y-%m-%d') AS day, COUNT(*) AS signups
      FROM users u WHERE ${customer} AND u.created_at >= ? AND u.created_at < DATE_ADD(?, INTERVAL 1 DAY)
      GROUP BY day`, range),
    db.query(`SELECT DATE_FORMAT(l.timestamp, '%Y-%m-%d') AS day, COUNT(*) AS logins,
        COUNT(DISTINCT l.user_id) AS customersSignedIn
      FROM user_logins l JOIN users u ON u.id = l.user_id WHERE ${customer}
        AND l.timestamp >= ? AND l.timestamp < DATE_ADD(?, INTERVAL 1 DAY) GROUP BY day`, range),
    db.query(`SELECT DATE_FORMAT(p.date, '%Y-%m-%d') AS day, SUM(p.amount) AS paymentsUsd
      FROM user_purchases p JOIN users u ON u.id = p.user_id WHERE ${customer}
        AND p.status = 'Completed' AND p.currency = 'USD'
        AND p.date >= ? AND p.date < DATE_ADD(?, INTERVAL 1 DAY) GROUP BY day`, range)
  ]);
  for (const day of days) {
    const sessionsOnDay = sessions.find((r) => r.day === day.day);
    day.signups = Number(registrations.find((r) => r.day === day.day)?.signups ?? 0);
    day.logins = Number(sessionsOnDay?.logins ?? 0);
    day.customersSignedIn = Number(sessionsOnDay?.customersSignedIn ?? 0);
    day.paymentsUsd = Number(payments.find((r) => r.day === day.day)?.paymentsUsd ?? 0);
  }
  return {
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    days,
    totalUsers: Number(summary.customers),
    paidUsers: Number(summary.paid),
    freeUsers: Number(summary.customers) - Number(summary.paid),
    activeSubscriptions: Number(summary.subscriptions),
    totalRevenue: Number(summary.mrr),
    totalCreditsUsedToday: Number(summary.credits)
  };
}
async function countRows(db, table) {
  if (!db) return null;
  try {
    const [row] = await db.query(`SELECT COUNT(*) AS records FROM ${table}`);
    return Number(row.records);
  } catch {
    return null;
  }
}
async function measureCluster() {
  const appDb = await getDataSource();
  const [db1, db2, db3, db4, db4Custom] = await Promise.all([
    getPrimaryDataSource().then((db) => countRows(db, "leads")),
    getSecondaryDataSource().then((db) => countRows(db, "leads")),
    getTertiaryDataSource().then((db) => countRows(db, "leads")),
    countRows(appDb, "leads"),
    countRows(appDb, "custom_leads")
  ]);
  const total = db1 === null || db2 === null || db3 === null || db4 === null ? null : db1 + db2 + db3 + db4;
  return {
    countedAt: (/* @__PURE__ */ new Date()).toISOString(),
    totalDatabaseLeads: total,
    customImportedLeads: db4Custom,
    clusterNodes: { db1, db2, db3, db4, db4Custom, total }
  };
}
var clusterSnapshot;
var pendingCount;
async function getClusterVolume() {
  if (clusterSnapshot && Date.now() - Date.parse(clusterSnapshot.countedAt) < 6e4) return clusterSnapshot;
  if (!pendingCount) {
    pendingCount = measureCluster().then((snapshot) => {
      clusterSnapshot = snapshot;
      return snapshot;
    }).finally(() => {
      pendingCount = void 0;
    });
  }
  return pendingCount;
}

// server/routes/adminRoutes.ts
var router5 = Router5();
router5.get("/users", requireSuperAdminMiddleware, async (_req, res) => {
  try {
    const users = await getAllUsersForAdmin();
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router5.put("/users/:id", requireSuperAdminMiddleware, async (req, res) => {
  try {
    const updated = await updateUserByAdmin(req.params.id, req.body || {});
    res.json({ user: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
router5.get("/stats", requireDashboardPermission("overview"), async (req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    if (req.query.scope === "activity") return res.json(await getCustomerActivity());
    if (req.query.scope === "cluster") return res.json(await getClusterVolume());
    const [activity, cluster] = await Promise.all([getCustomerActivity(), getClusterVolume()]);
    res.json({ ...activity, ...cluster });
  } catch {
    res.status(503).json({ error: "Database analytics are temporarily unavailable." });
  }
});
router5.post("/leads/batch", requireDashboardPermission("ingestion"), async (req, res) => {
  try {
    const { leads, source, createList, listName } = req.body || {};
    const result = await batchInsertLeads(
      (leads || []).map((l) => ({ ...l, source: source || "superadmin_import" }))
    );
    let savedList = null;
    if (createList || listName) {
      try {
        const ds = await getDataSource();
        const listRepo = ds.getRepository(SavedList);
        const name = String(listName || `Imported List (${(/* @__PURE__ */ new Date()).toLocaleDateString()})`).trim();
        const targetIds = (leads || []).map((l) => l.id).filter(Boolean);
        const newList = listRepo.create({
          id: `list_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          userId: req.user?.id ? String(req.user.id) : null,
          name,
          description: `Imported via ${source || "spreadsheet"} on ${(/* @__PURE__ */ new Date()).toLocaleString()}`,
          leadIds: targetIds,
          filterSummary: `${result.insertedCount.toLocaleString()} Imported B2B Accounts`,
          leadCount: result.insertedCount
        });
        savedList = await listRepo.save(newList);
      } catch (listErr) {
        console.warn("Could not auto-create list for imported leads:", listErr);
      }
    }
    res.status(201).json({ ...result, list: savedList });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
router5.delete("/leads/:id", requireSuperAdminMiddleware, async (req, res) => {
  try {
    const targetId = req.params.id;
    if (!targetId) {
      return res.status(400).json({ error: "Lead ID required" });
    }
    const ds2 = await getLeadsDataSource();
    const leadRepo = ds2.getRepository(Lead);
    const existing = await leadRepo.findOne({ where: { id: targetId } });
    if (!existing) {
      const ds1 = await getDataSource();
      await ds1.query("DELETE FROM custom_leads WHERE id = ?", [targetId]).catch(() => {
      });
      return res.json({
        success: true,
        deleted: true,
        id: targetId,
        message: "Lead was not found in core database or was already removed."
      });
    }
    await ds2.transaction(async (manager) => {
      await manager.getRepository(Lead).delete(targetId);
      await queueLeadIndexChanges(manager, [targetId]);
    });
    try {
      const ds3 = await getDataSource();
      await ds3.query(
        `UPDATE saved_lists 
         SET lead_ids = JSON_REMOVE(lead_ids, JSON_UNQUOTE(JSON_SEARCH(lead_ids, 'one', ?))),
             lead_count = GREATEST(0, lead_count - 1)
         WHERE JSON_SEARCH(lead_ids, 'one', ?) IS NOT NULL`,
        [targetId, targetId]
      ).catch(() => {
      });
    } catch (listErr) {
      console.warn("Saved lists cleanup warning:", listErr);
    }
    try {
      if (typeof invalidateGlobalMetricsCache === "function") {
        invalidateGlobalMetricsCache();
      }
    } catch {
    }
    console.log(`[CORE DATABASE DELETION] Superadmin (${req.user?.email || "superadmin"}) permanently deleted core lead: ${targetId} (${existing.companyName}). Reflected across all accounts.`);
    res.json({
      success: true,
      deleted: true,
      id: targetId,
      companyName: existing.companyName,
      message: "Lead permanently deleted from the core database. This change is reflected platform-wide for all accounts."
    });
  } catch (err) {
    console.error("Failed to delete core database lead:", err);
    res.status(500).json({ error: err.message || "Failed to delete core database lead" });
  }
});
var activeIngestionJobs = /* @__PURE__ */ new Map();
router5.get("/leads/upload-progress/:jobId", requireDashboardPermission("ingestion"), (req, res) => {
  const job = activeIngestionJobs.get(req.params.jobId);
  if (!job || job.ownerId !== req.user.id && !req.user.isSuperAdmin) {
    return res.status(404).json({ error: "Ingestion task not found" });
  }
  res.json(job);
});
router5.post("/leads/upload-cancel/:jobId", requireDashboardPermission("ingestion"), (req, res) => {
  const job = activeIngestionJobs.get(req.params.jobId);
  if (job && (job.ownerId === req.user.id || req.user.isSuperAdmin)) {
    job.cancelRequested = true;
    job.status = "cancelled";
    return res.json({ success: true, message: "Ingestion cancellation requested." });
  }
  res.status(404).json({ error: "Task not found" });
});
router5.post("/leads/upload-stream", requireDashboardPermission("ingestion"), async (req, res) => {
  try {
    const { fileName, fileBase64, createList, listName } = req.body || {};
    if (!fileBase64) {
      return res.status(400).json({ error: "No file data received" });
    }
    const jobId = `job_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const job = {
      jobId,
      ownerId: req.user.id,
      fileName: fileName || "spreadsheet.xlsx",
      status: "parsing",
      processedRows: 0,
      totalRows: 0,
      percent: 0,
      insertedCount: 0,
      startTime: Date.now()
    };
    activeIngestionJobs.set(jobId, job);
    res.status(202).json({
      success: true,
      jobId,
      message: "Ingestion started in background. You can continue working in other tabs."
    });
    (async () => {
      try {
        console.log(`[FILE STREAM INGESTION ${jobId}] Processing: ${fileName}...`);
        let pureBase64 = fileBase64;
        const commaIdx = fileBase64.indexOf(",");
        if (commaIdx !== -1 && commaIdx < 100) {
          pureBase64 = fileBase64.slice(commaIdx + 1);
        }
        const buffer = Buffer.from(pureBase64, "base64");
        const clean = (val) => {
          if (val === null || val === void 0) return "";
          let s = String(val).trim().replace(/^["']|["']$/g, "");
          s = s.replace(/\0/g, "").trim();
          return s;
        };
        const cleanField = (val, maxLen, fallback = "") => {
          const s = clean(val);
          if (!s) return fallback.slice(0, maxLen);
          return s.slice(0, maxLen);
        };
        const rowsToInsert = [];
        const isZipArchive = buffer.length > 4 && buffer[0] === 80 && buffer[1] === 75;
        const isExcel = isZipArchive || String(fileName || "").endsWith(".xlsx") || String(fileName || "").endsWith(".xls");
        if (isExcel) {
          const XLSX = await import("xlsx");
          const workbook = XLSX.read(buffer, {
            type: "buffer",
            cellFormula: false,
            cellHTML: false,
            cellText: false
          });
          let activeSheet = null;
          for (const name of workbook.SheetNames) {
            const sheet = workbook.Sheets[name];
            if (sheet && sheet["!ref"]) {
              activeSheet = sheet;
              break;
            }
          }
          if (!activeSheet) {
            activeSheet = workbook.Sheets[workbook.SheetNames[0]];
          }
          const rawMatrix = XLSX.utils.sheet_to_json(activeSheet, { header: 1, defval: "" });
          if (rawMatrix.length < 2) {
            throw new Error("Spreadsheet does not contain data rows or headers.");
          }
          const rawHeaders = (rawMatrix[0] || []).map((h) => clean(h).toLowerCase());
          job.totalRows = rawMatrix.length - 1;
          job.status = "ingesting";
          for (let r = 1; r < rawMatrix.length; r++) {
            if (job.cancelRequested) {
              console.log(`[INGESTION ${jobId}] Ingestion cancelled by user at row ${r}`);
              job.status = "cancelled";
              return;
            }
            const rowArr = rawMatrix[r] || [];
            const rowObj = {};
            for (let col = 0; col < rawHeaders.length; col++) {
              const key = rawHeaders[col];
              if (key) rowObj[key] = clean(rowArr[col]);
            }
            const company = cleanField(
              rowObj.company || rowObj.companyname || rowObj["company name"] || rowObj.organization || rowObj.business || rowObj.account || rowArr[0],
              255,
              `Enterprise #${r}`
            );
            const domain = cleanField(
              rowObj.domain || rowObj.website || rowObj.url || rowObj["website domain"],
              255,
              company ? `${company.toLowerCase().replace(/[^a-z0-9]/g, "")}.com` : "company.io"
            );
            const industry = cleanField(rowObj.industry || rowObj.sector || rowObj.category, 128, "Business Services");
            const contactName = cleanField(
              rowObj.name || rowObj.contact || rowObj.contactname || rowObj["contact name"] || (rowObj["first name"] ? `${clean(rowObj["first name"])} ${clean(rowObj["last name"] || "")}`.trim() : ""),
              255,
              "Executive Decision Maker"
            );
            const contactTitle = cleanField(rowObj.title || rowObj.jobtitle || rowObj["job title"] || rowObj.role, 255, "Director of Operations");
            const contactEmail = cleanField(rowObj.email || rowObj.workemail || rowObj["contact email"] || rowObj["work email"], 255, `contact_${r}@${domain}`);
            const contactPhone = cleanField(rowObj.phone || rowObj.mobile || rowObj.directphone || rowObj["direct phone"], 64, "+1 (555) 019-3829");
            rowsToInsert.push({
              companyName: company,
              domain,
              industry,
              contactName,
              contactTitle,
              contactEmail,
              contactPhone,
              country: cleanField(rowObj.country || rowObj.nation, 128, "USA"),
              city: cleanField(rowObj.city || rowObj.location, 128, "San Francisco, CA"),
              employeeRange: cleanField(rowObj.employees || rowObj.employeerange || rowObj["employee range"], 64, "51-200"),
              employeeCount: Number(clean(rowObj.employeecount || rowObj["employee count"] || rowObj.size)) || 150,
              revenueRange: cleanField(rowObj.revenue || rowObj.revenuerange || rowObj["revenue range"], 64, "$10M - $50M"),
              annualRevenueUsd: Number(clean(rowObj.annualrevenue || rowObj["annual revenue"])) || 25e6,
              fundingStage: cleanField(rowObj.funding || rowObj.fundingstage, 64, "Series B"),
              buyingIntentScore: Number(clean(rowObj.intent || rowObj.intentscore)) || 90,
              techStack: ["AWS", "Salesforce"]
            });
          }
        } else {
          let isBinary = false;
          for (let b = 0; b < Math.min(100, buffer.length); b++) {
            if (buffer[b] === 0) {
              isBinary = true;
              break;
            }
          }
          if (isBinary) {
            throw new Error("Uploaded CSV file appears to be binary or corrupted. If this was an Excel (.xlsx) file renamed to .csv, please keep the original .xlsx extension.");
          }
          const textContent = buffer.toString("utf8");
          const lines = textContent.split(/\r?\n/).filter(Boolean);
          if (lines.length < 2) {
            throw new Error("CSV file does not contain enough rows.");
          }
          const delimiter = lines[0].includes("	") ? "	" : ",";
          const headers = lines[0].split(delimiter).map((h) => clean(h).toLowerCase());
          job.totalRows = lines.length - 1;
          job.status = "ingesting";
          for (let i = 1; i < lines.length; i++) {
            if (job.cancelRequested) {
              job.status = "cancelled";
              return;
            }
            const cols = lines[i].split(delimiter);
            const rowObj = {};
            headers.forEach((h, idx) => {
              rowObj[h] = clean(cols[idx]);
            });
            const company = cleanField(rowObj.company || rowObj.companyname || cols[0], 255, `Enterprise #${i}`);
            const domain = cleanField(rowObj.domain || rowObj.website, 255, "company.io");
            rowsToInsert.push({
              companyName: company,
              domain,
              industry: cleanField(rowObj.industry, 128, "Business Services"),
              contactName: cleanField(rowObj.name || rowObj.contact, 255, "Executive Decision Maker"),
              contactTitle: cleanField(rowObj.title, 255, "Director of Operations"),
              contactEmail: cleanField(rowObj.email, 255, `contact_${i}@${domain}`),
              contactPhone: cleanField(rowObj.phone, 64, "+1 (555) 019-3829"),
              country: cleanField(rowObj.country, 128, "USA"),
              city: cleanField(rowObj.city, 128, "San Francisco, CA"),
              employeeRange: cleanField(rowObj.employees, 64, "51-200"),
              revenueRange: cleanField(rowObj.revenue, 64, "$10M - $50M"),
              fundingStage: "Series B",
              buyingIntentScore: 88,
              techStack: ["AWS", "Salesforce"]
            });
          }
        }
        if (rowsToInsert.length === 0) {
          throw new Error("Zero valid lead records found in uploaded file.");
        }
        console.log(`[INGESTION ${jobId}] Inserting ${rowsToInsert.length.toLocaleString()} leads in chunks to MySQL...`);
        const CHUNK = 1e3;
        let totalInserted = 0;
        for (let c = 0; c < rowsToInsert.length; c += CHUNK) {
          if (job.cancelRequested) {
            job.status = "cancelled";
            console.log(`[INGESTION ${jobId}] Aborted during SQL insertion.`);
            return;
          }
          const currentChunk = rowsToInsert.slice(c, c + CHUNK);
          const resBatch = await batchInsertLeads(
            currentChunk.map((l) => ({ ...l, source: fileName || "spreadsheet" }))
          );
          totalInserted += resBatch.insertedCount;
          job.processedRows = Math.min(job.totalRows, c + currentChunk.length);
          job.insertedCount = totalInserted;
          job.percent = Math.min(100, Math.round(job.processedRows / job.totalRows * 100));
        }
        let savedList = null;
        if (createList || listName) {
          try {
            const ds = await getDataSource();
            const listRepo = ds.getRepository(SavedList);
            const name = String(listName || fileName?.replace(/\.[^/.]+$/, "") || `Imported List (${(/* @__PURE__ */ new Date()).toLocaleDateString()})`).trim();
            const targetIds = rowsToInsert.map((l) => l.id).filter(Boolean);
            const newList = listRepo.create({
              id: `list_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              userId: req.user?.id ? String(req.user.id) : null,
              name,
              description: `Imported from ${fileName || "spreadsheet"} (${totalInserted.toLocaleString()} leads)`,
              leadIds: targetIds,
              filterSummary: `${totalInserted.toLocaleString()} Leads from ${fileName || "File"}`,
              leadCount: totalInserted
            });
            savedList = await listRepo.save(newList);
            job.list = savedList;
          } catch (listErr) {
            console.warn("Could not auto-create list for imported leads:", listErr);
          }
        }
        job.status = "completed";
        job.percent = 100;
        console.log(`[INGESTION ${jobId}] Finished successfully! ${totalInserted.toLocaleString()} records committed to MySQL.`);
      } catch (err) {
        console.error(`[INGESTION ${jobId}] Failed:`, err);
        job.status = "error";
        job.error = err.message || "Processing failed";
      }
    })();
  } catch (err) {
    console.error("File stream ingestion error:", err);
    res.status(500).json({ error: err.message || "Server failed to process high-capacity file upload" });
  }
});
var adminRoutes_default = router5;

// server/routes/seoRoutes.ts
import { Router as Router6 } from "express";

// src/data/blog.js
var BLOG_SLUG_MAX_LENGTH = 120;
var BLOG_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
var BLOG_HEADING_LEVELS = [2, 3, 4];
var BLOG_BLOCK_OPTIONS = {
  Section: { tone: ["plain", "muted", "accent"], spacing: ["normal", "compact", "roomy"] },
  Columns: { ratio: ["balanced", "wide-left", "wide-right"] },
  Spacer: { size: ["medium", "small", "large"] },
  Callout: { tone: ["info", "highlight"] },
  Link: { style: ["text", "primary", "secondary"] }
};
var BLOG_DETAILS_FIELDS = {
  title: { label: "Post title", type: "text", maxLength: 160 },
  excerpt: { label: "Excerpt", type: "textarea", maxLength: 320 },
  author: { label: "Author", type: "text", maxLength: 100 },
  category: { label: "Category", type: "text", maxLength: 80 },
  tags: { label: "Tags (comma separated)", type: "text", maxLength: 300 },
  featuredImage: { label: "Featured image URL", type: "text", maxLength: 2048 },
  featuredImageAlt: { label: "Featured image alt text", type: "text", maxLength: 300 }
};
var EMPTY_BLOG_DETAILS = Object.fromEntries(
  Object.keys(BLOG_DETAILS_FIELDS).map((key) => [key, ""])
);
function blogVideoEmbed(value) {
  const source = blogWebUrl(value);
  if (!source) return void 0;
  const url = new URL(source);
  const host = url.hostname.replace(/^www\./, "");
  if (["youtube.com", "m.youtube.com", "youtu.be", "youtube-nocookie.com"].includes(host)) {
    const id = host === "youtu.be" ? url.pathname.slice(1) : url.pathname.startsWith("/embed/") ? url.pathname.slice(7) : url.pathname.startsWith("/shorts/") ? url.pathname.slice(8) : url.searchParams.get("v");
    return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? `https://www.youtube-nocookie.com/embed/${id}` : void 0;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname.match(/^\/(?:video\/)?(\d{5,12})\/?$/)?.[1];
    if (id) return `https://player.vimeo.com/video/${id}`;
  }
}
function getBlogTags(value = "") {
  return [...new Set(value.split(",").map((tag) => tag.trim()).filter(Boolean))];
}
function blogWebUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return void 0;
  }
}

// src/data/publicSeo.js
var EMPTY_PAGE_SEO = {
  title: "",
  description: "",
  imageUrl: "",
  indexable: true
};
var PAGE_SEO_LIMITS = {
  title: 150,
  description: 500,
  imageUrl: 2048
};

// src/data/sitePages.js
var PUBLIC_SITE_PAGES = {
  home: { id: "home", label: "Homepage", path: "/" },
  blog: { id: "blog", label: "Blog index", path: "/blog" }
};
var PAGE_CONTENT_FIELDS = {
  home: {
    title: { label: "Homepage headline", type: "text", maxLength: 160, defaultValue: "The High-Velocity B2B Intelligence Engine" },
    accent: { label: "Highlighted headline", type: "text", maxLength: 160, defaultValue: "Built for Modern Outbound Teams" },
    description: { label: "Homepage introduction", type: "textarea", maxLength: 500, defaultValue: "Filter 10M+ decision makers by intent signals, funding stages, technographics, and verified emails. Get 100 free credits refreshed every single day automatically." }
  },
  blog: {
    title: { label: "Blog index heading", type: "text", maxLength: 160, defaultValue: "LeadsArrow Blog" },
    description: { label: "Blog introduction", type: "textarea", maxLength: 500, defaultValue: "" }
  }
};
function defaultPageContent(id) {
  return {
    root: { props: Object.fromEntries(Object.entries(PAGE_CONTENT_FIELDS[id]).map(([key, field]) => [key, field.defaultValue])) },
    content: []
  };
}

// server/seo.ts
import { randomUUID as randomUUID3 } from "node:crypto";
import { serializeJsonLd } from "@power-seo/core";
import { createHeadTags } from "@power-seo/meta";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
var InvalidSeoSettings = class extends Error {
};
function validatePageSeo(input) {
  const value = { ...EMPTY_PAGE_SEO };
  if (input?.indexable !== void 0) value.indexable = input.indexable;
  if (typeof value.indexable !== "boolean") throw new InvalidSeoSettings("Choose an indexing setting.");
  for (const [field, limit] of Object.entries(PAGE_SEO_LIMITS)) {
    const key = field;
    const fieldValue = input?.[key] ?? EMPTY_PAGE_SEO[key];
    if (typeof fieldValue !== "string" || fieldValue.trim().length > limit) {
      throw new InvalidSeoSettings(`Check the ${field} field (maximum ${limit} characters).`);
    }
    value[key] = fieldValue.trim();
  }
  if (value.imageUrl) value.imageUrl = httpUrl(value.imageUrl, false);
  return value;
}
function httpUrl(value, homepage) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new InvalidSeoSettings("Enter a complete URL starting with https:// or http://.");
  }
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.hash) {
    throw new InvalidSeoSettings("Use an HTTP or HTTPS URL without credentials or a fragment.");
  }
  if (homepage && (url.pathname !== "/" || url.search)) {
    throw new InvalidSeoSettings("The canonical homepage must be the root URL of your website.");
  }
  return url.href;
}
function validateSettings(input) {
  function field(key, max, required = false) {
    const value = input?.[key];
    if (typeof value !== "string" || value.trim().length > max || required && !value.trim()) {
      throw new InvalidSeoSettings(`Check the ${key} field (maximum ${max} characters).`);
    }
    return value.trim();
  }
  const image = field("imageUrl", 2048);
  const verification = field("verification", 256);
  if (verification && !/^[\w-]+$/.test(verification)) {
    throw new InvalidSeoSettings("Paste only the verification code from the Google HTML tag.");
  }
  if (typeof input?.indexable !== "boolean") throw new InvalidSeoSettings("Choose an indexing setting.");
  return {
    title: field("title", 150, true),
    description: field("description", 500, true),
    siteUrl: httpUrl(field("siteUrl", 2048, true), true),
    imageUrl: image ? httpUrl(image, false) : "",
    verification,
    indexable: input.indexable
  };
}
function settingsFile() {
  return process.env.SEO_SETTINGS_FILE || path.join(homedir(), ".leadsarrow", "seo.json");
}
function defaultSeoSettings() {
  let siteUrl = "https://aliceblue-kudu-967560.hostingersite.com/";
  if (process.env.APP_URL) {
    try {
      siteUrl = new URL(httpUrl(process.env.APP_URL.trim(), false)).origin + "/";
    } catch {
    }
  }
  return {
    title: "LeadsArrow | B2B Lead Finder & Company Database",
    description: "Find B2B decision makers by industry, location and buying intent. Discover verified business contacts and organize prospect lists with LeadsArrow.",
    siteUrl,
    imageUrl: "",
    verification: "",
    indexable: true
  };
}
async function readSeoSettings() {
  try {
    return validateSettings(JSON.parse(await readFile(settingsFile(), "utf8")));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return defaultSeoSettings();
  }
}
var lastPublished;
var reportedReadFailure = false;
async function readPublicSeoSettings() {
  try {
    lastPublished = await readSeoSettings();
    reportedReadFailure = false;
    return lastPublished;
  } catch {
    if (!reportedReadFailure) console.warn("Unable to read published SEO settings; serving fallback metadata.");
    reportedReadFailure = true;
    return lastPublished ?? { ...defaultSeoSettings(), indexable: false };
  }
}
async function readBlogIndexSeo() {
  try {
    return validatePageSeo(JSON.parse(await readFile(settingsFile() + ".blog-index", "utf8")));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return { ...EMPTY_PAGE_SEO };
  }
}
async function writeBlogIndexSeo(input) {
  const settings = validatePageSeo(input);
  await writeSeoFile(settingsFile() + ".blog-index", settings);
  return settings;
}
async function writeSeoFile(file, settings) {
  await mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.${randomUUID3()}.tmp`;
  try {
    await writeFile(temporary, JSON.stringify(settings), { flag: "wx", mode: 384 });
    await rename(temporary, file);
  } finally {
    await rm(temporary, { force: true });
  }
}
async function writeSeoSettings(input) {
  const settings = validateSettings(input);
  await writeSeoFile(settingsFile(), settings);
  lastPublished = settings;
  return settings;
}
function escapeMarkup(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function renderSeoHead(template, settings, indexable, article) {
  const { siteUrl, imageUrl, verification, title, description } = settings;
  const homepage = new URL("/", siteUrl).href;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": homepage + "#organization", name: "LeadsArrow", url: homepage },
      { "@type": "WebSite", name: "LeadsArrow", url: homepage, publisher: { "@id": homepage + "#organization" } },
      ...article ? [{
        "@type": "BlogPosting",
        headline: title,
        description,
        url: siteUrl,
        datePublished: article.publishedAt,
        publisher: { "@id": homepage + "#organization" },
        ...imageUrl ? { image: imageUrl } : {}
      }] : []
    ]
  };
  const metadata = createHeadTags({
    title,
    description,
    canonical: siteUrl,
    robots: { index: indexable, follow: true },
    openGraph: {
      type: article ? "article" : "website",
      siteName: "LeadsArrow",
      url: siteUrl,
      title,
      description,
      images: imageUrl ? [{ url: imageUrl }] : void 0
    },
    twitter: {
      cardType: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      image: imageUrl || void 0
    },
    additionalMetaTags: verification ? [{ name: "google-site-verification", content: verification }] : void 0
  });
  const structuredData = `<script type="application/ld+json">${serializeJsonLd(graph)}</script>`;
  return template.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, () => `${metadata}
    ${structuredData}`);
}
function renderSitemap(urls) {
  const entries = urls.map((url) => `<url><loc>${escapeMarkup(url)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

// server/publicSeo.ts
var { home: HOME, blog: BLOG } = PUBLIC_SITE_PAGES;
var BLOG_DEFAULTS = {
  title: "LeadsArrow Blog",
  description: "Articles on B2B prospecting, lead research, and sales workflows.",
  imageUrl: ""
};
var POST_KEY = /^post:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/;
var PUBLISHED = "published_at IS NOT NULL AND published_data IS NOT NULL AND deleted_at IS NULL";
var POST_COLUMNS = "id, slug, revision, published_at AS publishedAt, JSON_EXTRACT(published_data, '$.root.props') AS properties";
var PublicSeoPageNotFound = class extends Error {
};
var PublicSeoConflict = class extends Error {
};
function validPublicSlug(slug) {
  return slug.length <= BLOG_SLUG_MAX_LENGTH && BLOG_SLUG_PATTERN.test(slug);
}
function postPath(slug) {
  return `/blog/${slug}`;
}
function properties(post) {
  return (typeof post.properties === "string" ? JSON.parse(post.properties) : post.properties) ?? {};
}
function postDefaults(props) {
  return {
    title: props.title || "LeadsArrow Blog",
    description: props.excerpt || "",
    imageUrl: blogWebUrl(props.featuredImage) || ""
  };
}
function postEditorSettings(post, home) {
  const props = properties(post);
  let seo;
  try {
    seo = validatePageSeo(props.seo ?? null);
  } catch {
    seo = { ...EMPTY_PAGE_SEO, indexable: false };
  }
  return {
    ...seo,
    siteUrl: new URL(postPath(post.slug), home.siteUrl).href,
    verification: "",
    fallback: postDefaults(props),
    revision: post.revision
  };
}
function effectiveSettings(editor) {
  const { fallback, title, description, imageUrl, siteUrl, verification, indexable } = editor;
  return {
    title: title || fallback?.title || "",
    description: description || fallback?.description || "",
    imageUrl: imageUrl || fallback?.imageUrl || "",
    siteUrl,
    verification,
    indexable
  };
}
async function blogIndexEditorSettings(home) {
  return {
    ...await readBlogIndexSeo(),
    siteUrl: new URL(BLOG.path, home.siteUrl).href,
    verification: "",
    fallback: BLOG_DEFAULTS
  };
}
async function findPublishedPost(key, value) {
  if (!AppDataSource.isInitialized) return void 0;
  const db = await getDataSource();
  const [post] = await db.query(
    `SELECT ${POST_COLUMNS} FROM blog_posts WHERE ${PUBLISHED} AND ${key} = ?`,
    [value]
  );
  return post && validPublicSlug(post.slug) ? post : void 0;
}
async function listPublishedPosts() {
  if (!AppDataSource.isInitialized) return [];
  const db = await getDataSource();
  const posts = await db.query(
    `SELECT ${POST_COLUMNS} FROM blog_posts WHERE ${PUBLISHED} ORDER BY published_at DESC, slug`
  );
  return posts.filter((post) => validPublicSlug(post.slug));
}
async function listSeoPages() {
  const posts = await listPublishedPosts();
  return [
    HOME,
    BLOG,
    ...posts.map((post) => ({ id: `post:${post.id}`, label: postDefaults(properties(post)).title, path: postPath(post.slug) }))
  ];
}
function readPageKey(value) {
  if (value === void 0 || value === HOME.id) return { type: "home" };
  if (value === BLOG.id) return { type: "blog" };
  const match = typeof value === "string" ? POST_KEY.exec(value) : null;
  if (match) return { type: "post", id: match[1] };
  throw new InvalidSeoSettings("Select a public page from the SEO page list.");
}
async function readSeoPage(value) {
  const page = readPageKey(value);
  if (page.type === "home") return readSeoSettings();
  const home = await readPublicSeoSettings();
  if (page.type === "blog") return blogIndexEditorSettings(home);
  const post = await findPublishedPost("id", page.id);
  if (!post) throw new PublicSeoPageNotFound("Select a published blog post.");
  return postEditorSettings(post, home);
}
async function writeSeoPage(value, input) {
  const page = readPageKey(value);
  if (page.type === "home") return writeSeoSettings(input);
  const home = await readPublicSeoSettings();
  const seo = validatePageSeo(input);
  if (page.type === "blog") {
    await writeBlogIndexSeo(seo);
    return blogIndexEditorSettings(home);
  }
  const post = await findPublishedPost("id", page.id);
  if (!post) throw new PublicSeoPageNotFound("Select a published blog post.");
  if (input.revision !== post.revision) throw new PublicSeoConflict("This post changed. Reload its SEO settings before publishing.");
  const db = await getDataSource();
  const encoded = JSON.stringify(seo);
  const result = await db.query(`
    UPDATE blog_posts
       SET published_data = JSON_SET(published_data, '$.root.props.seo', JSON_EXTRACT(?, '$')),
           draft_data = JSON_SET(draft_data, '$.root.props.seo', JSON_EXTRACT(?, '$')),
           revision = revision + 1, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND revision = ? AND ${PUBLISHED}
  `, [encoded, encoded, post.id, post.revision]);
  if (!result.affectedRows) throw new PublicSeoConflict("This post changed. Reload its SEO settings before publishing.");
  return postEditorSettings({ ...post, properties: { ...properties(post), seo }, revision: post.revision + 1 }, home);
}
async function readPublicBlogIndexSeo(home) {
  try {
    return effectiveSettings(await blogIndexEditorSettings(home));
  } catch {
    return effectiveSettings({
      ...EMPTY_PAGE_SEO,
      indexable: false,
      fallback: BLOG_DEFAULTS,
      siteUrl: new URL(BLOG.path, home.siteUrl).href,
      verification: ""
    });
  }
}
async function readPublicPostSeo(slug, home) {
  if (!validPublicSlug(slug)) return null;
  const post = await findPublishedPost("slug", slug);
  return post ? { settings: effectiveSettings(postEditorSettings(post, home)), publishedAt: post.publishedAt } : null;
}
async function listIndexableUrls(home) {
  const blog = await readPublicBlogIndexSeo(home);
  const urls = [home, blog].filter((page) => page.indexable).map((page) => page.siteUrl);
  try {
    const posts = await listPublishedPosts();
    urls.push(...posts.map((post) => postEditorSettings(post, home)).filter((page) => page.indexable).map((page) => page.siteUrl));
  } catch (error) {
    console.warn("[SEO] Published post URLs unavailable:", error instanceof Error ? error.message : error);
  }
  return urls;
}

// server/routes/seoRoutes.ts
var router6 = Router6();
router6.use(requireDashboardPermission("seo"), (req, res, next) => {
  if (req.user?.isDeactivated) {
    res.status(403).json({ error: "Account is deactivated.", isDeactivated: true });
    return;
  }
  res.set("Cache-Control", "no-store");
  next();
});
function seoHandler(operation) {
  return async (req, res) => {
    try {
      res.json(await operation(req));
    } catch (error) {
      if (error instanceof InvalidSeoSettings) {
        res.status(400).json({ error: error.message });
      } else if (error instanceof PublicSeoPageNotFound) {
        res.status(404).json({ error: error.message });
      } else if (error instanceof PublicSeoConflict) {
        res.status(409).json({ error: error.message });
      } else {
        console.error("[SEO]", error instanceof Error ? error.message : error);
        res.status(500).json({ error: "The public SEO settings could not be processed. Please try again." });
      }
    }
  };
}
router6.get("/pages", seoHandler(async () => ({ pages: await listSeoPages() })));
router6.get("/", seoHandler((req) => readSeoPage(req.query.page)));
router6.put("/", seoHandler((req) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    throw new InvalidSeoSettings("Provide SEO settings for the selected public page.");
  }
  return writeSeoPage(req.query.page, req.body);
}));
var seoRoutes_default = router6;

// server/routes/pageRoutes.ts
import { Router as Router7 } from "express";

// server/pageContent.ts
import { QueryFailedError as QueryFailedError3 } from "typeorm";

// server/blogContent.ts
import sanitizeHtml from "sanitize-html";
var blockFields = new Map(Object.entries({
  RichText: { body: 1e5 },
  Heading: { text: 300 },
  Paragraph: { text: 12e3 },
  Image: { url: 2048, alt: 300, caption: 500 },
  Quote: { text: 3e3, attribution: 300 },
  Link: { url: 2048, label: 160 },
  Callout: { title: 200, body: 1e5 },
  Video: { url: 2048, title: 200 },
  Divider: {},
  Spacer: {},
  Section: {},
  Columns: {},
  Gallery: {}
}));
var slotFields = /* @__PURE__ */ new Map([["Section", ["body"]], ["Columns", ["left", "right"]]]);
var richTextOptions = {
  allowedTags: ["p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "del", "a", "ul", "ol", "li", "blockquote", "code", "pre", "hr"],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    ol: ["start", "type"],
    code: ["class"],
    "*": ["style"]
  },
  allowedClasses: { code: ["language-*"] },
  allowedStyles: { "*": { "text-align": [/^(?:left|center|right|justify)$/] } },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowProtocolRelative: false,
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" })
  }
};
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isText(value, maxLength) {
  return typeof value === "string" && value.length <= maxLength;
}
function validateBlogDetails(value) {
  if (!isRecord(value) || !isText(value.title, BLOG_DETAILS_FIELDS.title.maxLength) || !value.title.trim()) {
    return null;
  }
  const details = {};
  for (const [field, { maxLength }] of Object.entries(BLOG_DETAILS_FIELDS)) {
    const input = value[field] ?? "";
    if (!isText(input, maxLength)) return null;
    details[field] = input.trim();
  }
  if (details.featuredImage && !blogWebUrl(details.featuredImage)) return null;
  return details;
}
function validateImages(value) {
  if (!Array.isArray(value) || value.length > 12) return null;
  const images = [];
  for (const image of value) {
    if (!isRecord(image) || !isText(image.url, 2048) || !isText(image.alt, 300)) return null;
    if (image.url && !blogWebUrl(image.url)) return null;
    images.push({ url: image.url, alt: image.alt });
  }
  return images;
}
function validateBlocks(value, ids = /* @__PURE__ */ new Set(), level = 0) {
  if (!Array.isArray(value) || value.length > 100 || level > 6) return null;
  const content = [];
  for (const block of value) {
    if (!isRecord(block) || typeof block.type !== "string" || !isRecord(block.props)) return null;
    const fields = blockFields.get(block.type);
    const { id } = block.props;
    if (!fields || !isText(id, 128) || !/^[a-zA-Z0-9_-]+$/.test(id) || ids.size >= 100 || ids.has(id)) return null;
    ids.add(id);
    const props = { id };
    for (const [field, maxLength] of Object.entries(fields)) {
      const text2 = block.props[field];
      if (!isText(text2, maxLength) || field === "url" && text2 !== "" && !blogWebUrl(text2)) return null;
      props[field] = field === "body" ? sanitizeHtml(text2, richTextOptions) : text2;
    }
    const options = BLOG_BLOCK_OPTIONS[block.type];
    for (const [field, choices] of Object.entries(options ?? {})) {
      const selected = block.props[field] ?? choices[0];
      if (typeof selected !== "string" || !choices.includes(selected)) return null;
      props[field] = selected;
    }
    for (const field of slotFields.get(block.type) ?? []) {
      const children = validateBlocks(block.props[field], ids, level + 1);
      if (!children) return null;
      props[field] = children;
    }
    if (block.type === "Gallery") {
      const images = validateImages(block.props.images);
      if (!images) return null;
      props.images = images;
    }
    if (block.type === "Video" && props.url && !blogVideoEmbed(props.url)) return null;
    content.push({ type: block.type, props });
  }
  return content;
}
function validatePostData(value) {
  if (!isRecord(value) || !isRecord(value.root) || !isRecord(value.root.props)) return null;
  const details = validateBlogDetails(value.root.props);
  if (!details) return null;
  const seoInput = value.root.props.seo;
  if (seoInput !== void 0 && !isRecord(seoInput)) return null;
  let seo;
  try {
    seo = validatePageSeo(seoInput ?? null);
  } catch {
    return null;
  }
  const content = validateBlocks(value.content);
  return content ? { root: { props: { ...details, seo } }, content } : null;
}
function hasPostContent(content) {
  return content.some(({ type, props }) => {
    if (type === "Section" || type === "Columns") {
      return (slotFields.get(type) ?? []).some((field) => hasPostContent(props[field]));
    }
    if (type === "Gallery") return props.images.some(({ url }) => url);
    if (type === "Image" || type === "Video") return Boolean(props.url);
    if (type === "Link") return Boolean(props.url && props.label.trim());
    if (typeof props.title === "string" && props.title.trim()) return true;
    if (typeof props.body === "string") {
      return Boolean(sanitizeHtml(props.body, { allowedTags: [], allowedAttributes: {} }).trim());
    }
    return typeof props.text === "string" && Boolean(props.text.trim());
  });
}

// server/pageContent.ts
function isSitePageId(value) {
  return Object.hasOwn(PUBLIC_SITE_PAGES, value);
}
function validatePageContent(id, input) {
  if (!input || typeof input !== "object" || !("root" in input) || !("content" in input)) return null;
  const root = input.root;
  if (!root || typeof root !== "object" || !("props" in root) || !root.props || typeof root.props !== "object") return null;
  const submitted = root.props;
  const props = {};
  for (const [key, field] of Object.entries(PAGE_CONTENT_FIELDS[id])) {
    const value = submitted[key];
    if (!isText(value, field.maxLength) || key === "title" && !value.trim()) return null;
    props[key] = value.trim();
  }
  const content = validateBlocks(input.content);
  return content && { root: { props }, content };
}
function parseContent(value) {
  return typeof value === "string" ? JSON.parse(value) : value;
}
async function getPageDraft(id) {
  const db = await getDataSource();
  const [row] = await db.query(
    "SELECT draft_data AS data, revision, published_at AS publishedAt FROM public_page_content WHERE id = ?",
    [id]
  );
  return {
    ...PUBLIC_SITE_PAGES[id],
    data: row ? parseContent(row.data) : defaultPageContent(id),
    revision: row?.revision ?? 0,
    publishedAt: row?.publishedAt ?? null
  };
}
async function savePageDraft(id, data, revision, publish) {
  const db = await getDataSource();
  const encoded = JSON.stringify(data);
  if (revision === 0) {
    try {
      await db.query(`
        INSERT INTO public_page_content (id, draft_data, published_data, revision, published_at)
        VALUES (?, ?, ?, 1, ${publish ? "CURRENT_TIMESTAMP" : "NULL"})
      `, [id, encoded, publish ? encoded : null]);
      return 1;
    } catch (error) {
      if (error instanceof QueryFailedError3 && error.driverError.code === "ER_DUP_ENTRY") return null;
      throw error;
    }
  }
  const result = await db.query(`
    UPDATE public_page_content SET draft_data = ?, revision = revision + 1
      ${publish ? ", published_data = ?, published_at = CURRENT_TIMESTAMP" : ""}
    WHERE id = ? AND revision = ?
  `, publish ? [encoded, encoded, id, revision] : [encoded, id, revision]);
  return result.affectedRows ? revision + 1 : null;
}
async function readPublishedPageContent(id) {
  if (!AppDataSource.isInitialized) return null;
  try {
    const db = await getDataSource();
    const [row] = await db.query(
      "SELECT published_data AS data FROM public_page_content WHERE id = ? AND published_at IS NOT NULL",
      [id]
    );
    return row?.data ? parseContent(row.data) : null;
  } catch (error) {
    console.warn("[Public page layout]", id, error?.code ?? "Unavailable");
    return null;
  }
}

// server/routes/pageRoutes.ts
var privatePages = [
  { id: "finder", label: "Lead Finder", path: "/#finder" },
  { id: "lists", label: "Saved Lists", path: "/#lists" },
  { id: "custom", label: "Custom Leads", path: "/#custom" },
  { id: "profile", label: "Profile Settings", path: "/#profile" },
  { id: "schema", label: "Database Architecture", path: "/#schema" },
  { id: "login", label: "Sign-in and registration", path: "/?app=android" },
  { id: "superadmin", label: "Superadmin dashboard", path: "/#superadmin" }
];
var router7 = Router7();
router7.use(requireDashboardPermission("pages"), (_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
function handlePage(operation) {
  return async (req, res) => {
    try {
      await operation(req, res);
    } catch (error) {
      console.error("[Pages]", error instanceof Error ? error.message : error);
      res.status(500).json({ error: "The page request failed. Try again." });
    }
  };
}
router7.get("/", handlePage(async (req, res) => {
  const pages = (await listSeoPages()).map((page) => ({ ...page, visibility: "public" }));
  const user = req.user;
  if (isDatabaseSuperadmin(user)) {
    pages.push(...privatePages.map((page) => ({ ...page, visibility: "private" })));
  }
  res.json({ pages });
}));
router7.get("/:id", handlePage(async (req, res) => {
  const { id } = req.params;
  if (!isSitePageId(id)) return res.status(404).json({ error: "Choose an editable public page." });
  return res.json({ page: await getPageDraft(id) });
}));
router7.put("/:id", handlePage(async (req, res) => {
  const { id } = req.params;
  if (!isSitePageId(id)) return res.status(404).json({ error: "Choose an editable public page." });
  const { revision, publish, data: input } = req.body ?? {};
  const data = validatePageContent(id, input);
  if (!data || !Number.isSafeInteger(revision) || revision < 0 || typeof publish !== "boolean") {
    return res.status(400).json({ error: "Check the page heading, text lengths, and content blocks." });
  }
  const nextRevision = await savePageDraft(id, data, revision, publish);
  if (nextRevision === null) {
    return res.status(409).json({ error: "This page has changed. Copy your unsaved edits and reopen it." });
  }
  return res.json({ revision: nextRevision });
}));
var pageRoutes_default = router7;

// server/routes/accessRoutes.ts
import { randomUUID as randomUUID4 } from "node:crypto";
import bcrypt2 from "bcryptjs";
import { Router as Router8 } from "express";
import { QueryFailedError as QueryFailedError4 } from "typeorm";
var rolesRouter = Router8();
var AccessError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
function action(operation, { status = 200, failure = "Could not save the change. Try again." } = {}) {
  return async (req, res) => {
    try {
      res.status(status).json(await operation(req));
    } catch (error) {
      if (error instanceof AccessError) return res.status(error.status).json({ error: error.message });
      if (error instanceof QueryFailedError4 && "code" in error.driverError && error.driverError.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: "That role name or email already exists." });
      }
      console.error("[Roles]", error instanceof Error ? error.message : error);
      res.status(500).json({ error: failure });
    }
  };
}
function privateResponse(_req, res, next) {
  res.set("Cache-Control", "no-store");
  next();
}
function text(value, field, max) {
  if (typeof value !== "string" || value.trim().length > max || !value.trim()) {
    throw new AccessError(400, `Enter a valid ${field} (up to ${max} characters).`);
  }
  return value.trim();
}
function roleInput(body) {
  const name = text(body?.name, "role name", 64);
  if (name.toLowerCase().replace(/[^a-z0-9]/g, "") === "superadmin") {
    throw new AccessError(400, "Superadmin is reserved for database-managed accounts.");
  }
  return { name, permissions: JSON.stringify(validatePermissions(body?.permissions)) };
}
function validatePermissions(input) {
  const permissions = dashboardPermissions(input);
  if (!Array.isArray(input) || permissions.length !== input.length) {
    throw new AccessError(400, "Select valid dashboard permissions.");
  }
  return [...new Set(permissions)];
}
async function checkRole(manager, roleId) {
  if (roleId === null) return null;
  const id = text(roleId, "role", 36);
  const [role] = await manager.query("SELECT id FROM dashboard_roles WHERE id = ? FOR UPDATE", [id]);
  if (!role) throw new AccessError(404, "Role not found.");
  return id;
}
async function checkAccount(manager, userId, lock = false) {
  const user = await manager.findOne(User, {
    where: { id: userId },
    ...lock ? { lock: { mode: "pessimistic_write" } } : {}
  });
  if (!user) throw new AccessError(404, "Account not found.");
  if (isDatabaseSuperadmin(user)) throw new AccessError(403, "Superadmin access is managed in the database.");
  return user;
}
async function assignRole(manager, user, roleId) {
  const id = await checkRole(manager, roleId);
  if (id === null) {
    await manager.query("DELETE FROM account_roles WHERE user_id = ?", [user.id]);
  } else {
    await manager.query(`
      INSERT INTO account_roles (user_id, role_id) VALUES (?, ?)
      ON DUPLICATE KEY UPDATE role_id = ?
    `, [user.id, id, id]);
  }
}
rolesRouter.use(privateResponse, requireSuperAdminMiddleware);
rolesRouter.get("/", action(async () => {
  const db = await getDataSource();
  const [roles, accounts, assignments] = await Promise.all([
    db.query("SELECT id, name, permissions FROM dashboard_roles ORDER BY name"),
    db.query(`
      SELECT id, name, email, is_super_admin AS isSuperAdmin, is_deactivated AS isDeactivated
      FROM users ORDER BY name, id
    `),
    db.query("SELECT user_id AS userId, role_id AS roleId FROM account_roles")
  ]);
  const roleByUserId = new Map(
    assignments.map(({ userId, roleId }) => [userId, roleId])
  );
  return {
    roles: roles.map((role) => ({ ...role, permissions: dashboardPermissions(role.permissions) })),
    users: accounts.map((account) => ({ ...account, roleId: roleByUserId.get(account.id) ?? null }))
  };
}, { failure: "Could not load roles and accounts. Try again." }));
rolesRouter.post("/", action(async (req) => {
  const { name, permissions } = roleInput(req.body);
  const db = await getDataSource();
  await db.query("INSERT INTO dashboard_roles (id, name, permissions) VALUES (?, ?, ?)", [randomUUID4(), name, permissions]);
  return { success: true };
}, { status: 201 }));
rolesRouter.put("/:id", action(async (req) => {
  const { name, permissions } = roleInput(req.body);
  const db = await getDataSource();
  await db.transaction(async (manager) => {
    const id = await checkRole(manager, req.params.id);
    await manager.query("UPDATE dashboard_roles SET name = ?, permissions = ? WHERE id = ?", [name, permissions, id]);
  });
  return { success: true };
}));
rolesRouter.delete("/:id", action(async (req) => {
  const db = await getDataSource();
  await db.transaction(async (manager) => {
    const id = await checkRole(manager, req.params.id);
    const [assignment] = await manager.query("SELECT 1 FROM account_roles WHERE role_id = ? LIMIT 1", [id]);
    if (assignment) throw new AccessError(409, "Unassign this role from every account before deleting it.");
    await manager.query("DELETE FROM dashboard_roles WHERE id = ?", [id]);
  });
  return { success: true };
}));
rolesRouter.put("/accounts/:id", action(async (req) => {
  const db = await getDataSource();
  await db.transaction(async (manager) => assignRole(manager, await checkAccount(manager, req.params.id, true), req.body?.roleId));
  return { success: true };
}));
rolesRouter.get("/accounts/:id/powers", action(async (req) => {
  const db = await getDataSource();
  const account = await checkAccount(db.manager, req.params.id);
  return getDashboardAccess(account.id);
}, { failure: "Could not load account permissions. Try again." }));
rolesRouter.put("/accounts/:id/powers", action(async (req) => {
  const permissions = validatePermissions(req.body?.permissions);
  const revision = req.body?.revision;
  if (typeof revision !== "string" || !/^[0-9a-f]{64}$/.test(revision)) {
    throw new AccessError(400, "Reload account permissions before saving.");
  }
  const db = await getDataSource();
  await db.transaction(async (manager) => {
    const account = await checkAccount(manager, req.params.id, true);
    const current = await getDashboardAccess(account.id, manager);
    if (current.revision !== revision) {
      throw new AccessError(409, "This account\u2019s permissions changed. Reload them before confirming.");
    }
    const overrides = { ...current.overrides };
    for (const key of permissionKeys) {
      const enabled = permissions.includes(key);
      if (enabled === current.permissions.includes(key)) continue;
      if (enabled === current.inherited.includes(key)) delete overrides[key];
      else overrides[key] = enabled;
    }
    if (!Object.keys(overrides).length) {
      await manager.query("DELETE FROM account_dashboard_overrides WHERE user_id = ?", [account.id]);
    } else {
      const encoded = JSON.stringify(overrides);
      await manager.query(`
        INSERT INTO account_dashboard_overrides (user_id, permissions) VALUES (?, ?)
        ON DUPLICATE KEY UPDATE permissions = ?
      `, [account.id, encoded, encoded]);
    }
  });
  return { success: true };
}));
rolesRouter.post("/accounts", action(async (req) => {
  const name = text(req.body?.name, "name", 255);
  const email = text(req.body?.email, "email address", 255).toLowerCase();
  const password = req.body?.password;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AccessError(400, "Enter a valid email address.");
  if (typeof password !== "string" || password.length < 12 || Buffer.byteLength(password) > 72 || !password.trim()) {
    throw new AccessError(400, "Use a password with at least 12 characters and at most 72 bytes.");
  }
  if (isRetiredDemoPassword(password)) throw new AccessError(400, "Choose a different password.");
  const passwordHash = await bcrypt2.hash(password, 10);
  const db = await getDataSource();
  await db.transaction(async (manager) => {
    const user = manager.create(User, {
      id: randomUUID4(),
      name,
      email,
      passwordHash,
      role: "Member",
      isSuperAdmin: 0,
      authProvider: "jwt"
    });
    await manager.insert(User, user);
    await assignRole(manager, user, req.body?.roleId ?? null);
  });
  return { success: true };
}, { status: 201 }));

// server/routes/blogRoutes.ts
import { randomUUID as randomUUID5 } from "node:crypto";
import { Router as Router9 } from "express";
import { QueryFailedError as QueryFailedError5 } from "typeorm";
var adminBlogRouter = Router9();
var publicBlogRouter = Router9();
var publishedCondition = "AND published_at IS NOT NULL AND published_data IS NOT NULL";
function validRevision(value) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}
function parsePostData(value) {
  return typeof value === "string" ? JSON.parse(value) : value;
}
function blogHandler(handler) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (error) {
      console.error("[Blog]", error instanceof Error ? error.message : error);
      res.status(500).json({ error: "The blog request could not be completed. Please try again." });
    }
  };
}
adminBlogRouter.use(requireDashboardPermission("blog"), (req, res, next) => {
  if (req.user?.isDeactivated) {
    res.status(403).json({ error: "Account is deactivated.", isDeactivated: true });
    return;
  }
  res.set("Cache-Control", "no-store");
  next();
});
adminBlogRouter.get("/", blogHandler(async (_req, res) => {
  const db = await getDataSource();
  const posts = await db.query(`
    SELECT id, slug, revision,
           JSON_UNQUOTE(JSON_EXTRACT(draft_data, '$.root.props.title')) AS title,
           JSON_UNQUOTE(JSON_EXTRACT(draft_data, '$.root.props.category')) AS category,
           published_at AS publishedAt, deleted_at AS deletedAt, updated_at AS updatedAt,
           published_data IS NOT NULL AS hasPublishedVersion
    FROM blog_posts ORDER BY updated_at DESC, id
  `);
  res.json({ posts });
}));
adminBlogRouter.post("/", blogHandler(async (req, res) => {
  const { slug } = req.body ?? {};
  if (!isText(slug, BLOG_SLUG_MAX_LENGTH) || !BLOG_SLUG_PATTERN.test(slug)) {
    res.status(400).json({ error: "Use lowercase letters, numbers, and single hyphens in the URL slug." });
    return;
  }
  const details = validateBlogDetails(req.body);
  if (!details) {
    res.status(400).json({ error: "Check the post title, field lengths, and featured image URL." });
    return;
  }
  const canonical = new URL(`/blog/${slug}`, (await readPublicSeoSettings()).siteUrl).href;
  const id = randomUUID5();
  const data = {
    root: { props: details },
    content: [{ type: "RichText", props: { id: `RichText-${randomUUID5()}`, body: "<p></p>" } }]
  };
  const db = await getDataSource();
  try {
    await db.query("INSERT INTO blog_posts (id, slug, draft_data) VALUES (?, ?, ?)", [id, slug, JSON.stringify(data)]);
  } catch (error) {
    if (error instanceof QueryFailedError5 && "code" in error.driverError && error.driverError.code === "ER_DUP_ENTRY") {
      res.status(409).json({ error: "That slug is already in use. Posts in the Recycle Bin keep their URLs." });
      return;
    }
    throw error;
  }
  res.status(201).json({ post: { id, slug, revision: 1, data, canonical } });
}));
adminBlogRouter.get("/:id", blogHandler(async (req, res) => {
  const db = await getDataSource();
  const [post] = await db.query(`
    SELECT id, slug, revision, draft_data AS data, published_at AS publishedAt
    FROM blog_posts WHERE id = ? AND deleted_at IS NULL ${req.query.scope === "public" ? publishedCondition : ""}
  `, [req.params.id]);
  if (!post) {
    res.status(404).json({ error: "Blog post not found. Check the Recycle Bin if it was removed." });
    return;
  }
  const canonical = new URL(`/blog/${post.slug}`, (await readPublicSeoSettings()).siteUrl).href;
  res.json({ post: { ...post, data: parsePostData(post.data), canonical } });
}));
adminBlogRouter.put("/:id", blogHandler(async (req, res) => {
  const { revision, publish, data: input } = req.body ?? {};
  const data = validatePostData(input);
  if (!data || !validRevision(revision) || typeof publish !== "boolean") {
    res.status(400).json({ error: "Check post details, SEO fields, layout depth, and media or link URLs." });
    return;
  }
  if (publish && !hasPostContent(data.content)) {
    res.status(400).json({ error: "Add some text or a complete content block before publishing." });
    return;
  }
  const draft = JSON.stringify(data);
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE blog_posts SET draft_data = ?, revision = revision + 1, updated_at = CURRENT_TIMESTAMP
      ${publish ? ", published_data = ?, published_at = COALESCE(published_at, CURRENT_TIMESTAMP)" : ""}
    WHERE id = ? AND revision = ? AND deleted_at IS NULL ${req.query.scope === "public" ? publishedCondition : ""}
  `, publish ? [draft, draft, req.params.id, revision] : [draft, req.params.id, revision]);
  if (!result.affectedRows) {
    res.status(409).json({ error: "This post has changed or moved to the Recycle Bin. Copy your unsaved edits and reopen it." });
    return;
  }
  res.json({ revision: revision + 1 });
}));
adminBlogRouter.delete("/:id", blogHandler(async (req, res) => {
  const { revision } = req.body ?? {};
  if (!validRevision(revision)) {
    res.status(400).json({ error: "A current post revision is required." });
    return;
  }
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE blog_posts SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP, revision = revision + 1
    WHERE id = ? AND revision = ? AND deleted_at IS NULL
  `, [req.params.id, revision]);
  if (!result.affectedRows) {
    res.status(409).json({ error: "This post has changed or is already in the Recycle Bin." });
    return;
  }
  res.json({ success: true });
}));
adminBlogRouter.post("/:id/restore", blogHandler(async (req, res) => {
  const { revision, publish } = req.body ?? {};
  if (!validRevision(revision) || typeof publish !== "boolean") {
    res.status(400).json({ error: "Choose how to restore the current post revision." });
    return;
  }
  const db = await getDataSource();
  const result = await db.query(`
    UPDATE blog_posts SET deleted_at = NULL, updated_at = CURRENT_TIMESTAMP, revision = revision + 1,
           published_at = ${publish ? "COALESCE(published_at, CURRENT_TIMESTAMP)" : "NULL"}
    WHERE id = ? AND revision = ? AND deleted_at IS NOT NULL
      ${publish ? "AND published_data IS NOT NULL" : ""}
  `, [req.params.id, revision]);
  if (!result.affectedRows) {
    res.status(409).json({ error: "This post has changed or has no published version to restore. Refresh the Recycle Bin and try again." });
    return;
  }
  res.json({ success: true });
}));
publicBlogRouter.use((_req, res, next) => {
  res.set("Cache-Control", "no-cache");
  next();
});
publicBlogRouter.get("/", blogHandler(async (_req, res) => {
  const db = await getDataSource();
  const posts = await db.query(`
    SELECT slug, JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.title')) AS title,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.excerpt')) AS excerpt,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.author')) AS author,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.category')) AS category,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.featuredImage')) AS featuredImage,
           JSON_UNQUOTE(JSON_EXTRACT(published_data, '$.root.props.featuredImageAlt')) AS featuredImageAlt,
           published_at AS publishedAt
    FROM blog_posts WHERE published_at IS NOT NULL AND deleted_at IS NULL
    ORDER BY published_at DESC, slug
  `);
  res.json({ posts });
}));
publicBlogRouter.get("/:slug", blogHandler(async (req, res) => {
  const db = await getDataSource();
  const [post] = await db.query(`
    SELECT slug, published_data AS data, published_at AS publishedAt
    FROM blog_posts WHERE slug = ? AND published_at IS NOT NULL AND deleted_at IS NULL
  `, [req.params.slug]);
  if (!post) {
    res.status(404).json({ error: "Blog post not found." });
    return;
  }
  res.json({ post: { ...post, data: parsePostData(post.data) } });
}));

// server/routes/index.ts
var apiRouter = Router10();
apiRouter.use("/auth", authRoutes_default);
apiRouter.use("/leads/custom", customLeadsRoutes_default);
apiRouter.use("/leads", leadsRoutes_default);
apiRouter.use("/lists", savedListsRoutes_default);
apiRouter.use("/blog", publicBlogRouter);
apiRouter.use("/admin/blog", adminBlogRouter);
apiRouter.use("/admin/seo", seoRoutes_default);
apiRouter.use("/admin/pages", pageRoutes_default);
apiRouter.use("/admin/roles", rolesRouter);
apiRouter.use("/admin", adminRoutes_default);
var routes_default = apiRouter;

// server/publicLanding.jsx
import React5 from "react";
import { renderToStaticMarkup } from "react-dom/server";

// src/components/pages/LandingPageView.jsx
import React4, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Zap,
  Check,
  ShieldCheck,
  Search,
  Filter,
  Users,
  Database,
  ArrowRight,
  TrendingUp,
  Mail,
  Phone,
  Building2,
  Lock,
  ChevronDown,
  Star,
  LayoutDashboard,
  LogOut,
  User as UserIcon,
  Activity,
  Layers,
  Flame,
  Globe,
  SlidersHorizontal,
  Download,
  ShieldAlert,
  BadgeCheck,
  Sun,
  Moon,
  Smartphone
} from "lucide-react";

// src/data/plans.js
var PRICING_PLANS = [
  {
    id: "free",
    name: "Free Starter",
    price: 0,
    priceDisplay: "$0",
    billingPeriod: "forever",
    dailyCredits: 100,
    dailyCreditsDisplay: "100 Credits / day",
    badge: "Automatic on Signup",
    badgeColor: "bg-slate-100 text-slate-700 border-slate-300",
    tagline: "Start prospecting instantly at zero cost with daily replenished credits.",
    popular: false,
    features: [
      "100 Free credits refreshed every 24 hours",
      "Search 50M+ verified global B2B leads",
      "Faceted company, revenue & seniority filters",
      "Contact card preview & basic export",
      "Community & email knowledge base"
    ],
    ctaText: "Start Free (100 Credits/Day)",
    accentColor: "orange"
  },
  {
    id: "starter",
    name: "Growth Starter",
    price: 10,
    priceDisplay: "$10",
    billingPeriod: "/ month",
    dailyCredits: 2e3,
    dailyCreditsDisplay: "2,000 Credits / day",
    badge: "Best for Solo Reps",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    tagline: "High-velocity prospecting for individual SDRs and agency founders.",
    popular: false,
    features: [
      "2,000 Verified credits refreshed daily",
      "Direct mobile phone & email address reveals",
      "Bulk CSV & Excel data exports (up to 2,000/day)",
      "Custom saved lead lists & tags",
      "Intent score & funding stage filters",
      "Standard email support (within 12h)"
    ],
    ctaText: "Get Starter ($10/mo)",
    accentColor: "orange"
  },
  {
    id: "pro",
    name: "Scale Pro",
    price: 39,
    priceDisplay: "$39",
    billingPeriod: "/ month",
    dailyCredits: 1e4,
    dailyCreditsDisplay: "10,000 Credits / day",
    badge: "Most Popular \u{1F525}",
    badgeColor: "bg-orange-100 text-orange-800 border-orange-300",
    tagline: "Comprehensive intelligence engine for growing B2B sales teams.",
    popular: true,
    features: [
      "10,000 Verified credits refreshed daily",
      "Full technographic & software stack filters",
      "High-intent buying signals (0-100% score)",
      "Real-time SMTP validation & deliverability shield",
      "CRM integration hooks & custom lists",
      "Priority live chat support"
    ],
    ctaText: "Get Scale Pro ($39/mo)",
    accentColor: "orange"
  },
  {
    id: "unlimited",
    name: "Enterprise Unlimited",
    price: 79,
    priceDisplay: "$79",
    billingPeriod: "/ month",
    dailyCredits: 999999,
    dailyCreditsDisplay: "Unlimited Everything",
    badge: "Uncapped Access \u{1F680}",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
    tagline: "Unrestricted enterprise powerhouse for aggressive pipeline scaling.",
    popular: false,
    features: [
      "Unlimited daily credits (Zero rate limits)",
      "Unlimited direct mobile & verified email reveals",
      "Unlimited bulk CSV data exports",
      "Full SQL architecture view & API query access",
      "Real-time custom lead injection & sync",
      "Dedicated Account Manager & 99.9% uptime SLA"
    ],
    ctaText: "Get Unlimited ($79/mo)",
    accentColor: "orange"
  }
];

// src/components/pages/PublicPageBlocks.jsx
import React3 from "react";
import { Render } from "@puckeditor/core/rsc";

// src/components/pages/sitePagePuckConfig.jsx
import React2 from "react";

// src/components/pages/blogPuckConfig.jsx
import React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function selectField(label, values) {
  return { type: "select", label, options: values.map((value) => ({
    value,
    label: value[0].toUpperCase() + value.slice(1).replaceAll("-", " ")
  })) };
}
var sectionTones = {
  plain: "",
  muted: "bg-slate-100 dark:bg-slate-800",
  accent: "bg-orange-50 dark:bg-orange-950/40"
};
var sectionSpacing = { compact: "p-3", normal: "p-5", roomy: "p-8" };
var columns = {
  balanced: "sm:grid-cols-2",
  "wide-left": "sm:grid-cols-[2fr_1fr]",
  "wide-right": "sm:grid-cols-[1fr_2fr]"
};
var spacerSizes = { small: "h-4", medium: "h-8", large: "h-16" };
var linkStyles = {
  text: "text-orange-700 underline underline-offset-4 dark:text-orange-400",
  primary: "inline-flex rounded-lg bg-orange-600 px-4 py-2 text-white",
  secondary: "inline-flex rounded-lg border border-orange-500 px-4 py-2 text-orange-700 dark:text-orange-400"
};
var richField = {
  type: "richtext",
  label: "Post content",
  contentEditable: true,
  options: { heading: { levels: BLOG_HEADING_LEVELS }, link: { openOnClick: false, defaultProtocol: "https" } }
};
var blogPuckConfig = {
  categories: {
    layout: { title: "Layout", components: ["Section", "Columns", "Divider", "Spacer"] },
    text: { title: "Text", components: ["RichText", "Heading", "Paragraph", "Quote", "Callout"] },
    media: { title: "Media", components: ["Image", "Gallery", "Video"] },
    actions: { title: "Links and buttons", components: ["Link"] }
  },
  root: {
    fields: Object.fromEntries(
      Object.entries(BLOG_DETAILS_FIELDS).map(([key, { label, type }]) => [key, { label, type }])
    ),
    defaultProps: { ...EMPTY_BLOG_DETAILS, seo: EMPTY_PAGE_SEO },
    render: ({ children, title, excerpt, author, category, tags, featuredImage, featuredImageAlt }) => {
      const image = blogWebUrl(featuredImage);
      const postTags = getBlogTags(tags);
      return /* @__PURE__ */ jsxs("div", { className: "mx-auto w-full max-w-3xl break-words px-5 pb-16 pt-8 text-slate-900 sm:px-8 dark:text-slate-100", children: [
        category && /* @__PURE__ */ jsx("p", { className: "mb-2 text-sm font-semibold text-orange-700 dark:text-orange-400", children: category }),
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-extrabold tracking-tight sm:text-5xl", children: title }),
        excerpt && /* @__PURE__ */ jsx("p", { className: "mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300", children: excerpt }),
        author && /* @__PURE__ */ jsxs("p", { className: "mt-3 text-sm font-medium text-slate-600 dark:text-slate-400", children: [
          "By ",
          author
        ] }),
        image && /* @__PURE__ */ jsx("img", { src: image, alt: featuredImageAlt || "", className: "mt-6 w-full rounded-xl" }),
        /* @__PURE__ */ jsx("div", { className: "mt-8", children }),
        postTags.length > 0 && /* @__PURE__ */ jsx("ul", { "aria-label": "Tags", className: "mt-8 flex flex-wrap gap-2", children: postTags.map((tag) => /* @__PURE__ */ jsx("li", { className: "rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200", children: tag }, tag)) })
      ] });
    }
  },
  components: {
    RichText: {
      label: "Rich text",
      fields: { body: richField },
      defaultProps: { body: "<p></p>" },
      render: ({ body, puck }) => /* @__PURE__ */ jsx("div", { className: `blog-rich-text text-slate-700 dark:text-slate-200 ${puck.isEditing ? "min-h-12" : ""}`, children: body })
    },
    Section: {
      fields: {
        tone: selectField("Background", BLOG_BLOCK_OPTIONS.Section.tone),
        spacing: selectField("Padding", BLOG_BLOCK_OPTIONS.Section.spacing),
        body: { type: "slot" }
      },
      defaultProps: { tone: "plain", spacing: "normal", body: [] },
      render: ({ tone, spacing, body: Body }) => /* @__PURE__ */ jsx("section", { className: `my-5 rounded-xl ${sectionTones[tone]} ${sectionSpacing[spacing]}`, children: /* @__PURE__ */ jsx(Body, { minEmptyHeight: 64 }) })
    },
    Columns: {
      label: "Two columns",
      fields: {
        ratio: selectField("Column widths", BLOG_BLOCK_OPTIONS.Columns.ratio),
        left: { type: "slot" },
        right: { type: "slot" }
      },
      defaultProps: { ratio: "balanced", left: [], right: [] },
      render: ({ ratio, left: Left, right: Right }) => /* @__PURE__ */ jsxs("div", { className: `my-5 grid min-w-0 gap-5 ${columns[ratio]}`, children: [
        /* @__PURE__ */ jsx(Left, { className: "min-w-0", minEmptyHeight: 64 }),
        /* @__PURE__ */ jsx(Right, { className: "min-w-0", minEmptyHeight: 64 })
      ] })
    },
    Divider: {
      render: () => /* @__PURE__ */ jsx("hr", { className: "my-6 border-slate-300 dark:border-slate-700" })
    },
    Spacer: {
      fields: { size: selectField("Height", BLOG_BLOCK_OPTIONS.Spacer.size) },
      defaultProps: { size: "medium" },
      render: ({ size }) => /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: spacerSizes[size] })
    },
    Callout: {
      fields: {
        title: { type: "text", label: "Title" },
        tone: selectField("Appearance", BLOG_BLOCK_OPTIONS.Callout.tone),
        body: richField
      },
      defaultProps: { title: "Note", tone: "info", body: "<p></p>" },
      render: ({ title, body, tone }) => /* @__PURE__ */ jsxs("aside", { className: `my-5 rounded-xl border p-5 ${tone === "highlight" ? "border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950/40" : "border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800"}`, children: [
        title && /* @__PURE__ */ jsx("h2", { className: "text-lg font-bold", children: title }),
        /* @__PURE__ */ jsx("div", { className: "blog-rich-text", children: body })
      ] })
    },
    Gallery: {
      label: "Image gallery",
      fields: {
        images: {
          type: "array",
          label: "Images",
          max: 12,
          defaultItemProps: { url: "", alt: "" },
          getItemSummary: ({ alt }, index) => alt || `Image ${index + 1}`,
          arrayFields: { url: { type: "text", label: "Image URL" }, alt: { type: "text", label: "Alt text" } }
        }
      },
      defaultProps: { images: [] },
      render: ({ images, puck }) => {
        const ready = images.filter(({ url }) => blogWebUrl(url));
        return /* @__PURE__ */ jsxs("div", { className: "my-5 grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
          ready.map(({ url, alt }, index) => /* @__PURE__ */ jsx("img", { src: blogWebUrl(url), alt, loading: "lazy", className: "aspect-square w-full rounded-lg object-cover" }, index)),
          puck.isEditing && !ready.length && /* @__PURE__ */ jsx("p", { className: "col-span-full rounded-lg border border-dashed p-4 text-sm", children: "Add images in the gallery fields." })
        ] });
      }
    },
    Video: {
      fields: {
        url: { type: "text", label: "YouTube or Vimeo URL" },
        title: { type: "text", label: "Video title" }
      },
      defaultProps: { url: "", title: "" },
      render: ({ url, title, puck }) => {
        const source = blogVideoEmbed(url);
        if (puck.isEditing) {
          return /* @__PURE__ */ jsx("div", { className: "my-5 rounded-lg border border-dashed p-4 text-sm", children: source ? title || "Video embed" : "Enter a YouTube or Vimeo video URL." });
        }
        return source && /* @__PURE__ */ jsx("iframe", { src: source, title: title || "Embedded video", loading: "lazy", referrerPolicy: "strict-origin-when-cross-origin", allowFullScreen: true, className: "my-5 aspect-video w-full rounded-xl border-0" });
      }
    },
    Heading: {
      fields: { text: { type: "text", label: "Heading" } },
      defaultProps: { text: "Section heading" },
      render: ({ text: text2 }) => /* @__PURE__ */ jsx("h2", { className: "mb-3 mt-8 text-2xl font-bold tracking-tight sm:text-3xl", children: text2 })
    },
    Paragraph: {
      fields: { text: { type: "textarea", label: "Text" } },
      defaultProps: { text: "Write your paragraph here." },
      render: ({ text: text2 }) => /* @__PURE__ */ jsx("p", { className: "my-4 whitespace-pre-wrap text-base leading-8 text-slate-700 dark:text-slate-200", children: text2 })
    },
    Image: {
      fields: {
        url: { type: "text", label: "Image URL (https://...)" },
        alt: { type: "text", label: "Alt text" },
        caption: { type: "text", label: "Caption" }
      },
      defaultProps: { url: "", alt: "", caption: "" },
      render: ({ url, alt, caption, puck }) => {
        const source = blogWebUrl(url);
        if (!source) {
          return puck.isEditing ? /* @__PURE__ */ jsx("div", { className: "my-6 rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500", children: "Enter an image URL in the Image fields." }) : null;
        }
        return /* @__PURE__ */ jsxs("figure", { className: "my-6", children: [
          /* @__PURE__ */ jsx("img", { src: source, alt, loading: "lazy", className: "w-full rounded-xl" }),
          caption && /* @__PURE__ */ jsx("figcaption", { className: "mt-2 text-sm text-slate-500 dark:text-slate-400", children: caption })
        ] });
      }
    },
    Quote: {
      fields: {
        text: { type: "textarea", label: "Quote" },
        attribution: { type: "text", label: "Attribution" }
      },
      defaultProps: { text: "Add a quote.", attribution: "" },
      render: ({ text: text2, attribution }) => /* @__PURE__ */ jsxs("blockquote", { className: "my-6 border-l-4 border-orange-500 pl-5", children: [
        /* @__PURE__ */ jsx("p", { className: "whitespace-pre-wrap text-lg italic leading-relaxed", children: text2 }),
        attribution && /* @__PURE__ */ jsx("footer", { className: "mt-2 text-sm text-slate-500 dark:text-slate-400", children: attribution })
      ] })
    },
    Link: {
      fields: {
        label: { type: "text", label: "Link text" },
        url: { type: "text", label: "Link URL (https://...)" },
        style: selectField("Appearance", BLOG_BLOCK_OPTIONS.Link.style)
      },
      defaultProps: { label: "Learn more", url: "", style: "text" },
      render: ({ label, url, style = "text", puck }) => {
        const href = blogWebUrl(url);
        if (!href && !puck.isEditing) return null;
        return /* @__PURE__ */ jsx("div", { className: "my-4", children: /* @__PURE__ */ jsx("a", { href: puck.isEditing ? void 0 : href, className: `font-semibold ${linkStyles[style]}`, children: label }) });
      }
    }
  }
};

// src/components/pages/sitePagePuckConfig.jsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function sitePagePuckConfig(id, preview = false) {
  return {
    ...blogPuckConfig,
    root: {
      fields: Object.fromEntries(Object.entries(PAGE_CONTENT_FIELDS[id]).map(([key, { label, type }]) => [key, { label, type }])),
      defaultProps: defaultPageContent(id).root.props,
      render: ({ children, title, accent, description }) => /* @__PURE__ */ jsxs2("div", { className: "mx-auto max-w-6xl px-5 py-6 sm:px-8", children: [
        preview && /* @__PURE__ */ jsxs2("header", { className: "mb-6 space-y-3", children: [
          /* @__PURE__ */ jsxs2("h1", { className: "text-3xl font-extrabold", children: [
            title,
            accent && /* @__PURE__ */ jsx2("span", { className: "block text-orange-600", children: accent })
          ] }),
          description && /* @__PURE__ */ jsx2("p", { className: "text-slate-600 dark:text-slate-300", children: description })
        ] }),
        children
      ] })
    }
  };
}

// src/components/pages/PublicPageBlocks.jsx
import { jsx as jsx3 } from "react/jsx-runtime";
var configs = { home: sitePagePuckConfig("home"), blog: sitePagePuckConfig("blog") };
function PublicPageBlocks({ id, data }) {
  return data?.content?.length ? /* @__PURE__ */ jsx3(Render, { config: configs[id], data }) : null;
}

// src/components/pages/LandingPageView.jsx
import { Fragment, jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
function LandingPageView({
  user,
  isDark = true,
  toggleTheme,
  onReturnDashboard,
  onAuth,
  onUpgrade,
  onProfile,
  onSignOut,
  layout
}) {
  const copy = layout?.root.props;
  const [openFaq, setOpenFaq] = useState(0);
  const [previewLeads, setPreviewLeads] = useState([]);
  const [previewLoading, setPreviewLoading] = useState(true);
  const [avatarError, setAvatarError] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(e) {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);
  const isUnlimited = user?.planId === "unlimited" || user?.plan?.toLowerCase().includes("unlimited");
  const userPlanName = user?.plan || "Free Starter";
  const userFirstName = (user?.name || "User").split(" ")[0];
  useEffect(() => {
    let isMounted = true;
    const fetchPreviewLeads = async () => {
      try {
        const res = await fetch("/api/leads/landing-preview");
        const data = await res.json();
        if (isMounted && Array.isArray(data?.leads) && data.leads.length > 0) {
          setPreviewLeads(data.leads);
        }
      } catch (err) {
        console.warn("Could not fetch dynamic landing preview:", err);
      } finally {
        if (isMounted) setPreviewLoading(false);
      }
    };
    fetchPreviewLeads();
    const interval = setInterval(fetchPreviewLeads, 30 * 60 * 1e3);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);
  const handleOpenAuth = (planId = "free") => {
    if (user) {
      if (planId && planId !== "free") {
        onUpgrade();
      } else if (onReturnDashboard) {
        onReturnDashboard();
      }
      return;
    }
    onAuth("register");
  };
  const faqs = [
    {
      q: "How does the 100 Free Daily Credits allowance work?",
      a: "Every free user account receives 100 verified lead unlock credits automatically each day. Credits refresh at midnight UTC every single day so you can consistently prospect without paying anything upfront."
    },
    {
      q: "How accurate is the LeadsArrow B2B contact intelligence data?",
      a: "Our cluster of 10.3M+ global enterprise contacts is verified via real-time SMTP handshakes, MX record validation, and continuous web intelligence updates, ensuring an industry-leading 99.4% email deliverability rate."
    },
    {
      q: "Can I scale up to unlimited credits when needed?",
      a: "Yes! You can upgrade instantly to the Enterprise Unlimited plan ($79/mo) with uncapped daily credits, or choose our Growth Starter ($10/mo for 2,000 credits/day) and Scale Pro ($39/mo for 10,000 credits/day)."
    },
    {
      q: "Can I export contacts to CSV or Excel?",
      a: "Absolutely. With a single click, you can export your selected leads, customized lists, and complete contact dossiers to formatted CSV or JSON files ready for outreach in Apollo, HubSpot, Salesforce, or Instantly."
    },
    {
      q: "Is customer profile data isolated and secure?",
      a: "Yes. All user accounts, passwords (salted and hashed with bcrypt), personal settings, and custom lists reside strictly in dedicated encrypted storage with complete account-level isolation."
    }
  ];
  return /* @__PURE__ */ jsxs3("div", { className: `min-h-screen w-full max-w-full overflow-x-hidden ${isDark ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"} flex flex-col selection:bg-orange-600 selection:text-white font-sans antialiased relative transition-colors duration-300`, children: [
    /* @__PURE__ */ jsx4("div", { className: "absolute inset-x-0 top-0 h-[480px] overflow-hidden pointer-events-none -z-10", children: /* @__PURE__ */ jsx4("div", { className: `absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[1000px] h-[350px] sm:h-[450px] ${isDark ? "bg-gradient-to-tr from-orange-600/20 via-amber-500/15 to-transparent blur-[80px] sm:blur-[120px]" : "bg-gradient-to-tr from-orange-400/20 via-amber-300/15 to-transparent blur-[70px] sm:blur-[100px]"}` }) }),
    /* @__PURE__ */ jsxs3("div", { className: "bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 text-white text-xs py-2 px-3 sm:px-4 text-center font-medium flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 shadow-sm w-full", children: [
      /* @__PURE__ */ jsx4(Sparkles, { className: "w-3.5 h-3.5 animate-pulse shrink-0" }),
      user ? /* @__PURE__ */ jsxs3(Fragment, { children: [
        user.isDeactivated ? /* @__PURE__ */ jsxs3("span", { className: "text-amber-200 font-medium text-[11px] sm:text-xs", children: [
          "Workspace access suspended. ",
          user.deactivationReason ? `(${user.deactivationReason})` : ""
        ] }) : /* @__PURE__ */ jsxs3("span", { className: "text-[11px] sm:text-xs", children: [
          /* @__PURE__ */ jsxs3("span", { className: "hidden sm:inline", children: [
            "Signed in as ",
            /* @__PURE__ */ jsx4("strong", { children: user.name }),
            " (",
            user.plan || "Free Starter",
            " \xB7 ",
            user.planId === "unlimited" ? "Unlimited Credits" : `${user.creditsRemaining ?? 100} credits available today`,
            ")"
          ] }),
          /* @__PURE__ */ jsxs3("span", { className: "sm:hidden", children: [
            "Signed in as ",
            /* @__PURE__ */ jsx4("strong", { children: user.name })
          ] })
        ] }),
        onReturnDashboard && /* @__PURE__ */ jsx4(
          "button",
          {
            type: "button",
            onClick: onReturnDashboard,
            className: "underline font-bold hover:text-orange-100 ml-1 cursor-pointer shrink-0 text-[11px] sm:text-xs",
            children: user.isDeactivated ? "View Status \u2192" : "Dashboard \u2192"
          }
        )
      ] }) : /* @__PURE__ */ jsxs3("div", { className: "text-[11px] sm:text-xs flex flex-wrap items-center justify-center gap-1", children: [
        /* @__PURE__ */ jsxs3("span", { children: [
          "Launch Offer: Get ",
          /* @__PURE__ */ jsx4("strong", { children: "100 Free Credits/Day" }),
          " automatically."
        ] }),
        /* @__PURE__ */ jsx4(
          "button",
          {
            type: "button",
            onClick: () => handleOpenAuth("free"),
            className: "underline font-bold hover:text-orange-100 ml-1 cursor-pointer whitespace-nowrap",
            children: "Claim 100 Credits \u2192"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx4("header", { className: `sticky top-0 z-40 ${isDark ? "bg-slate-900/90 border-slate-800/80 text-white" : "bg-white/95 border-slate-200 text-slate-900 shadow-xs"} backdrop-blur-xl border-b transition-colors duration-300 w-full`, children: /* @__PURE__ */ jsxs3("div", { className: "max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6", children: [
      /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-4 sm:gap-8 min-w-0", children: [
        /* @__PURE__ */ jsxs3("a", { href: "#", className: `flex items-center gap-2 text-lg sm:text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"} font-display shrink-0`, children: [
          /* @__PURE__ */ jsx4("span", { className: "w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-orange-500 shadow-sm shadow-orange-500/50" }),
          /* @__PURE__ */ jsxs3("span", { children: [
            /* @__PURE__ */ jsx4("span", { className: "text-orange-500", children: "Leads" }),
            "Arrow"
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("nav", { className: `hidden md:flex items-center gap-6 text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-600"}`, children: [
          /* @__PURE__ */ jsx4("a", { href: "#features", className: `hover:${isDark ? "text-white" : "text-slate-900"} transition-colors`, children: "Features" }),
          /* @__PURE__ */ jsx4("a", { href: "#preview", className: `hover:${isDark ? "text-white" : "text-slate-900"} transition-colors`, children: "10M+ Database" }),
          /* @__PURE__ */ jsx4("a", { href: "#pricing", className: "hover:text-orange-500 transition-colors text-orange-500 font-bold", children: "Pricing & Daily Plans" }),
          /* @__PURE__ */ jsxs3("a", { href: "#mobile-app", className: `hover:${isDark ? "text-white" : "text-slate-900"} transition-colors inline-flex items-center gap-1`, children: [
            /* @__PURE__ */ jsx4(Smartphone, { className: "w-3.5 h-3.5 text-emerald-500" }),
            /* @__PURE__ */ jsx4("span", { children: "Android App" })
          ] }),
          /* @__PURE__ */ jsx4("a", { href: "#faq", className: `hover:${isDark ? "text-white" : "text-slate-900"} transition-colors`, children: "FAQ" }),
          /* @__PURE__ */ jsx4("a", { href: "/blog", className: "hover:text-orange-500 transition-colors", children: "Blog" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-1.5 sm:gap-2.5 shrink-0", children: [
        /* @__PURE__ */ jsx4(
          "button",
          {
            type: "button",
            onClick: toggleTheme,
            title: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
            className: `p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center shrink-0 ${isDark ? "bg-slate-800/80 border-slate-700 text-amber-400 hover:bg-slate-800 hover:text-amber-300 shadow-inner" : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200 hover:text-slate-900 shadow-xs"}`,
            children: isDark ? /* @__PURE__ */ jsx4(Sun, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4" }) : /* @__PURE__ */ jsx4(Moon, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" })
          }
        ),
        user ? /* @__PURE__ */ jsxs3(Fragment, { children: [
          /* @__PURE__ */ jsxs3("div", { className: "relative group shrink-0", ref: profileDropdownRef, children: [
            /* @__PURE__ */ jsxs3(
              "button",
              {
                type: "button",
                onClick: () => setIsProfileDropdownOpen((prev) => !prev),
                title: `Profile: ${user.name || user.email} (${userPlanName})`,
                className: `flex items-center gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer shrink-0 ${isDark ? "text-slate-200 bg-slate-800/90 border-slate-700 hover:border-slate-600 hover:bg-slate-800" : "text-slate-700 bg-white border-slate-200 hover:bg-slate-50"}`,
                children: [
                  (user.photoUrl || user.photoURL || user.photo_url) && !avatarError ? /* @__PURE__ */ jsx4(
                    "img",
                    {
                      src: user.photoUrl || user.photoURL || user.photo_url,
                      alt: "",
                      onError: () => setAvatarError(true),
                      className: "w-5 h-5 rounded-full object-cover border border-slate-600 shrink-0"
                    }
                  ) : /* @__PURE__ */ jsx4("div", { className: "w-5 h-5 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400 flex items-center justify-center font-bold text-[10px] shrink-0", children: (user.name || user.email || "U").charAt(0).toUpperCase() }),
                  /* @__PURE__ */ jsx4("span", { className: "hidden sm:inline max-w-[90px] truncate", children: userFirstName }),
                  /* @__PURE__ */ jsx4(UserIcon, { className: "w-3.5 h-3.5 text-slate-400" })
                ]
              }
            ),
            /* @__PURE__ */ jsx4(
              "div",
              {
                className: `absolute right-0 top-full pt-1.5 transition-all duration-150 z-50 ${isProfileDropdownOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"}`,
                children: /* @__PURE__ */ jsxs3("div", { className: "w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-2.5 space-y-2 text-slate-900 dark:text-slate-100 text-left", children: [
                  /* @__PURE__ */ jsxs3("div", { className: "px-2 py-1.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1", children: [
                    /* @__PURE__ */ jsx4("div", { className: "text-[11px] font-bold text-slate-900 dark:text-white truncate", children: user.name || "User" }),
                    /* @__PURE__ */ jsx4("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate", children: user.email }),
                    /* @__PURE__ */ jsxs3("div", { className: "pt-1 flex items-center justify-between border-t border-slate-200/60 dark:border-slate-700/60 mt-1", children: [
                      /* @__PURE__ */ jsx4("span", { className: "text-[10px] text-slate-500 dark:text-slate-400 font-medium", children: "Active Plan:" }),
                      /* @__PURE__ */ jsx4("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-bold bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300", children: userPlanName })
                    ] }),
                    !isUnlimited && /* @__PURE__ */ jsxs3("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 flex items-center justify-between", children: [
                      /* @__PURE__ */ jsx4("span", { children: "Credits:" }),
                      /* @__PURE__ */ jsxs3("span", { className: "font-mono font-semibold text-slate-700 dark:text-slate-300", children: [
                        user.creditsRemaining ?? 100,
                        " / ",
                        user.dailyCreditsLimit || 100
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs3("div", { className: "space-y-0.5", children: [
                    /* @__PURE__ */ jsxs3(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          onProfile();
                          setIsProfileDropdownOpen(false);
                        },
                        className: "w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-left",
                        children: [
                          /* @__PURE__ */ jsx4(UserIcon, { className: "w-3.5 h-3.5 text-slate-400" }),
                          /* @__PURE__ */ jsx4("span", { children: "Account Profile" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxs3(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          onSignOut();
                          setIsProfileDropdownOpen(false);
                        },
                        className: "w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer text-left",
                        children: [
                          /* @__PURE__ */ jsx4(LogOut, { className: "w-3.5 h-3.5" }),
                          /* @__PURE__ */ jsx4("span", { children: "Sign Out" })
                        ]
                      }
                    )
                  ] })
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs3(
            "button",
            {
              type: "button",
              onClick: onReturnDashboard,
              className: "px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-500 rounded-lg shadow-sm shadow-orange-600/30 transition-all cursor-pointer flex items-center gap-1.5 shrink-0",
              children: [
                /* @__PURE__ */ jsx4(LayoutDashboard, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsx4("span", { children: user.isDeactivated ? "Status" : "Dashboard" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxs3(Fragment, { children: [
          /* @__PURE__ */ jsx4(
            "button",
            {
              type: "button",
              onClick: () => onAuth("login"),
              className: `px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer shrink-0 ${isDark ? "text-slate-300 hover:text-white hover:bg-slate-800" : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"}`,
              children: "Sign In"
            }
          ),
          /* @__PURE__ */ jsxs3(
            "button",
            {
              type: "button",
              onClick: () => handleOpenAuth("free"),
              className: "px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-500 rounded-lg shadow-md shadow-orange-600/30 transition-all cursor-pointer flex items-center gap-1 sm:gap-1.5 shrink-0 whitespace-nowrap",
              children: [
                /* @__PURE__ */ jsx4(Zap, { className: "w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current shrink-0" }),
                /* @__PURE__ */ jsx4("span", { className: "hidden sm:inline", children: "Start Free (100 Credits/Day)" }),
                /* @__PURE__ */ jsx4("span", { className: "sm:hidden", children: "Start Free" })
              ]
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs3("section", { className: "relative pt-12 sm:pt-20 pb-12 sm:pb-20 px-3 sm:px-6 overflow-hidden w-full", children: [
      /* @__PURE__ */ jsxs3("div", { className: "max-w-5xl mx-auto text-center space-y-5 sm:space-y-6", children: [
        /* @__PURE__ */ jsxs3("div", { className: `inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold shadow-inner max-w-full ${isDark ? "bg-slate-900 border border-orange-500/30 text-orange-300" : "bg-orange-100/90 border border-orange-200 text-orange-900"}`, children: [
          /* @__PURE__ */ jsx4("span", { className: "w-2 h-2 rounded-full bg-orange-500 animate-pulse shrink-0" }),
          /* @__PURE__ */ jsx4("span", { className: "hidden sm:inline", children: "10,363,428 Verified Global Decision Makers Ready to Outreach" }),
          /* @__PURE__ */ jsx4("span", { className: "sm:hidden", children: "10.3M+ Verified Decision Makers Ready" })
        ] }),
        /* @__PURE__ */ jsxs3("h1", { className: `text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight leading-[1.15] break-words ${isDark ? "text-white" : "text-slate-900"}`, children: [
          copy?.title ?? PAGE_CONTENT_FIELDS.home.title.defaultValue,
          " ",
          /* @__PURE__ */ jsx4("br", { className: "hidden sm:inline" }),
          /* @__PURE__ */ jsx4("span", { className: "bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 bg-clip-text text-transparent", children: copy?.accent ?? PAGE_CONTENT_FIELDS.home.accent.defaultValue })
        ] }),
        /* @__PURE__ */ jsx4("p", { className: `max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed font-normal px-2 ${isDark ? "text-slate-300" : "text-slate-600"}`, children: copy && copy.description !== PAGE_CONTENT_FIELDS.home.description.defaultValue ? copy.description : /* @__PURE__ */ jsxs3(Fragment, { children: [
          "Filter 10M+ decision makers by intent signals, funding stages, technographics, and verified emails. Get ",
          /* @__PURE__ */ jsx4("strong", { children: "100 free credits refreshed every single day" }),
          " automatically."
        ] }) }),
        /* @__PURE__ */ jsxs3("div", { className: "flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2", children: [
          /* @__PURE__ */ jsxs3(
            "button",
            {
              type: "button",
              onClick: () => handleOpenAuth("free"),
              className: "w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 rounded-xl shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5",
              children: [
                /* @__PURE__ */ jsx4("span", { children: user ? "Open Workspace Dashboard" : "Claim 100 Free Daily Credits" }),
                /* @__PURE__ */ jsx4(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs3(
            "a",
            {
              href: "/downloads/LeadsArrow.apk?v=1.0.5",
              download: "LeadsArrow.apk",
              className: `w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 text-xs sm:text-sm font-bold rounded-xl transition-all text-center border flex items-center justify-center gap-2 ${isDark ? "text-emerald-300 hover:text-white bg-emerald-950/60 hover:bg-emerald-900/70 border-emerald-500/40" : "text-emerald-800 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border-emerald-300 shadow-xs"}`,
              children: [
                /* @__PURE__ */ jsx4(Smartphone, { className: "w-4 h-4 shrink-0" }),
                /* @__PURE__ */ jsx4("span", { children: "Download Android APK" }),
                /* @__PURE__ */ jsx4("span", { className: `text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${isDark ? "bg-emerald-900/80 text-emerald-200" : "bg-emerald-200/80 text-emerald-900"}`, children: "10.5 MB" })
              ]
            }
          ),
          /* @__PURE__ */ jsx4(
            "a",
            {
              href: "#preview",
              className: `w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold rounded-xl transition-all text-center border ${isDark ? "text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800 border-slate-700/80" : "text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border-slate-200 shadow-xs"}`,
              children: "Preview Live Database"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: `pt-6 sm:pt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-10 text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-600"}`, children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx4(BadgeCheck, { className: "w-4 h-4 text-emerald-500 shrink-0" }),
            /* @__PURE__ */ jsx4("span", { children: "99.4% Verified Deliverability" })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx4(Database, { className: "w-4 h-4 text-orange-500 shrink-0" }),
            /* @__PURE__ */ jsx4("span", { children: "10.3M+ Multi-Cluster Indexed Records" })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx4(Zap, { className: "w-4 h-4 text-amber-500 shrink-0" }),
            /* @__PURE__ */ jsx4("span", { children: "Daily Auto-Replenished Credits" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx4("div", { id: "preview", className: "max-w-6xl mx-auto mt-10 sm:mt-16 px-0 sm:px-2 w-full", children: /* @__PURE__ */ jsxs3("div", { className: `relative rounded-2xl border shadow-2xl overflow-hidden w-full ${isDark ? "border-slate-800 bg-slate-900/90" : "border-slate-200 bg-white"}`, children: [
        /* @__PURE__ */ jsxs3("div", { className: "bg-slate-950 px-3 sm:px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800", children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-1.5 shrink-0", children: [
              /* @__PURE__ */ jsx4("span", { className: "w-2.5 h-2.5 rounded-full bg-rose-500/80" }),
              /* @__PURE__ */ jsx4("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-500/80" }),
              /* @__PURE__ */ jsx4("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500/80" })
            ] }),
            /* @__PURE__ */ jsx4("span", { className: "text-[11px] sm:text-xs text-slate-400 font-mono truncate", children: "leadsarrow.io/workspace \u2014 Live Cluster Intelligence" })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-1.5 text-[10px] sm:text-[11px] text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/60 px-2.5 sm:px-3 py-1 rounded-full shrink-0 self-start sm:self-auto", children: [
            /* @__PURE__ */ jsx4("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" }),
            /* @__PURE__ */ jsx4("span", { className: "hidden sm:inline", children: "Cluster Online: 10,363,428 Records" }),
            /* @__PURE__ */ jsx4("span", { className: "sm:hidden", children: "Cluster Online: 10.3M" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: `p-3 sm:p-6 ${isDark ? "bg-slate-900/60" : "bg-slate-50/50"}`, children: [
          /* @__PURE__ */ jsx4("div", { className: `max-h-[460px] overflow-y-auto overflow-x-auto rounded-xl border shadow-inner max-w-full ${isDark ? "border-slate-800" : "border-slate-200 bg-white"}`, children: /* @__PURE__ */ jsxs3("table", { className: "w-full min-w-[650px] text-left text-xs", children: [
            /* @__PURE__ */ jsx4("thead", { className: `sticky top-0 uppercase tracking-wider text-[10px] z-10 border-b ${isDark ? "bg-slate-950 border-slate-800 text-slate-400" : "bg-slate-100 border-slate-200 text-slate-600"}`, children: /* @__PURE__ */ jsxs3("tr", { children: [
              /* @__PURE__ */ jsx4("th", { className: "py-3 px-3.5 font-bold", children: "Company & Domain" }),
              /* @__PURE__ */ jsx4("th", { className: "py-3 px-3.5 font-bold", children: "Executive Decision Maker" }),
              /* @__PURE__ */ jsx4("th", { className: "py-3 px-3.5 font-bold", children: "Industry Sector" }),
              /* @__PURE__ */ jsx4("th", { className: "py-3 px-3.5 font-bold", children: "Intent Score" }),
              /* @__PURE__ */ jsx4("th", { className: "py-3 px-3.5 font-bold", children: "Verified Contact Info" })
            ] }) }),
            /* @__PURE__ */ jsx4("tbody", { className: `divide-y ${isDark ? "divide-slate-800/60 text-slate-200" : "divide-slate-100 text-slate-700"}`, children: previewLoading ? [...Array(6)].map((_, i) => /* @__PURE__ */ jsxs3("tr", { className: "animate-pulse", children: [
              /* @__PURE__ */ jsxs3("td", { className: "py-3.5 px-3.5", children: [
                /* @__PURE__ */ jsx4("div", { className: `h-4 rounded w-28 mb-1.5 ${isDark ? "bg-slate-800" : "bg-slate-200"}` }),
                /* @__PURE__ */ jsx4("div", { className: `h-3 rounded w-20 ${isDark ? "bg-slate-800/60" : "bg-slate-100"}` })
              ] }),
              /* @__PURE__ */ jsxs3("td", { className: "py-3.5 px-3.5", children: [
                /* @__PURE__ */ jsx4("div", { className: `h-4 rounded w-24 mb-1.5 ${isDark ? "bg-slate-800" : "bg-slate-200"}` }),
                /* @__PURE__ */ jsx4("div", { className: `h-3 rounded w-32 ${isDark ? "bg-slate-800/60" : "bg-slate-100"}` })
              ] }),
              /* @__PURE__ */ jsx4("td", { className: "py-3.5 px-3.5", children: /* @__PURE__ */ jsx4("div", { className: `h-5 rounded w-20 ${isDark ? "bg-slate-800" : "bg-slate-200"}` }) }),
              /* @__PURE__ */ jsx4("td", { className: "py-3.5 px-3.5", children: /* @__PURE__ */ jsx4("div", { className: `h-4 rounded w-24 ${isDark ? "bg-orange-950/50" : "bg-orange-100"}` }) }),
              /* @__PURE__ */ jsx4("td", { className: "py-3.5 px-3.5", children: /* @__PURE__ */ jsx4("div", { className: `h-4 rounded w-36 ${isDark ? "bg-slate-800" : "bg-slate-200"}` }) })
            ] }, i)) : (previewLeads.length > 0 ? previewLeads : [
              {
                id: "fallback_1",
                companyName: "Databricks Global",
                domain: "databricks.com",
                employeeRange: "Enterprise (5000+)",
                contactName: "Sarah Jenkins",
                contactTitle: "VP of Revenue Operations",
                industry: "SaaS & Cloud",
                buyingIntentScore: 96,
                contactEmail: "s.jenkins@databricks.com",
                contactPhone: "+1 (415) 892-1200"
              },
              {
                id: "fallback_2",
                companyName: "Vercel Inc.",
                domain: "vercel.com",
                employeeRange: "Scaleup (500-1000)",
                contactName: "Marcus Sterling",
                contactTitle: "Chief Marketing Officer",
                industry: "DevTools / AI",
                buyingIntentScore: 92,
                contactEmail: "marcus@vercel.com",
                contactPhone: "+1 (415) 892-XXXX"
              },
              {
                id: "fallback_3",
                companyName: "Ramp Financial",
                domain: "ramp.com",
                employeeRange: "Series D ($750M+)",
                contactName: "Elena Rostova",
                contactTitle: "Head of Growth Partnerships",
                industry: "Fintech",
                buyingIntentScore: 98,
                contactEmail: "elena.r@ramp.com",
                contactPhone: "+1 (212) 555-0199"
              }
            ]).map((lead) => {
              const maskedEmail = lead.contactEmail ? lead.contactEmail.replace(/^([^@]{2})[^@]+(@.*)$/, "$1\u2022\u2022\u2022\u2022$2") : "verified\u2022\u2022\u2022\u2022@domain.com";
              const maskedPhone = lead.contactPhone ? lead.contactPhone.slice(0, -4) + "XXXX" : "+1 (555) \u2022\u2022\u2022-XXXX";
              return /* @__PURE__ */ jsxs3("tr", { className: `transition-colors ${isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50"}`, children: [
                /* @__PURE__ */ jsxs3("td", { className: "py-3.5 px-3.5", children: [
                  /* @__PURE__ */ jsx4("div", { className: `font-bold truncate max-w-[190px] ${isDark ? "text-white" : "text-slate-900"}`, children: lead.companyName }),
                  /* @__PURE__ */ jsxs3("div", { className: `text-[11px] truncate max-w-[190px] ${isDark ? "text-slate-400" : "text-slate-500"}`, children: [
                    lead.domain,
                    " \xB7 ",
                    lead.employeeRange
                  ] })
                ] }),
                /* @__PURE__ */ jsxs3("td", { className: "py-3.5 px-3.5", children: [
                  /* @__PURE__ */ jsx4("div", { className: `font-semibold truncate max-w-[180px] ${isDark ? "text-slate-200" : "text-slate-900"}`, children: lead.contactName }),
                  /* @__PURE__ */ jsx4("div", { className: `text-[11px] truncate max-w-[180px] ${isDark ? "text-slate-400" : "text-slate-500"}`, children: lead.contactTitle })
                ] }),
                /* @__PURE__ */ jsx4("td", { className: "py-3.5 px-3.5", children: /* @__PURE__ */ jsx4("span", { className: `px-2.5 py-0.5 rounded-md border text-[11px] font-medium whitespace-nowrap ${isDark ? "bg-slate-800 text-slate-300 border-slate-700/60" : "bg-slate-100 text-slate-700 border-slate-200"}`, children: lead.industry || "Enterprise SaaS" }) }),
                /* @__PURE__ */ jsx4("td", { className: "py-3.5 px-3.5", children: /* @__PURE__ */ jsxs3("span", { className: "inline-flex items-center gap-1 font-extrabold text-orange-500 whitespace-nowrap", children: [
                  /* @__PURE__ */ jsx4(TrendingUp, { className: "w-3.5 h-3.5" }),
                  " ",
                  lead.buyingIntentScore || 88,
                  "% Intent"
                ] }) }),
                /* @__PURE__ */ jsx4("td", { className: "py-3.5 px-3.5", children: /* @__PURE__ */ jsxs3("div", { className: `flex flex-col gap-1 font-mono text-[11px] ${isDark ? "text-emerald-400" : "text-emerald-700"}`, children: [
                  /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-1.5 truncate max-w-[200px]", children: [
                    /* @__PURE__ */ jsx4(Mail, { className: "w-3.5 h-3.5 shrink-0" }),
                    /* @__PURE__ */ jsx4("span", { className: "truncate", children: maskedEmail })
                  ] }),
                  /* @__PURE__ */ jsxs3("div", { className: `flex items-center gap-1.5 text-[10px] truncate max-w-[200px] ${isDark ? "text-slate-400" : "text-slate-500"}`, children: [
                    /* @__PURE__ */ jsx4(Phone, { className: "w-3 h-3 shrink-0 text-slate-400" }),
                    /* @__PURE__ */ jsx4("span", { children: maskedPhone })
                  ] })
                ] }) })
              ] }, lead.id);
            }) })
          ] }) }),
          /* @__PURE__ */ jsxs3("div", { className: `mt-5 p-4 sm:p-5 border rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${isDark ? "bg-gradient-to-r from-orange-950/60 via-slate-900 to-slate-950 border-orange-500/30" : "bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50/50 border-orange-200 shadow-xs"}`, children: [
            /* @__PURE__ */ jsxs3("div", { className: "flex items-start sm:items-center gap-3", children: [
              /* @__PURE__ */ jsx4("div", { className: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-md", children: /* @__PURE__ */ jsx4(Lock, { className: "w-4 h-4 sm:w-5 sm:h-5" }) }),
              /* @__PURE__ */ jsxs3("div", { children: [
                /* @__PURE__ */ jsx4("h4", { className: `text-xs sm:text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`, children: "Access Complete 10,363,428 Decision Maker Database" }),
                /* @__PURE__ */ jsxs3("p", { className: `text-[11px] sm:text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`, children: [
                  "Sign in or create an account to instantly receive ",
                  /* @__PURE__ */ jsx4("strong", { children: "100 free credits / day" }),
                  " and reveal phone numbers and verified emails."
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx4(
              "button",
              {
                type: "button",
                onClick: () => handleOpenAuth("free"),
                className: "w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-500 rounded-xl shadow-md whitespace-nowrap cursor-pointer transition-colors text-center shrink-0",
                children: user ? "Go to Dashboard \u2192" : "Sign In / Claim 100 Free Credits \u2192"
              }
            )
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx4(PublicPageBlocks, { id: "home", data: layout }),
    /* @__PURE__ */ jsx4("section", { id: "features", className: `py-14 sm:py-24 px-4 sm:px-6 border-t ${isDark ? "bg-slate-900 border-slate-800" : "bg-slate-100 border-slate-200"}`, children: /* @__PURE__ */ jsxs3("div", { className: "max-w-7xl mx-auto space-y-10 sm:space-y-14", children: [
      /* @__PURE__ */ jsxs3("div", { className: "text-center max-w-2xl mx-auto space-y-3", children: [
        /* @__PURE__ */ jsxs3("div", { className: `inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${isDark ? "bg-slate-800 text-orange-400 border border-slate-700" : "bg-white text-orange-600 border border-slate-200 shadow-xs"}`, children: [
          /* @__PURE__ */ jsx4(Layers, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ jsx4("span", { children: "Engineered for Revenue Velocity" })
        ] }),
        /* @__PURE__ */ jsx4("h2", { className: `text-2xl sm:text-4xl font-extrabold font-display ${isDark ? "text-white" : "text-slate-900"}`, children: "Enterprise Lead Intelligence Capabilities" }),
        /* @__PURE__ */ jsx4("p", { className: `text-xs sm:text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`, children: "Modern search and filter infrastructure built to eliminate bounce-backs and power repeatable pipeline." })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6", children: [
        /* @__PURE__ */ jsxs3("div", { className: `p-5 sm:p-7 rounded-2xl border transition-all space-y-4 ${isDark ? "bg-slate-950/70 border-slate-800 hover:border-orange-500/40" : "bg-white border-slate-200 hover:border-orange-400 shadow-sm"}`, children: [
          /* @__PURE__ */ jsx4("div", { className: `w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${isDark ? "bg-orange-950/70 border border-orange-800/50 text-orange-400" : "bg-orange-100 text-orange-600"}`, children: /* @__PURE__ */ jsx4(TrendingUp, { className: "w-5 h-5 sm:w-6 sm:h-6" }) }),
          /* @__PURE__ */ jsx4("h3", { className: `text-base sm:text-lg font-bold font-display ${isDark ? "text-white" : "text-slate-900"}`, children: "Deep Intent & Buying Signals" }),
          /* @__PURE__ */ jsx4("p", { className: `text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`, children: "Filter prospect lists by active buying velocity, recent hiring growth, Series funding rounds, and technographic changes." })
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: `p-5 sm:p-7 rounded-2xl border transition-all space-y-4 ${isDark ? "bg-slate-950/70 border-slate-800 hover:border-orange-500/40" : "bg-white border-slate-200 hover:border-orange-400 shadow-sm"}`, children: [
          /* @__PURE__ */ jsx4("div", { className: `w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${isDark ? "bg-orange-950/70 border border-orange-800/50 text-orange-400" : "bg-orange-100 text-orange-600"}`, children: /* @__PURE__ */ jsx4(ShieldCheck, { className: "w-5 h-5 sm:w-6 sm:h-6" }) }),
          /* @__PURE__ */ jsx4("h3", { className: `text-base sm:text-lg font-bold font-display ${isDark ? "text-white" : "text-slate-900"}`, children: "99.4% Deliverable Work Emails" }),
          /* @__PURE__ */ jsx4("p", { className: `text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`, children: "Zero bounce-backs. Every email address is verified via dynamic SMTP pinging, MX integrity testing, and anti-spam filters." })
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: `p-5 sm:p-7 rounded-2xl border transition-all space-y-4 ${isDark ? "bg-slate-950/70 border-slate-800 hover:border-orange-500/40" : "bg-white border-slate-200 hover:border-orange-400 shadow-sm"}`, children: [
          /* @__PURE__ */ jsx4("div", { className: `w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${isDark ? "bg-orange-950/70 border border-orange-800/50 text-orange-400" : "bg-orange-100 text-orange-600"}`, children: /* @__PURE__ */ jsx4(Download, { className: "w-5 h-5 sm:w-6 sm:h-6" }) }),
          /* @__PURE__ */ jsx4("h3", { className: `text-base sm:text-lg font-bold font-display ${isDark ? "text-white" : "text-slate-900"}`, children: "Instant CSV & CRM Exports" }),
          /* @__PURE__ */ jsx4("p", { className: `text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`, children: "Download filtered decision maker lists to formatted CSV with full contact names, direct dials, company revenues, and intent scores." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx4("section", { id: "pricing", className: `py-14 sm:py-24 px-4 sm:px-6 border-t ${isDark ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"}`, children: /* @__PURE__ */ jsxs3("div", { className: "max-w-7xl mx-auto space-y-10 sm:space-y-14", children: [
      /* @__PURE__ */ jsxs3("div", { className: "text-center max-w-3xl mx-auto space-y-3 sm:space-y-4", children: [
        /* @__PURE__ */ jsxs3("div", { className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${isDark ? "bg-orange-950/80 border border-orange-800/70 text-orange-400" : "bg-orange-100 border border-orange-200 text-orange-800"}`, children: [
          /* @__PURE__ */ jsx4(Zap, { className: "w-3.5 h-3.5 fill-current" }),
          /* @__PURE__ */ jsx4("span", { children: "Transparent Daily Replenished Credits" })
        ] }),
        /* @__PURE__ */ jsx4("h2", { className: `text-2xl sm:text-4xl font-extrabold font-display tracking-tight ${isDark ? "text-white" : "text-slate-900"}`, children: "Predictable Pricing with Daily Refreshed Credits" }),
        /* @__PURE__ */ jsxs3("p", { className: `text-sm sm:text-base ${isDark ? "text-slate-400" : "text-slate-600"}`, children: [
          "Start free with ",
          /* @__PURE__ */ jsx4("strong", { children: "100 verified credits every 24 hours" }),
          ". Scale effortlessly with daily allowances from $10/mo up to unlimited."
        ] })
      ] }),
      /* @__PURE__ */ jsx4("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch", children: PRICING_PLANS.map((plan) => /* @__PURE__ */ jsxs3(
        "div",
        {
          className: `relative rounded-2xl p-5 sm:p-7 border flex flex-col justify-between transition-all hover:shadow-2xl ${isDark ? plan.popular ? "border-orange-500 bg-slate-900/95 ring-2 ring-orange-500/30 shadow-xl" : "border-slate-800 bg-slate-900/60 hover:border-slate-700" : plan.popular ? "border-orange-500 bg-orange-50/20 ring-2 ring-orange-500/20 shadow-lg" : "border-slate-200 bg-white hover:border-slate-300 shadow-sm"}`,
          children: [
            plan.popular && /* @__PURE__ */ jsx4("div", { className: "absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-orange-600 text-white shadow-md whitespace-nowrap", children: "Most Popular \u{1F525}" }),
            /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsx4("div", { className: "flex items-center justify-between gap-2 mb-2", children: /* @__PURE__ */ jsx4("h3", { className: `text-lg font-bold font-display ${isDark ? "text-white" : "text-slate-900"}`, children: plan.name }) }),
              /* @__PURE__ */ jsx4("span", { className: `inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase border mb-4 ${plan.badgeColor}`, children: plan.badge }),
              /* @__PURE__ */ jsxs3("div", { className: "mb-4", children: [
                /* @__PURE__ */ jsxs3("div", { className: "flex items-baseline gap-1", children: [
                  /* @__PURE__ */ jsx4("span", { className: `text-3xl sm:text-4xl font-extrabold font-display ${isDark ? "text-white" : "text-slate-900"}`, children: plan.priceDisplay }),
                  /* @__PURE__ */ jsx4("span", { className: `text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`, children: plan.billingPeriod })
                ] }),
                /* @__PURE__ */ jsxs3("div", { className: `mt-2.5 py-1.5 px-2.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 ${isDark ? "bg-orange-950/60 border-orange-800/60 text-orange-300" : "bg-orange-100/80 border-orange-200 text-orange-900"}`, children: [
                  /* @__PURE__ */ jsx4(Zap, { className: "w-3.5 h-3.5 text-orange-500 shrink-0" }),
                  /* @__PURE__ */ jsx4("span", { children: plan.dailyCreditsDisplay })
                ] })
              ] }),
              /* @__PURE__ */ jsx4("p", { className: `text-xs mb-6 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`, children: plan.tagline }),
              /* @__PURE__ */ jsx4("div", { className: `border-t pt-5 space-y-3 text-xs ${isDark ? "border-slate-800 text-slate-300" : "border-slate-100 text-slate-700"}`, children: plan.features.map((feature, idx) => /* @__PURE__ */ jsxs3("div", { className: "flex items-start gap-2 leading-snug", children: [
                /* @__PURE__ */ jsx4(Check, { className: "w-4 h-4 text-emerald-500 shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsx4("span", { children: feature })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ jsxs3("div", { className: "mt-8 pt-4", children: [
              plan.id === "free" && /* @__PURE__ */ jsx4("div", { className: `text-[11px] text-center mb-2 font-medium ${isDark ? "text-slate-500" : "text-slate-400"}`, children: "No credit card required" }),
              /* @__PURE__ */ jsxs3(
                "button",
                {
                  type: "button",
                  onClick: () => handleOpenAuth(plan.id),
                  className: `w-full py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${plan.popular ? "bg-orange-600 hover:bg-orange-500 text-white shadow-orange-600/30" : plan.id === "unlimited" ? "bg-purple-600 hover:bg-purple-500 text-white" : isDark ? "bg-slate-800 hover:bg-slate-700 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`,
                  children: [
                    /* @__PURE__ */ jsx4("span", { children: plan.ctaText }),
                    /* @__PURE__ */ jsx4(ArrowRight, { className: "w-3.5 h-3.5" })
                  ]
                }
              )
            ] })
          ]
        },
        plan.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsx4("section", { id: "mobile-app", className: `py-14 sm:py-20 px-4 sm:px-6 border-t ${isDark ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"}`, children: /* @__PURE__ */ jsx4("div", { className: "max-w-5xl mx-auto", children: /* @__PURE__ */ jsxs3("div", { className: `rounded-2xl border p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 ${isDark ? "bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border-slate-800 shadow-2xl" : "bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 border-slate-200 shadow-lg"}`, children: [
      /* @__PURE__ */ jsxs3("div", { className: "space-y-4 text-center md:text-left max-w-xl", children: [
        /* @__PURE__ */ jsxs3("div", { className: `inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${isDark ? "bg-emerald-950/80 border border-emerald-700/60 text-emerald-300" : "bg-emerald-100 border border-emerald-200 text-emerald-800"}`, children: [
          /* @__PURE__ */ jsx4(Smartphone, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ jsx4("span", { children: "Official Android Mobile App \xB7 v1.0.5" })
        ] }),
        /* @__PURE__ */ jsx4("h2", { className: `text-2xl sm:text-3xl font-extrabold font-display tracking-tight ${isDark ? "text-white" : "text-slate-900"}`, children: "Take LeadsArrow Everywhere on Android" }),
        /* @__PURE__ */ jsxs3("p", { className: `text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`, children: [
          "Search 10.3M+ decision makers, reveal verified emails & direct phone numbers, and manage your saved target lists straight from your Android phone \u2014 in a fast, lightweight ",
          /* @__PURE__ */ jsx4("strong", { children: "10.5 MB" }),
          " standalone app."
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: `flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-600"}`, children: [
          /* @__PURE__ */ jsxs3("span", { className: "inline-flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsx4(Check, { className: "w-4 h-4 text-emerald-500 shrink-0" }),
            "10.5 MB Lightweight APK"
          ] }),
          /* @__PURE__ */ jsxs3("span", { className: "inline-flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsx4(Check, { className: "w-4 h-4 text-emerald-500 shrink-0" }),
            "Android 7.0+ (arm64-v8a)"
          ] }),
          /* @__PURE__ */ jsxs3("span", { className: "inline-flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsx4(Check, { className: "w-4 h-4 text-emerald-500 shrink-0" }),
            "Signed Release Build"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "flex flex-col items-center gap-3 shrink-0 w-full md:w-auto", children: [
        /* @__PURE__ */ jsxs3(
          "a",
          {
            href: "/downloads/LeadsArrow.apk?v=1.0.5",
            download: "LeadsArrow.apk",
            className: "w-full md:w-auto px-7 py-4 text-sm font-extrabold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl shadow-lg shadow-emerald-600/25 transition-all inline-flex items-center justify-center gap-2.5 transform hover:-translate-y-0.5",
            children: [
              /* @__PURE__ */ jsx4(Download, { className: "w-4 h-4 shrink-0" }),
              /* @__PURE__ */ jsx4("span", { children: "Download LeadsArrow APK" })
            ]
          }
        ),
        /* @__PURE__ */ jsx4("span", { className: `text-[11px] text-center ${isDark ? "text-slate-400" : "text-slate-500"}`, children: "Direct download \xB7 Allow \u201CInstall unknown apps\u201D on Android" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx4("section", { id: "faq", className: `py-14 sm:py-24 px-4 sm:px-6 border-t ${isDark ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`, children: /* @__PURE__ */ jsxs3("div", { className: "max-w-3xl mx-auto space-y-8 sm:space-y-10", children: [
      /* @__PURE__ */ jsxs3("div", { className: "text-center space-y-2", children: [
        /* @__PURE__ */ jsx4("h2", { className: `text-2xl sm:text-3xl font-extrabold font-display ${isDark ? "text-white" : "text-slate-900"}`, children: "Frequently Asked Questions" }),
        /* @__PURE__ */ jsx4("p", { className: `text-xs sm:text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`, children: "Clear answers regarding daily credit allowances, exports, and data accuracy." })
      ] }),
      /* @__PURE__ */ jsx4("div", { className: "space-y-3.5", children: faqs.map((faq, idx) => /* @__PURE__ */ jsxs3(
        "div",
        {
          className: `border rounded-xl overflow-hidden transition-all ${isDark ? "border-slate-800 bg-slate-950/80" : "border-slate-200 bg-white shadow-xs"}`,
          children: [
            /* @__PURE__ */ jsxs3(
              "button",
              {
                type: "button",
                onClick: () => setOpenFaq(openFaq === idx ? -1 : idx),
                className: `w-full px-4 sm:px-5 py-3.5 sm:py-4 text-left font-semibold text-xs sm:text-sm flex items-center justify-between gap-4 cursor-pointer transition-colors ${isDark ? "text-slate-200 hover:bg-slate-900/60" : "text-slate-900 hover:bg-slate-50"}`,
                children: [
                  /* @__PURE__ */ jsx4("span", { children: faq.q }),
                  /* @__PURE__ */ jsx4(
                    ChevronDown,
                    {
                      className: `w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? "rotate-180 text-orange-500" : ""}`
                    }
                  )
                ]
              }
            ),
            openFaq === idx && /* @__PURE__ */ jsx4("div", { className: `px-4 sm:px-5 pb-4 pt-1 text-xs leading-relaxed border-t ${isDark ? "text-slate-400 border-slate-800/60 bg-slate-900/30" : "text-slate-600 border-slate-100 bg-slate-50/50"}`, children: faq.a })
          ]
        },
        idx
      )) })
    ] }) }),
    /* @__PURE__ */ jsx4("section", { className: "py-14 sm:py-20 px-4 sm:px-6 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 text-white text-center", children: /* @__PURE__ */ jsxs3("div", { className: "max-w-3xl mx-auto space-y-5 sm:space-y-6", children: [
      /* @__PURE__ */ jsx4("h2", { className: "text-2xl sm:text-4xl font-black font-display tracking-tight", children: "Ready to Supercharge Your B2B Outbound?" }),
      /* @__PURE__ */ jsx4("p", { className: "text-xs sm:text-base text-orange-100 max-w-xl mx-auto leading-relaxed", children: "Get 100 free verified credits every day on our Free plan. Sign in to start exploring 10M+ decision makers right now." }),
      /* @__PURE__ */ jsx4("div", { className: "pt-2", children: /* @__PURE__ */ jsxs3(
        "button",
        {
          type: "button",
          onClick: () => handleOpenAuth("free"),
          className: "px-7 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-extrabold text-orange-700 bg-white hover:bg-orange-50 rounded-xl shadow-xl transition-all cursor-pointer inline-flex items-center gap-2 transform hover:-translate-y-0.5",
          children: [
            /* @__PURE__ */ jsx4("span", { children: user ? "Open Workspace Dashboard" : "Get Started Free \u2014 100 Credits/Day" }),
            /* @__PURE__ */ jsx4(ArrowRight, { className: "w-4 h-4" })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsx4("footer", { className: "bg-slate-950 text-slate-400 py-10 sm:py-12 px-4 sm:px-6 text-xs border-t border-slate-800 w-full", children: /* @__PURE__ */ jsxs3("div", { className: "max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left", children: [
      /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-2.5 text-white font-bold font-display text-base", children: [
        /* @__PURE__ */ jsx4("span", { className: "w-2.5 h-2.5 rounded-full bg-orange-500 shadow-xs shrink-0" }),
        /* @__PURE__ */ jsx4("span", { children: "LeadsArrow B2B Intelligence" })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "flex flex-wrap items-center justify-center gap-4 sm:gap-6", children: [
        /* @__PURE__ */ jsx4("a", { href: "#features", className: "hover:text-white transition-colors", children: "Features" }),
        /* @__PURE__ */ jsx4("a", { href: "#preview", className: "hover:text-white transition-colors", children: "10M+ Database" }),
        /* @__PURE__ */ jsx4("a", { href: "#pricing", className: "hover:text-white transition-colors", children: "Pricing Plans" }),
        /* @__PURE__ */ jsx4("a", { href: "/downloads/LeadsArrow.apk?v=1.0.5", download: "LeadsArrow.apk", className: "text-emerald-400 hover:text-emerald-300 font-semibold transition-colors", children: "Download Android App" }),
        /* @__PURE__ */ jsx4("a", { href: "#faq", className: "hover:text-white transition-colors", children: "FAQ" }),
        /* @__PURE__ */ jsx4("a", { href: "/blog", className: "hover:text-white transition-colors", children: "Blog" }),
        /* @__PURE__ */ jsx4(
          "button",
          {
            type: "button",
            onClick: () => onAuth("login"),
            className: "hover:text-white transition-colors cursor-pointer",
            children: "Sign In"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "text-slate-500 text-[11px] sm:text-xs", children: [
        "\xA9 ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " LeadsArrow Inc. All rights reserved."
      ] })
    ] }) })
  ] });
}

// server/publicLanding.jsx
import { jsx as jsx5 } from "react/jsx-runtime";
var markupByTheme = /* @__PURE__ */ new Map();
function renderPublicLanding(template, cookie = "", layout = null) {
  const light = /(?:^|;\s*)leadsarrow_theme=light(?:;|$)/.test(cookie);
  if (layout) {
    return template.replace(/<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/, () => renderToStaticMarkup(/* @__PURE__ */ jsx5("div", { id: "public-landing", children: /* @__PURE__ */ jsx5(LandingPageView, { isDark: !light, layout }) })));
  }
  if (!markupByTheme.has(light)) {
    markupByTheme.set(light, renderToStaticMarkup(
      /* @__PURE__ */ jsx5("div", { id: "public-landing", children: /* @__PURE__ */ jsx5(LandingPageView, { isDark: !light }) })
    ));
  }
  return template.replace(
    /<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/,
    () => "<!-- public-landing -->" + markupByTheme.get(light) + "<!-- /public-landing -->"
  );
}

// server/app.ts
function embedPublishedLayout(html, id, content) {
  if (!content) return html;
  const json = JSON.stringify(content).replaceAll("<", "\\u003c");
  return html.replace("</body>", () => `<script type="application/json" id="published-page-layout" data-page="${id}">${json}</script></body>`);
}
async function createApp(projectRoot = process.cwd()) {
  const app = express();
  app.use(express.json({ limit: "500mb" }));
  app.use(express.urlencoded({ limit: "500mb", extended: true }));
  app.use(optionalAuthMiddleware);
  app.use(["/api", "/downloads"], (_req, res, next) => {
    res.set("X-Robots-Tag", "noindex, nofollow");
    next();
  });
  app.use("/api", routes_default, (_req, res) => res.status(404).json({ error: "API endpoint not found." }));
  app.use(["/admin", "/superadmin", "/dashboard", "/auth", "/login", "/profile", "/finder", "/lists", "/custom", "/schema"], (_req, res) => {
    res.set("X-Robots-Tag", "noindex, nofollow").status(404).type("html").send("<h1>Page not found</h1>");
  });
  const distPath = path2.join(projectRoot, "dist");
  const vite = process.env.NODE_ENV === "production" ? null : await createViteServer({
    root: projectRoot,
    server: { middlewareMode: true },
    appType: "custom"
  });
  app.get(["/robots.txt", "/sitemap.xml"], async (req, res, next) => {
    try {
      const settings = await readPublicSeoSettings();
      const urls = await listIndexableUrls(settings);
      res.set("Cache-Control", "no-cache");
      if (req.path === "/robots.txt") {
        const sitemap = urls.length ? `Sitemap: ${settings.siteUrl}sitemap.xml
` : "";
        return res.type("text/plain").send(`User-agent: *
Disallow: /api/
Disallow: /downloads/
${sitemap}`);
      }
      if (!urls.length) return res.status(404).type("text/plain").send("No indexable pages.");
      res.type("application/xml").send(renderSitemap(urls));
    } catch (error) {
      next(error);
    }
  });
  app.get(["/", "/index.html"], async (req, res, next) => {
    try {
      const [settings, template, layout] = await Promise.all([
        readPublicSeoSettings(),
        readFile2(path2.join(vite ? projectRoot : distPath, "index.html"), "utf8"),
        readPublishedPageContent("home")
      ]);
      const html = vite ? await vite.transformIndexHtml(req.originalUrl, template) : template;
      const privateEntry = Boolean(req.headers.authorization) || req.query.app === "android" || req.query.platform === "apk";
      const indexable = settings.indexable && !privateEntry;
      if (privateEntry) res.set("X-Robots-Tag", "noindex, nofollow");
      res.set("Cache-Control", "no-cache, no-store, must-revalidate").type("html").send(embedPublishedLayout(renderPublicLanding(renderSeoHead(html, settings, indexable), req.headers.cookie, layout), "home", layout));
    } catch (error) {
      next(error);
    }
  });
  app.get(["/blog", "/blog/:slug([a-z0-9-]+)"], async (req, res, next) => {
    try {
      const [home, template] = await Promise.all([
        readPublicSeoSettings(),
        readFile2(path2.join(vite ? projectRoot : distPath, "index.html"), "utf8")
      ]);
      const html = vite ? await vite.transformIndexHtml(req.originalUrl, template) : template;
      const shell = html.replace(/<!-- public-landing -->[\s\S]*?<!-- \/public-landing -->/, "");
      res.set("Cache-Control", "no-cache, no-store, must-revalidate");
      if (!req.params.slug) {
        const [settings, layout] = await Promise.all([readPublicBlogIndexSeo(home), readPublishedPageContent("blog")]);
        return res.type("html").send(embedPublishedLayout(renderSeoHead(shell, settings, settings.indexable), "blog", layout));
      }
      let article;
      let unavailable = false;
      try {
        article = await readPublicPostSeo(req.params.slug, home);
      } catch (error) {
        unavailable = true;
        console.warn("[SEO] Published post metadata unavailable:", error instanceof Error ? error.message : error);
      }
      if (!article) {
        return res.set("X-Robots-Tag", "noindex, nofollow").status(unavailable ? 503 : 404).type("html").send(shell.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, '<title>LeadsArrow Blog</title><meta name="robots" content="noindex, nofollow">'));
      }
      res.type("html").send(renderSeoHead(shell, article.settings, article.settings.indexable, article));
    } catch (error) {
      next(error);
    }
  });
  app.use(vite ? vite.middlewares : express.static(distPath, { index: false }));
  app.use((_req, res) => {
    res.set("X-Robots-Tag", "noindex").status(404).type("html").send('<h1>Page not found</h1><p><a href="/">Return to LeadsArrow</a></p>');
  });
  return app;
}

// server.ts
async function startServer() {
  const PORT = Number(process.env.PORT) || 3e3;
  try {
    await initDatabaseSchema();
    void getSessionSigningKey().catch((error) => {
      console.error("[Session startup]", error?.code ?? "Signing key unavailable");
    });
    startLeadIndexSync();
    await runGlobalDailyCreditReplenishmentSweep();
    setInterval(() => {
      runGlobalDailyCreditReplenishmentSweep().catch((e) => console.error("[Daily Credit Sweep Error]:", e.message));
    }, 15 * 60 * 1e3);
    console.log("MySQL schema initialized and daily credit replenishment job active.");
  } catch (err) {
    console.error("Failed to initialize MySQL:", err.message);
  }
  const app = await createApp(fileURLToPath(new URL(".", import.meta.url)));
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LeadsArrow B2B Intelligence Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
