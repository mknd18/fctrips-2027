// The API description shown at /api/docs. Request bodies come from the Joi
// schemas, so a changed check shows up by itself. A new route needs an entry in
// `paths`; the tests fail when a route and this file do not match.
import Joi from "joi";
import {
  ECategory,
  EPackageCategoryNames,
  ETagType,
  EUserRole,
  PaginationConfig,
} from "../constants/application";
import {
  createCategorySchema,
  updateCategorySchema,
} from "../dto/category.dto";
import {
  createDestinationSchema,
  updateDestinationSchema,
} from "../dto/destination.dto";
import {
  phoneNumberValidationSchema,
  publicLeadValidationSchema,
} from "../dto/lead.dto";
import { createNewsletterSubscriberValidationSchema } from "../dto/newsletterSubscriber.dto";
import {
  createPackageValidationSchema,
  updatePackageValidationSchema,
} from "../dto/package.dto";
import { createPostSchema, updatePostSchema } from "../dto/post.dto";
import { createTagSchema, updateTagSchema } from "../dto/tag.dto";
import {
  ValidateChangePasswordBody,
  ValidateForgotPasswordBody,
  ValidateResetPasswordBody,
  validateLoginBody,
  validateRegisterBody,
} from "../services/validation.service";
import examples from "./examples";
import { JsonSchema, requestSchema, responseSchema } from "./joiToSchema";

/** Every request body: its Joi schema and the examples offered for it. */
export const requestBodies: Record<
  string,
  { joi: Joi.Schema; examples: Record<string, object> }
> = {
  Register: {
    joi: validateRegisterBody,
    examples: { sample: examples.register },
  },
  Login: { joi: validateLoginBody, examples: { sample: examples.login } },
  ForgotPassword: {
    joi: ValidateForgotPasswordBody,
    examples: { sample: examples.forgotPassword },
  },
  ResetPassword: {
    joi: ValidateResetPasswordBody,
    examples: { sample: examples.resetPassword },
  },
  ChangePassword: {
    joi: ValidateChangePasswordBody,
    examples: { sample: examples.changePassword },
  },
  CreatePost: {
    joi: createPostSchema,
    examples: { sample: examples.createPost },
  },
  UpdatePost: {
    joi: updatePostSchema,
    examples: { sample: examples.updatePost },
  },
  CreateCategory: {
    joi: createCategorySchema,
    examples: { sample: examples.createCategory },
  },
  UpdateCategory: {
    joi: updateCategorySchema,
    examples: { sample: examples.updateCategory },
  },
  CreateTag: { joi: createTagSchema, examples: { sample: examples.createTag } },
  UpdateTag: { joi: updateTagSchema, examples: { sample: examples.updateTag } },
  CreateDestination: {
    joi: createDestinationSchema,
    examples: { sample: examples.createDestination },
  },
  UpdateDestination: {
    joi: updateDestinationSchema,
    examples: { sample: examples.updateDestination },
  },
  CreatePackage: {
    joi: createPackageValidationSchema,
    examples: {
      leisure: examples.createPackage,
      tradeFairDraft: examples.createTradeFair,
    },
  },
  UpdatePackage: {
    joi: updatePackageValidationSchema,
    examples: { sample: examples.updatePackage },
  },
  CreateEnquiry: {
    joi: publicLeadValidationSchema,
    examples: { sample: examples.createLead },
  },
  CreateNewsletterSubscriber: {
    joi: createNewsletterSubscriberValidationSchema,
    examples: { sample: examples.createNewsletterSubscriber },
  },
};

// ---- Building blocks

const string: JsonSchema = { type: "string" };
const integer: JsonSchema = { type: "integer" };
const boolean: JsonSchema = { type: "boolean" };
const date: JsonSchema = { type: "string", format: "date-time" };
const objectId: JsonSchema = {
  type: "string",
  pattern: "^[a-fA-F0-9]{24}$",
  example: "665f1c2ab7e4d3001f8a9b01",
};
const list = (items: JsonSchema): JsonSchema => ({ type: "array", items });
const object = (properties: Record<string, JsonSchema>): JsonSchema => ({
  type: "object",
  properties,
});
const ref = (name: string): JsonSchema => ({
  $ref: `#/components/schemas/${name}`,
});

