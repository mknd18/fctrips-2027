import Joi from "joi";

export type JsonSchema = Record<string, unknown>;

type JoiRule = { name: string; args?: Record<string, unknown> };
type JoiDescription = Joi.Description & {
  flags?: Record<string, unknown>;
  rules?: JoiRule[];
  allow?: unknown[];
  keys?: Record<string, JoiDescription>;
  items?: JoiDescription[];
};

// A limit can point at another field, such as endsOn >= startsOn.
// OpenAPI cannot say that, so only plain values are kept.
const isPlain = (value: unknown) => typeof value !== "object";

const applyRules = (rules: JoiRule[], isArray: boolean): JsonSchema => {
  const schema: JsonSchema = {};
  for (const { name, args } of rules) {
    if (name === "min" || name === "max" || name === "length") {
      if (!isPlain(args?.limit)) continue;
      const unit = isArray ? "Items" : "Length";
      if (name !== "max") schema[`min${unit}`] = args?.limit;
      if (name !== "min") schema[`max${unit}`] = args?.limit;
    }
    if (name === "pattern") {
      schema.pattern = String(args?.regex).replace(/^\/(.*)\/\w*$/, "$1");
    }
    if (name === "hex") schema.pattern = "^[a-fA-F0-9]+$";
    if (name === "email") schema.format = "email";
    if (name === "uri") schema.format = "uri";
  }
  return schema;
};

const convert = (joi: JoiDescription): JsonSchema => {
  const { flags = {}, rules = [], allow = [] } = joi;
  const values = allow.filter(isPlain);
  const schema: JsonSchema = {
    ...(flags.only && values.length ? { enum: values } : {}),
    ...(flags.default != null && isPlain(flags.default)
      ? { default: flags.default }
      : {}),
  };

  switch (joi.type) {
    case "object": {
      const keys = Object.entries(joi.keys ?? {}).filter(
        ([, key]) => key.flags?.result !== "strip",
      );
      const required = keys
        .filter(([, key]) => key.flags?.presence === "required")
        .map(([name]) => name);
      return {
        ...schema,
        type: "object",
        properties: Object.fromEntries(
          keys.map(([name, key]) => [name, convert(key)]),
        ),
        ...(required.length && { required }),
        additionalProperties: false,
      };
    }
    case "array":
      return {
        ...schema,
        type: "array",
        items: joi.items?.[0] ? convert(joi.items[0]) : {},
        ...applyRules(rules, true),
      };
    case "number": {
      const limit = (name: string) =>
        rules.find((rule) => rule.name === name)?.args?.limit;
      return {
        ...schema,
        type: rules.some((rule) => rule.name === "integer")
          ? "integer"
          : "number",
        ...(limit("min") !== undefined && { minimum: limit("min") }),
        ...(limit("max") !== undefined && { maximum: limit("max") }),
      };
    }
    case "date":
      return { ...schema, type: "string", format: "date-time" };
    case "boolean":
      return { ...schema, type: "boolean" };
    case "string":
      return { ...schema, type: "string", ...applyRules(rules, false) };
    default:
      return schema;
  }
};

/** What a request body may hold, read from the Joi schema that checks it. */
export const requestSchema = (joi: Joi.Schema): JsonSchema =>
  convert(joi.describe() as JoiDescription);

// Limits and defaults apply to what is sent, not to what comes back
const loosen = (schema: JsonSchema): JsonSchema => {
  const { type, format, properties, items } = schema;
  return {
    type,
    ...(format ? { format } : {}),
    ...(schema.enum ? { enum: schema.enum } : {}),
    ...(properties
      ? {
          properties: Object.fromEntries(
            Object.entries(properties).map(([name, value]) => [
              name,
              loosen(value as JsonSchema),
            ]),
          ),
        }
      : {}),
    ...(items ? { items: loosen(items as JsonSchema) } : {}),
  };
};

/** The same fields as a record in a response, with the fields the API adds. */
export const responseSchema = (
  joi: Joi.Schema,
  added: Record<string, JsonSchema>,
): JsonSchema => {
  const schema = loosen(requestSchema(joi));
  return {
    ...schema,
    properties: { ...(schema.properties as JsonSchema), ...added },
  };
};
