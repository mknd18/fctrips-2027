// User Roles
export enum EUserRole {
  ADMIN = "admin",
  MANAGER = "manager",
  EDITOR = "editor",
  WORKER = "worker",
  USER = "user",
}

// Status
export enum EStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

// Destination Types
export enum EDestinationType {
  WORLD = "world",
  INDIA = "india",
}

// Package Labels
export enum ELabel {
  TRENDING = "trending",
  NEW = "new",
  HOT = "hot",
}

export enum ERoomType {
  SINGLE = "Single",
  DOUBLE = "Double",
  TWIN = "Twin",
  APPARTMENT = "Appartment",
  KING = "King",
  QUEEN = "Queen",
  STUDIO = "Studio",
  SUITE = "Suite",
  MINI_SUITE = "Mini Suite",
  PRESIDENT_SUITE = "President Suite",
  VILLA = "Villa",
  BUNGALOW = "Bungalow",
  TRIPLE = "Triple",
  QUAD = "Quad",
}

// Package Category Names
export enum EPackageCategoryNames {
  CORPORATE = "corporate",
  TRADEFAIR = "tradefair",
  LEISURE = "leisure",
  EDUCATIONAL = "educational",
}

// Trade Fair Regions
export enum ETradeFairRegion {
  CHINA = "china",
  EUROPE = "europe",
  ARAB = "arab",
  ISRAEL = "israel",
  AMERICA = "america",
  GLOBAL = "global",
}

// Package Grouping
export enum EPackageCategoryGroup {
  INDIVIDUAL = "individual",
  GROUP = "group",
  FIXED_DEPARTURE = "fixed departure",
}

// Package Offer
export enum EOfferName {
  EARLY_BIRD = "early bird",
  LIMITED_TIME = "limited time",
  LIMITED_QUANTITY = "limited quantity",
  SEASONAL = "seasonal",
}

// Currencies
export enum ECurrency {
  INR = "INR",
  USD = "USD",
  EUR = "EUR",
  AED = "AED",
}

// Categories
export enum ECategory {
  POST = "post",
  INDIA = "india",
  WORLD = "world",
  TRADEFAIR = "tradefair",
  PACKAGE = "package",
}

// Tag Types
export enum ETagType {
  POST = "post",
  PACKAGE = "package",
  PAGE = "page",
}

// Template
export enum ETemplate {
  DEFAULT = "default",
  EXPO = "expo",
  FD = "fd",
}

// Icons name
export enum EIcon {
  MEAL = "meal",
  TAXI = "taxi",
  ARRIVAL = "arrival",
}