const saved = { _id: objectId, slug: string, createdAt: date, updatedAt: date };
const pagination = object({
  total: integer,
  page: integer,
  limit: integer,
  totalPages: integer,
});
const pageList = (item: string) =>
  object({ result: list(ref(item)), pagination });
const cursorList = (item: string) =>
  object({
    result: list(ref(item)),
    pagination: {
      ...pagination,
      description: "`page` is always 1 here. Use `nextCursor` instead.",
    },
    nextCursor: {
      ...date,
      nullable: true,
      description: "Send this as `cursor` to get the next items.",
    },
    hasMore: boolean,
  });

const pick = (schema: JsonSchema, names: string[]): JsonSchema => {
  const all = schema.properties as Record<string, JsonSchema>;
  return object(Object.fromEntries(names.map((name) => [name, all[name]])));
};

// ---- Records in responses

const post = responseSchema(createPostSchema, {
  ...saved,
  author: ref("Author"),
  categories: list(ref("Link")),
  tags: list(ref("Link")),
  meta: object({
    views: integer,
    likes: integer,
    shares: integer,
    readingTime: { ...integer, description: "Minutes" },
  }),
  publishedAt: date,
});

const destination = responseSchema(createDestinationSchema, {
  ...saved,
  author: ref("Author"),
  tags: list(ref("Link")),
  publishedAt: date,
});

const packageBase = responseSchema(createPackageValidationSchema, {});
const packageRecord = responseSchema(createPackageValidationSchema, {
  ...saved,
  destination: ref("PackageDestination"),
  author: ref("Author"),
  tags: list(ref("Link")),
  flight: {
    ...list((packageBase.properties as Record<string, JsonSchema>).flight),
    description: "A list here, although a request sends one object.",
  },
  publishedAt: date,
});

const postCard = pick(post, [
  "_id",
  "title",
  "slug",
  "excerpt",
  "featuredImage",
  "publishedAt",
  "meta",
  "author",
]);
const postCardWith = (added: Record<string, JsonSchema>) =>
  object({
    ...(postCard.properties as Record<string, JsonSchema>),
    ...added,
  });

const schemas: Record<string, JsonSchema> = {
  Error: {
    ...object({
      success: { type: "boolean", enum: [false] },
      statusCode: integer,
      message: string,
      data: { type: "object", nullable: true, description: "Always null" },
      timestamp: date,
      request: {
        type: "object",
        description: "Only when the server does not run with ENV=production",
      },
      trace: {
        type: "object",
        nullable: true,
        description: "Only when the server does not run with ENV=production",
      },
    }),
  },
  Author: object({
    _id: objectId,
    fullname: string,
    email: string,
    role: {
      type: "string",
      enum: Object.values(EUserRole),
      description: "Missing in the reply to a create and to a get by id",
    },
  }),
  Link: {
    ...object({ _id: objectId, name: string, slug: string }),
    description: "A linked category or tag",
  },
  PackageDestination: object({
    _id: objectId,
    name: string,
    slug: string,
    location: (destination.properties as Record<string, JsonSchema>).location,
  }),
  DeletedId: object({ _id: objectId }),

  Post: post,
  PostListItem: postCardWith({ categories: list(ref("Link")) }),
  RecentPost: postCardWith({
    author: object({ _id: objectId, fullname: string }),
    categories: list(ref("Link")),
    tags: list(ref("Link")),
  }),
  RelatedPost: postCard,

  Category: responseSchema(createCategorySchema, saved),
  Tag: responseSchema(createTagSchema, saved),

  Destination: destination,
  DestinationListItem: object({
    ...(pick(destination, [
      "_id",
      "name",
      "title",
      "slug",
      "excerpt",
      "featuredImage",
      "destinationType",
      "location",
      "publishedAt",
    ]).properties as Record<string, JsonSchema>),
    tags: {
      ...list(object({ _id: objectId })),
      description: "Ids only. The list does not load tag names.",
    },
  }),

  Package: packageRecord,
  PackageListItem: object({
    name: { type: "string", description: "The same text as `title`" },
    ...(pick(packageRecord, [
      "_id",
      "title",
      "slug",
      "excerpt",
      "durationNights",
      "featuredImage",
      "inclusions",
      "packageCategory",
      "tradeFair",
      "price",
      "offer",
      "rating",
      "label",
      "destination",
      "tags",
    ]).properties as Record<string, JsonSchema>),
  }),
  PackageSlug: pick(packageRecord, ["_id", "title", "slug", "updatedAt"]),

  Enquiry: object({
    _id: objectId,
    fullname: string,
    email: string,
    phone: responseSchema(phoneNumberValidationSchema, {}),
    message: string,
  }),
  NewsletterSubscriber: object({
    _id: objectId,
    name: string,
    email: string,
    isActive: boolean,
  }),
  CurrentUser: object({
    id: objectId,
    email: string,
    fullname: string,
    role: { type: "string", enum: Object.values(EUserRole) },
  }),
  CompanyDetails: object({
    name: string,
    brandName: string,
    logo: string,
    contact: object({
      website: string,
      contactPerson: string,
      email: string,
      phone: string,
      address: string,
    }),
    slugs: object({ unsubscribe: string }),
    social: object({
      facebook: string,
      instagram: string,
      twitter: string,
      linkedin: string,
    }),
    copyright: object({ name: string, url: string, year: integer }),
  }),

  ...Object.fromEntries(
    Object.entries(requestBodies).map(([name, { joi }]) => [
      `${name}Body`,
      requestSchema(joi),
    ]),
  ),
};

// ---- Operations

const path = (name: string, schema: JsonSchema, description?: string) => ({
  name,
  in: "path",
  required: true,
  schema,
  description,
});
const query = (
  name: string,
  schema: JsonSchema,
  description?: string,
  required = false,
) => ({ name, in: "query", required, schema, description });

const id = path("id", objectId);
const slug = path("slug", string);
const slugOnly = path("slugOrId", string, "The slug. An id gives 404.");
const idOnly = path("slugOrId", objectId, "The id. A slug gives 400.");
const cursorQuery = [
  query("cursor", date, "The `nextCursor` of the previous reply"),
  query("limit", {
    ...integer,
    minimum: 1,
    maximum: PaginationConfig.MAX_POSTS_PER_PAGE,
    default: PaginationConfig.DEFAULT_PAGE_LIMIT,
  }),
];
const pageQuery = (types: string[]) => [
  query("page", { ...integer, minimum: 1, default: 1 }),
  query("limit", { ...integer, minimum: 1, default: 10 }, "No maximum"),
  query("type", { type: "string", enum: types }),
];

type Operation = {
  tag: string;
  summary: string;
  description?: string;
  /** Who may call it. Left out means everyone. */
  access?: "user" | "admin";
  parameters?: object[];
  body?: string;
  status?: number;
  data?: JsonSchema;
  /** Failures of this route: status and reason. 401, 403 and 500 are added. */
  errors?: Record<number, string>;
};

const failure = (description: string) => ({
  description,
  content: { "application/json": { schema: ref("Error") } },
});

const success = (status: number, data?: JsonSchema) => {
  if (status === 204) return { description: "Done. The reply has no body." };
  const schema = object({
    succcess: {
      type: "boolean",
      enum: [true],
      description: "Really spelled with three c's",
    },
    statusCode: { type: "integer", enum: [status] },
    message: string,
    data: data ?? { type: "object", nullable: true, description: "null" },
  });
  return {
    description: status === 201 ? "Saved" : "Done",
    content: { "application/json": { schema } },
  };
};

const operation = ({
  tag,
  summary,
  description,
  access,
  parameters,
  body,
  status = 200,
  data,
  errors = {},
}: Operation) => {
  const reasons: Record<number, string> = { ...errors };
  if (access) {
    reasons[401] = "Not signed in, or the token is wrong or has expired";
    reasons[403] =
      access === "admin"
        ? "Signed in without the `admin` role, or the account is blocked"
        : "The account is blocked";
  }
  reasons[500] ??= "Server error";

  return {
    tags: [tag],
    summary,
    description: [
      access === "admin" && "**Admin only.**",
      access === "user" && "**Any signed-in user.**",
      description,
    ]
      .filter(Boolean)
      .join(" "),
    security: access ? [{ bearerToken: [] }, { loginCookie: [] }] : [],
    ...(parameters && { parameters }),
    ...(body && {
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: ref(`${body}Body`),
            examples: Object.fromEntries(
              Object.entries(requestBodies[body].examples).map(
                ([name, value]) => [name, { value }],
              ),
            ),
          },
        },
      },
    }),
    responses: {
      [status]: success(status, data),
      ...Object.fromEntries(
        Object.entries(reasons).map(([code, reason]) => [
          code,
          failure(reason),
        ]),
      ),
    },
  };
};

const badBody = "The body fails a check. The message does not say which field";
const badId = "The id is not valid";
const notFound = "Not found, or deleted";
const duplicate = (field: string) =>
  `Server error. Also the reply when the ${field} is already in use`;

const paths = {
  "/": {
    get: operation({ tag: "Other", summary: "Welcome message" }),
  },

  // ---- Account
  "/api/v1/register": {
    post: operation({
      tag: "Account",
      summary: "Create an account",
      description:
        "The role is always `user`. Sends a confirmation email. `phone` is digits with the country code and no plus sign.",
      body: "Register",
      status: 201,
      data: object({ id: objectId, fullname: string, email: string }),
      errors: {
        403: "The email already has an account",
        422: "The body or the phone number fails a check",
      },
    }),
  },
  "/api/v1/verification/{token}": {
    put: operation({
      tag: "Account",
      summary: "Confirm an account",
      description:
        "Sends a welcome email. For an account that is already confirmed, `data` is null.",
      parameters: [
        path("token", string, "From the confirmation email"),
        query("code", string, "Six digits, from the same email", true),
      ],
      data: { ...object({ id: objectId, fullname: string }), nullable: true },
      errors: { 400: "Wrong token or code" },
    }),
  },
  "/api/v1/login": {
    post: operation({
      tag: "Account",
      summary: "Sign in",
      description:
        "Sets two cookies, `accessToken` and `refreshToken`. The tokens are not in the reply. A new login ends the refresh token of the previous one.",
      body: "Login",
      errors: {
        400: "Wrong email or password, or the body fails a check",
        403: "The account is blocked or not confirmed",
      },
    }),
  },
  "/api/v1/refresh-token": {
    post: operation({
      tag: "Account",
      summary: "Renew the access token",
      description:
        "Reads the cookies. While the `accessToken` cookie exists, it is returned in `data`. Otherwise a new one is set as a cookie and `data` is empty.",
      data: object({ accessToken: string }),
      errors: {
        401: "No refresh cookie, or signed out",
        500: "Server error. Also the reply to a damaged or expired refresh token",
      },
    }),
  },
  "/api/v1/self-identification": {
    get: operation({
      tag: "Account",
      summary: "Who am I",
      access: "user",
      data: ref("CurrentUser"),
      errors: { 404: "The account no longer exists" },
    }),
  },
  "/api/v1/logout": {
    put: operation({
      tag: "Account",
      summary: "Sign out",
      description:
        "Clears both cookies and the refresh token. A copied access token keeps working until it expires.",
      errors: {
        401: "No refresh cookie",
        500: "Server error. Also the reply to a damaged or expired refresh token",
      },
    }),
  },
  "/api/v1/change-password": {
    put: operation({
      tag: "Account",
      summary: "Change your own password",
      description: "Sends an email that the password was changed.",
      access: "user",
      body: "ChangePassword",
      status: 201,
      errors: {
        400: "The old password is wrong, or the new one is the same",
        404: "The account no longer exists",
        422: "The body fails a check",
      },
    }),
  },
  "/api/v1/forgot-password": {
    put: operation({
      tag: "Account",
      summary: "Ask for a password reset email",
      description: "The link in the email works for 15 minutes.",
      body: "ForgotPassword",
      errors: {
        400: "The account is not confirmed",
        404: "No account has this email",
        422: "The body fails a check",
      },
    }),
  },
  "/api/v1/reset-password/{token}": {
    put: operation({
      tag: "Account",
      summary: "Set a new password with the emailed token",
      parameters: [path("token", string, "From the reset email")],
      body: "ResetPassword",
      errors: {
        400: "The link has expired, or the account is not confirmed",
        404: "The token is unknown or already used",
        422: "The body fails a check",
      },
    }),
  },

  // ---- Packages
  "/api/v1/package": {
    get: operation({
      tag: "Packages",
      summary: "List published packages",
      description: "Newest first. Trade fairs are packages too.",
      parameters: [
        ...cursorQuery,
        query("category", {
          type: "string",
          enum: Object.values(EPackageCategoryNames),
        }),
        query("destination", objectId, "Ignored when it is not a valid id"),
        query(
          "minPrice",
          { type: "number" },
          "Compared with the discounted price, or the list price without one",
        ),
        query("maxPrice", { type: "number" }),
        query("duration", integer, "Exact number of nights"),
        query("search", string, "Words in the title, excerpt or content"),
      ],
      data: cursorList("PackageListItem"),
    }),
    post: operation({
      tag: "Packages",
      summary: "Create a package",
      description:
        "A draft may be incomplete. `status: published` also needs `excerpt`, `content`, `durationNights` and `itinerary`. Without a `slug`, one is made from the title. In the examples, replace `destination` with a real id from the destination list.",
      access: "admin",
      body: "CreatePackage",
      status: 201,
      data: ref("Package"),
      errors: {
        400: `${badBody}. Also: unknown tag or destination, or too incomplete to publish`,
        409: "The slug is in use",
        422: "The database refuses a value, such as a hotel without an address",
      },
    }),
  },
  "/api/v1/package/slug/{slug}": {
    get: operation({
      tag: "Packages",
      summary: "Get a published package by slug",
      parameters: [slug],
      data: ref("Package"),
      errors: { 404: "Not found, not published, or deleted" },
    }),
  },
  "/api/v1/package/list": {
    get: operation({
      tag: "Packages",
      summary: "List the slugs of all published packages",
      description: "Not paged. The website uses it for the sitemap.",
      data: object({ result: list(ref("PackageSlug")) }),
    }),
  },
  "/api/v1/package/similar": {
    get: operation({
      tag: "Packages",
      summary: "List similar packages",
      description:
        "Published packages with the same category or destination. Items have no `tags`, `inclusions` or `label`.",
      parameters: [
        query("packageId", objectId, undefined, true),
        query("limit", { ...integer, minimum: 1, default: 5 }),
      ],
      data: list(ref("PackageListItem")),
      errors: { 400: "`packageId` is missing or not valid", 404: "Not found" },
    }),
  },
  "/api/v1/package/{id}": {
    get: operation({
      tag: "Packages",
      summary: "Get a package by id, drafts included",
      access: "admin",
      parameters: [id],
      data: ref("Package"),
      errors: { 400: badId, 404: notFound },
    }),
    put: operation({
      tag: "Packages",
      summary: "Change a package",
      description:
        "Send only the fields that change. A new title does not change the slug. Publishing has the same rules as on create.",
      access: "admin",
      parameters: [id],
      body: "UpdatePackage",
      data: ref("Package"),
      errors: {
        400: `${badBody}. Also: ${badId.toLowerCase()}, unknown tag or destination, or too incomplete to publish`,
        404: notFound,
        409: "The slug is in use",
        422: "The database refuses a value, such as a hotel without an address",
      },
    }),
    delete: operation({
      tag: "Packages",
      summary: "Delete a package",
      description: "It is hidden and archived, not erased.",
      access: "admin",
      parameters: [id],
      data: ref("DeletedId"),
      errors: { 400: badId, 404: notFound },
    }),
  },

  // ---- Destinations
  "/api/v1/destination": {
    get: operation({
      tag: "Destinations",
      summary: "List published destinations",
      parameters: cursorQuery,
      data: cursorList("DestinationListItem"),
    }),
    post: operation({
      tag: "Destinations",
      summary: "Create a destination",
      description: "The slug is made from the name.",
      access: "admin",
      body: "CreateDestination",
      status: 201,
      data: ref("Destination"),
      errors: {
        400: `${badBody}. Also: unknown tag`,
        500: duplicate("name"),
      },
    }),
  },
  "/api/v1/destination/slug/{slug}": {
    get: operation({
      tag: "Destinations",
      summary: "Get a published destination by slug",
      parameters: [slug],
      data: ref("Destination"),
      errors: { 404: "Not found, not published, or deleted" },
    }),
  },
  "/api/v1/destination/{id}": {
    get: operation({
      tag: "Destinations",
      summary: "Get a destination by id, drafts included",
      access: "admin",
      parameters: [id],
      data: ref("Destination"),
      errors: { 400: badId, 404: notFound },
    }),
    put: operation({
      tag: "Destinations",
      summary: "Change a destination",
      description:
        "Send only the fields that change. Images must be full web addresses here, unlike on create. A new name does not change the slug.",
      access: "admin",
      parameters: [id],
      body: "UpdateDestination",
      data: ref("Destination"),
      errors: {
        400: `${badBody}. Also: ${badId.toLowerCase()}, or unknown tag`,
        404: notFound,
        500: duplicate("name or slug"),
      },
    }),
    delete: operation({
      tag: "Destinations",
      summary: "Delete a destination",
      description:
        "It is hidden and archived, not erased. Packages that use it are not checked.",
      access: "admin",
      parameters: [id],
      data: ref("DeletedId"),
      errors: { 400: badId, 404: notFound },
    }),
  },

  // ---- Blog
  "/api/v1/blog": {
    get: operation({
      tag: "Blog",
      summary: "List published posts",
      parameters: cursorQuery,
      data: cursorList("PostListItem"),
    }),
    post: operation({
      tag: "Blog",
      summary: "Create a post",
      description:
        "The slug is made from the title. The author is the signed-in user.",
      access: "admin",
      body: "CreatePost",
      status: 201,
      data: ref("Post"),
      errors: {
        400: `${badBody}. Also: unknown category or tag`,
        500: duplicate("title"),
      },
    }),
  },
  "/api/v1/blog/slug/{slug}": {
    get: operation({
      tag: "Blog",
      summary: "Get a published post by slug",
      parameters: [slug],
      data: ref("Post"),
      errors: { 404: "Not found, not published, or deleted" },
    }),
  },
  "/api/v1/blog/recent": {
    get: operation({
      tag: "Blog",
      summary: `List the latest ${PaginationConfig.RECENT_POSTS_LIMIT} posts`,
      data: list(ref("RecentPost")),
    }),
  },
  "/api/v1/blog/related": {
    get: operation({
      tag: "Blog",
      summary: "List posts with the same category or tag",
      parameters: [
        query("postId", objectId, undefined, true),
        query(
          "limit",
          {
            ...integer,
            minimum: 1,
            maximum: PaginationConfig.MAX_POSTS_PER_PAGE,
          },
          undefined,
          true,
        ),
      ],
      data: list(ref("RelatedPost")),
      errors: {
        400: "`postId` or `limit` is missing or not valid",
        404: "Not found",
      },
    }),
  },
  "/api/v1/blog/{id}": {
    get: operation({
      tag: "Blog",
      summary: "Get a post by id, drafts included",
      access: "admin",
      parameters: [id],
      data: ref("Post"),
      errors: { 400: badId, 404: notFound },
    }),
    put: operation({
      tag: "Blog",
      summary: "Change a post",
      description:
        "Send only the fields that change. A new title does not change the slug.",
      access: "admin",
      parameters: [id],
      body: "UpdatePost",
      data: ref("Post"),
      errors: {
        400: `${badBody}. Also: ${badId.toLowerCase()}, or unknown category or tag`,
        404: notFound,
      },
    }),
    delete: operation({
      tag: "Blog",
      summary: "Delete a post",
      description: "It is hidden and archived, not erased.",
      access: "admin",
      parameters: [id],
      data: ref("DeletedId"),
      errors: { 400: badId, 404: notFound },
    }),
  },

  // ---- Categories and tags
  "/api/v1/category": {
    get: operation({
      tag: "Categories",
      summary: "List categories",
      parameters: pageQuery(Object.values(ECategory)),
      data: pageList("Category"),
    }),
    post: operation({
      tag: "Categories",
      summary: "Create a category",
      description: "The slug is made from the name.",
      access: "admin",
      body: "CreateCategory",
      status: 201,
      data: ref("Category"),
      errors: { 400: badBody, 409: "The name is in use" },
    }),
  },
  "/api/v1/category/{slugOrId}": {
    get: operation({
      tag: "Categories",
      summary: "Get a category by slug",
      parameters: [slugOnly],
      data: ref("Category"),
      errors: { 404: "Not found" },
    }),
    put: operation({
      tag: "Categories",
      summary: "Change a category",
      description:
        "`title` cannot be changed: sending it gives 400. A new name also changes the slug.",
      access: "admin",
      parameters: [idOnly],
      body: "UpdateCategory",
      data: ref("Category"),
      errors: {
        400: `${badBody}. Also: ${badId.toLowerCase()}`,
        404: "Not found",
        409: "The name is in use",
      },
    }),
    delete: operation({
      tag: "Categories",
      summary: "Delete a category for good",
      description:
        "This cannot be undone. Posts that use the category are not checked.",
      access: "admin",
      parameters: [idOnly],
      status: 204,
      errors: { 400: badId, 404: "Not found" },
    }),
  },
  "/api/v1/tag": {
    get: operation({
      tag: "Tags",
      summary: "List tags",
      parameters: pageQuery(Object.values(ETagType)),
      data: pageList("Tag"),
    }),
    post: operation({
      tag: "Tags",
      summary: "Create a tag",
      description: "The slug is made from the name.",
      access: "admin",
      body: "CreateTag",
      status: 201,
      data: ref("Tag"),
      errors: {
        400: badBody,
        409: "The name is in use",
        500: duplicate("name of a deleted tag"),
      },
    }),
  },
  "/api/v1/tag/{slugOrId}": {
    get: operation({
      tag: "Tags",
      summary: "Get a tag by slug",
      parameters: [slugOnly],
      data: ref("Tag"),
      errors: { 404: notFound },
    }),
    put: operation({
      tag: "Tags",
      summary: "Change a tag",
      description: "A new name also changes the slug.",
      access: "admin",
      parameters: [idOnly],
      body: "UpdateTag",
      data: ref("Tag"),
      errors: {
        400: `${badBody}. Also: ${badId.toLowerCase()}`,
        404: notFound,
        409: "The name is in use",
      },
    }),
    delete: operation({
      tag: "Tags",
      summary: "Delete a tag",
      description:
        "It is hidden, not erased, and its name stays taken. Packages and destinations that use it are not checked.",
      access: "admin",
      parameters: [idOnly],
      data: object({ _id: objectId, isDeleted: boolean, deletedAt: date }),
      errors: {
        400: "The id is not valid, or a post uses the tag",
        404: "Not found",
      },
    }),
  },

  // ---- Forms
  "/api/v1/enquiry": {
    post: operation({
      tag: "Enquiries and newsletter",
      summary: "Send an enquiry",
      description:
        "Saves a lead and emails the sales team. Staff fields such as `status`, `assigned` and `notes` are dropped. No route reads leads yet.",
      body: "CreateEnquiry",
      status: 201,
      data: ref("Enquiry"),
      errors: {
        400: badBody,
        422: "The database refuses a value, such as a travel date in the past",
      },
    }),
  },
  "/api/v1/newsletter": {
    post: operation({
      tag: "Enquiries and newsletter",
      summary: "Subscribe to the newsletter",
      body: "CreateNewsletterSubscriber",
      status: 201,
      data: ref("NewsletterSubscriber"),
      errors: { 400: badBody, 500: duplicate("email") },
    }),
  },
  "/api/v1/config": {
    get: operation({
      tag: "Other",
      summary: "Company details",
      data: ref("CompanyDetails"),
    }),
  },
};

const description = `
REST API of First Choice Trips, used by the website and later by the CRM.

**Try it out sends real requests to this server and its database.** Creating, changing and deleting are real, and some routes send email. Use it on a local copy.

**Sign in:** run \`POST /api/v1/login\` below with your own account. The browser keeps the login cookies, so the routes with a lock then work. Creating and changing content needs an account with the \`admin\` role. If the cookies are not kept, check that \`SERVER_URL\` names the address you opened, such as \`http://localhost:4101\`. You can also paste an access token under **Authorize**.

**Good to know**

- A JSON body may be up to 16 KB. A larger one gives 500.
- Text fields cannot be empty strings, and unknown fields are refused with 400.
- Dates are ISO 8601. A date without a time, such as \`2030-01-10\`, is accepted.
- Items inside lists, such as itinerary days, also carry their own \`_id\` in replies.
- Outside production every reply also has a \`request\` object.
- An unknown address gives a 404 page in HTML, or 401 inside a group that has admin routes.
`.trim();

const spec = {
  openapi: "3.0.3",
  info: { title: "FCTRIPS API", version: "v1", description },
  servers: [{ url: "/", description: "This server" }],
  tags: [
    { name: "Account" },
    { name: "Packages", description: "Leisure, corporate and trade fair" },
    { name: "Destinations" },
    { name: "Blog" },
    { name: "Categories" },
    { name: "Tags" },
    { name: "Enquiries and newsletter" },
    { name: "Other" },
  ],
  paths,
  components: {
    securitySchemes: {
      bearerToken: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      loginCookie: { type: "apiKey", in: "cookie", name: "accessToken" },
    },
    schemas,
  },
};

export default spec;
