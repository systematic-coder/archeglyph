#!/usr/bin/env node
// SPDX-License-Identifier: MPL-2.0
var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/external.js
var exports_external = {};
__export(exports_external, {
  void: () => voidType,
  util: () => util,
  unknown: () => unknownType,
  union: () => unionType,
  undefined: () => undefinedType,
  tuple: () => tupleType,
  transformer: () => effectsType,
  symbol: () => symbolType,
  string: () => stringType,
  strictObject: () => strictObjectType,
  setErrorMap: () => setErrorMap,
  set: () => setType,
  record: () => recordType,
  quotelessJson: () => quotelessJson,
  promise: () => promiseType,
  preprocess: () => preprocessType,
  pipeline: () => pipelineType,
  ostring: () => ostring,
  optional: () => optionalType,
  onumber: () => onumber,
  oboolean: () => oboolean,
  objectUtil: () => objectUtil,
  object: () => objectType,
  number: () => numberType,
  nullable: () => nullableType,
  null: () => nullType,
  never: () => neverType,
  nativeEnum: () => nativeEnumType,
  nan: () => nanType,
  map: () => mapType,
  makeIssue: () => makeIssue,
  literal: () => literalType,
  lazy: () => lazyType,
  late: () => late,
  isValid: () => isValid,
  isDirty: () => isDirty,
  isAsync: () => isAsync,
  isAborted: () => isAborted,
  intersection: () => intersectionType,
  instanceof: () => instanceOfType,
  getParsedType: () => getParsedType,
  getErrorMap: () => getErrorMap,
  function: () => functionType,
  enum: () => enumType,
  effect: () => effectsType,
  discriminatedUnion: () => discriminatedUnionType,
  defaultErrorMap: () => en_default,
  datetimeRegex: () => datetimeRegex,
  date: () => dateType,
  custom: () => custom,
  coerce: () => coerce,
  boolean: () => booleanType,
  bigint: () => bigIntType,
  array: () => arrayType,
  any: () => anyType,
  addIssueToContext: () => addIssueToContext,
  ZodVoid: () => ZodVoid,
  ZodUnknown: () => ZodUnknown,
  ZodUnion: () => ZodUnion,
  ZodUndefined: () => ZodUndefined,
  ZodType: () => ZodType,
  ZodTuple: () => ZodTuple,
  ZodTransformer: () => ZodEffects,
  ZodSymbol: () => ZodSymbol,
  ZodString: () => ZodString,
  ZodSet: () => ZodSet,
  ZodSchema: () => ZodType,
  ZodRecord: () => ZodRecord,
  ZodReadonly: () => ZodReadonly,
  ZodPromise: () => ZodPromise,
  ZodPipeline: () => ZodPipeline,
  ZodParsedType: () => ZodParsedType,
  ZodOptional: () => ZodOptional,
  ZodObject: () => ZodObject,
  ZodNumber: () => ZodNumber,
  ZodNullable: () => ZodNullable,
  ZodNull: () => ZodNull,
  ZodNever: () => ZodNever,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNaN: () => ZodNaN,
  ZodMap: () => ZodMap,
  ZodLiteral: () => ZodLiteral,
  ZodLazy: () => ZodLazy,
  ZodIssueCode: () => ZodIssueCode,
  ZodIntersection: () => ZodIntersection,
  ZodFunction: () => ZodFunction,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodError: () => ZodError,
  ZodEnum: () => ZodEnum,
  ZodEffects: () => ZodEffects,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodDefault: () => ZodDefault,
  ZodDate: () => ZodDate,
  ZodCatch: () => ZodCatch,
  ZodBranded: () => ZodBranded,
  ZodBoolean: () => ZodBoolean,
  ZodBigInt: () => ZodBigInt,
  ZodArray: () => ZodArray,
  ZodAny: () => ZodAny,
  Schema: () => ZodType,
  ParseStatus: () => ParseStatus,
  OK: () => OK,
  NEVER: () => NEVER,
  INVALID: () => INVALID,
  EMPTY_PATH: () => EMPTY_PATH,
  DIRTY: () => DIRTY,
  BRAND: () => BRAND
});

// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {};
  function assertIs(_arg) {}
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error;
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};

class ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
}
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}
// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== undefined) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      ctx.schemaErrorMap,
      overrideMap,
      overrideMap === en_default ? undefined : en_default
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}

class ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
}
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;
// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// node_modules/.bun/zod@3.25.76/node_modules/zod/v3/types.js
class ParseInputLazyPath {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
}
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}

class ZodType {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus,
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(undefined).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}

class ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus;
    let ctx = undefined;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
}
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}

class ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = undefined;
    const status = new ParseStatus;
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
}
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};

class ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = undefined;
    const status = new ParseStatus;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
}
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};

class ZodBoolean extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
}
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};

class ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus;
    let ctx = undefined;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
}
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};

class ZodSymbol extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
}
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};

class ZodUndefined extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
}
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};

class ZodNull extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
}
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};

class ZodAny extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
}
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};

class ZodUnknown extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
}
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};

class ZodNever extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
}
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};

class ZodVoid extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
}
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};

class ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : undefined,
          maximum: tooBig ? def.exactLength.value : undefined,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
}
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}

class ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {} else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== undefined ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  extend(augmentation) {
    return new ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  merge(merging) {
    const merged = new ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  catchall(index) {
    return new ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
}
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};

class ZodUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = undefined;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
}
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [undefined];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [undefined, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};

class ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  static create(discriminator, options, params) {
    const optionsMap = new Map;
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
}
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}

class ZodIntersection extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
}
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};

class ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new ZodTuple({
      ...this._def,
      rest
    });
  }
}
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};

class ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
}

class ZodMap extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = new Map;
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = new Map;
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
}
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};

class ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = new Set;
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
}
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};

class ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
}

class ZodLazy extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
}
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};

class ZodLiteral extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
}
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}

class ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
}
ZodEnum.create = createZodEnum;

class ZodNativeEnum extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
}
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};

class ZodPromise extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
}
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};

class ZodEffects extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
}
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
class ZodOptional extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(undefined);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};

class ZodNullable extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};

class ZodDefault extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};

class ZodCatch extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
}
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};

class ZodNaN extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
}
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = Symbol("zod_brand");

class ZodBranded extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
}

class ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
}

class ZodReadonly extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: (arg) => ZodString.create({ ...arg, coerce: true }),
  number: (arg) => ZodNumber.create({ ...arg, coerce: true }),
  boolean: (arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  }),
  bigint: (arg) => ZodBigInt.create({ ...arg, coerce: true }),
  date: (arg) => ZodDate.create({ ...arg, coerce: true })
};
var NEVER = INVALID;
// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Cause.js
var exports_Cause = {};
__export(exports_Cause, {
  squash: () => squash,
  reasonAnnotations: () => reasonAnnotations2,
  prettyErrors: () => prettyErrors,
  pretty: () => pretty,
  map: () => map4,
  makeInterruptReason: () => makeInterruptReason2,
  makeFailReason: () => makeFailReason,
  makeDieReason: () => makeDieReason,
  isUnknownError: () => isUnknownError2,
  isTimeoutError: () => isTimeoutError2,
  isReason: () => isReason,
  isNoSuchElementError: () => isNoSuchElementError2,
  isInterruptReason: () => isInterruptReason2,
  isIllegalArgumentError: () => isIllegalArgumentError2,
  isFailReason: () => isFailReason2,
  isExceededCapacityError: () => isExceededCapacityError2,
  isDone: () => isDone2,
  isDieReason: () => isDieReason2,
  isCause: () => isCause2,
  isAsyncFiberError: () => isAsyncFiberError2,
  interruptors: () => interruptors,
  interrupt: () => interrupt2,
  hasInterruptsOnly: () => hasInterruptsOnly2,
  hasInterrupts: () => hasInterrupts2,
  hasFails: () => hasFails2,
  hasDies: () => hasDies2,
  fromReasons: () => fromReasons,
  findInterrupt: () => findInterrupt2,
  findFail: () => findFail2,
  findErrorOption: () => findErrorOption2,
  findError: () => findError2,
  findDie: () => findDie2,
  findDefect: () => findDefect2,
  filterInterruptors: () => filterInterruptors,
  fail: () => fail4,
  empty: () => empty3,
  done: () => done2,
  die: () => die2,
  combine: () => combine3,
  annotations: () => annotations,
  annotate: () => annotate,
  UnknownErrorTypeId: () => UnknownErrorTypeId2,
  UnknownError: () => UnknownError2,
  TypeId: () => TypeId5,
  TimeoutErrorTypeId: () => TimeoutErrorTypeId2,
  TimeoutError: () => TimeoutError2,
  StackTrace: () => StackTrace,
  ReasonTypeId: () => ReasonTypeId,
  NoSuchElementErrorTypeId: () => NoSuchElementErrorTypeId2,
  NoSuchElementError: () => NoSuchElementError2,
  InterruptorStackTrace: () => InterruptorStackTrace2,
  IllegalArgumentErrorTypeId: () => IllegalArgumentErrorTypeId2,
  IllegalArgumentError: () => IllegalArgumentError2,
  ExceededCapacityErrorTypeId: () => ExceededCapacityErrorTypeId2,
  ExceededCapacityError: () => ExceededCapacityError2,
  DoneTypeId: () => DoneTypeId2,
  Done: () => Done2,
  AsyncFiberErrorTypeId: () => AsyncFiberErrorTypeId2,
  AsyncFiberError: () => AsyncFiberError2
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Context.js
var exports_Context = {};
__export(exports_Context, {
  shareDefaultValue: () => shareDefaultValue,
  pick: () => pick,
  omit: () => omit,
  mergeAll: () => mergeAll,
  merge: () => merge,
  makeUnsafe: () => makeUnsafe,
  make: () => make2,
  isServiceNotFoundError: () => isServiceNotFoundError,
  isReference: () => isReference,
  isKey: () => isKey,
  isContext: () => isContext,
  hasSameCache: () => hasSameCache,
  getUnsafe: () => getUnsafe,
  getReferenceUnsafe: () => getReferenceUnsafe,
  getOrUndefinedUnsafe: () => getOrUndefinedUnsafe,
  getOrUndefined: () => getOrUndefined2,
  getOrElse: () => getOrElse2,
  getOption: () => getOption,
  get: () => get,
  empty: () => empty,
  addUnsafe: () => addUnsafe,
  addOrOmit: () => addOrOmit,
  add: () => add,
  ServiceTypeId: () => ServiceTypeId,
  Service: () => Service,
  Reference: () => Reference
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Pipeable.js
var pipeArguments = (self, args) => {
  let ret = self;
  for (let i = 0;i < args.length; i++)
    ret = args[i](ret);
  return ret;
};
var Prototype = {
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var Class = /* @__PURE__ */ function() {
  function PipeableBase() {}
  PipeableBase.prototype = Prototype;
  return PipeableBase;
}();

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Function.js
var dual = function(arity, body) {
  switch (arity) {
    case 0:
    case 1:
      throw new RangeError(`Invalid arity ${arity}`);
    case 2:
      return function(a, b) {
        if (arguments.length >= 2) {
          return body(a, b);
        }
        return function(self) {
          return body(self, a);
        };
      };
    case 3:
      return function(a, b, c) {
        if (arguments.length >= 3) {
          return body(a, b, c);
        }
        return function(self) {
          return body(self, a, b);
        };
      };
  }
  return function() {
    if (typeof arity === "function" ? arity(arguments) : arguments.length >= arity) {
      return body.apply(this, arguments);
    }
    const args = Array.prototype.slice.call(arguments);
    return (self) => body(self, ...args);
  };
};
var identity = (a) => a;
var constant = (value) => () => value;
var constTrue = /* @__PURE__ */ constant(true);
var constFalse = /* @__PURE__ */ constant(false);
var constUndefined = /* @__PURE__ */ constant(undefined);
var constVoid = constUndefined;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/equal.js
var errorSiteKeys = ["line", "column", "sourceURL", "originalLine", "originalColumn"];
var ownKeys = (obj) => {
  const names = Object.getOwnPropertyNames(obj);
  const syms = Object.getOwnPropertySymbols(obj);
  return syms.length > 0 ? [...names, ...syms] : names;
};
var getAllObjectKeys = (obj) => {
  const own = ownKeys(obj);
  const proto = Object.getPrototypeOf(obj);
  if (proto === Object.prototype || proto === null)
    return own;
  const keys = new Set(own);
  if (obj instanceof Error) {
    keys.delete("stack");
    for (const key of errorSiteKeys) {
      if (!Object.prototype.propertyIsEnumerable.call(obj, key))
        keys.delete(key);
    }
  }
  let current = proto;
  while (current !== null && current !== Object.prototype) {
    for (const key of ownKeys(current))
      keys.add(key);
    current = Object.getPrototypeOf(current);
  }
  if (typeof obj.constructor === "function" && proto === obj.constructor.prototype) {
    keys.delete("constructor");
  }
  return keys;
};
var byReferenceInstances = /* @__PURE__ */ new WeakSet;
var isDomReference = (u) => {
  for (let p = Object.getPrototypeOf(u);p !== null; p = Object.getPrototypeOf(p)) {
    if (Object.hasOwn(p, "DOCUMENT_NODE") && Object.hasOwn(p, "nodeType") || Object.getOwnPropertyDescriptor(p, Symbol.toStringTag)?.value === "AbstractRange" || Object.hasOwn(p, "compareBoundaryPoints") && Object.hasOwn(p, "startOffset"))
      return true;
  }
  return false;
};
var objectKind = (u) => Array.isArray(u) ? 5 : ArrayBuffer.isView(u) ? u instanceof DataView ? 7 : 6 : Object.getPrototypeOf(u) === Object.prototype ? 0 : u instanceof Date ? 1 : u instanceof RegExp ? 2 : u instanceof Map ? 3 : u instanceof Set ? 4 : u instanceof ArrayBuffer ? 8 : typeof SharedArrayBuffer !== "undefined" && u instanceof SharedArrayBuffer ? 9 : 0;
var toBytes = (u, kind) => {
  try {
    return kind === 7 ? new Uint8Array(u.buffer, u.byteOffset, u.byteLength) : new Uint8Array(u);
  } catch {
    return;
  }
};
var backEdges = 0;
var addBackEdge = () => {
  backEdges++;
};
var hashCache = /* @__PURE__ */ new WeakMap;
var mix = (h) => {
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  return h ^ h >>> 16;
};
var combine = (self, b) => mix(Math.imul(self, 2654435761) + Math.imul(b, 2246822507));

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/predicate.js
var hasProperty = (self, property) => (typeof self === "object" && self !== null || typeof self === "function") && (property in self);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Hash.js
var symbol = "~effect/Hash";
var hash = (self) => {
  switch (typeof self) {
    case "number":
      return number(self);
    case "bigint":
      return string(self.toString(10));
    case "string":
      return string(self);
    case "function":
    case "object": {
      if (self === null) {
        break;
      }
      const kind = objectKind(self);
      if (kind === 1) {
        if (Number.isNaN(self.getTime())) {
          return string("Invalid Date");
        }
        return string(self.toISOString());
      } else if (kind === 2) {
        return string(self.toString());
      } else {
        if (byReferenceInstances.has(self)) {
          return random(self);
        }
        const cached = hashCache.get(self);
        if (cached !== undefined) {
          return cached;
        }
        if (visitedObjects.has(self)) {
          addBackEdge();
          return string("[Circular]");
        }
        visitedObjects.add(self);
        const seen = backEdges;
        let h;
        try {
          if (isHash(self)) {
            h = self[symbol]();
          } else if (typeof self === "function") {
            h = random(self);
          } else if (kind >= 7) {
            const bytes = toBytes(self, kind);
            h = bytes === undefined ? random(self) : hashIndexed(bytes);
          } else if (kind >= 5) {
            h = hashIndexed(self);
          } else if (kind === 3) {
            h = hashUnordered(mapSeed, self, hashMapEntry);
          } else if (kind === 4) {
            h = hashUnordered(setSeed, self, hashSetElement);
          } else {
            h = isDomReference(self) ? random(self) : structure(self);
          }
        } finally {
          visitedObjects.delete(self);
        }
        if (seen === backEdges) {
          hashCache.set(self, h);
        }
        return h;
      }
    }
  }
  return optimize(mix(string(String(self))));
};
var random = (self) => {
  let h = randomHashCache.get(self);
  if (h === undefined) {
    randomHashCache.set(self, h = optimize(Math.random() * 4294967296 | 0));
  }
  return h;
};
var combine2 = /* @__PURE__ */ dual(2, combine);
var optimize = (n) => n & 3221225471 | n >>> 1 & 1073741824;
var isHash = (u) => hasProperty(u, symbol) && typeof u[symbol] === "function";
var float64 = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
var number = (n) => {
  const h = n | 0;
  if (h === n) {
    return optimize(h);
  }
  float64.setFloat64(0, n !== n ? NaN : n);
  return optimize(combine(float64.getInt32(0), float64.getInt32(4)));
};
var string = (str) => {
  let h = 5381, i = str.length;
  while (i) {
    h = h * 33 ^ str.charCodeAt(--i);
  }
  return optimize(h);
};
var structureKeys = (o, keys) => hashUnordered(12289, keys, (key) => combine(hash(key), hash(o[key])));
var structure = (o) => structureKeys(o, getAllObjectKeys(o));
var hashUnordered = (seed, iter, f) => {
  let h = seed;
  for (const element of iter) {
    h ^= f(element);
  }
  return optimize(h);
};
var array = (arr) => {
  let h = 6151;
  for (const element of arr) {
    h = combine(h, hash(element));
  }
  return optimize(h);
};
var hashIndexed = (arr) => {
  let h = 6151;
  for (let i = 0;i < arr.length; i++) {
    h = combine(h, hash(arr[i]));
  }
  return optimize(h);
};
var mapSeed = /* @__PURE__ */ string("Map");
var setSeed = /* @__PURE__ */ string("Set");
var hashMapEntry = ([k, v]) => combine(hash(k), hash(v));
var hashSetElement = (element) => combine(setSeed, hash(element));
var randomHashCache = /* @__PURE__ */ new WeakMap;
var visitedObjects = /* @__PURE__ */ new WeakSet;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Equal.js
var symbol2 = "~effect/Equal";
function equals() {
  if (arguments.length === 1) {
    return (self) => compareBoth(self, arguments[0]);
  }
  return compareBoth(arguments[0], arguments[1]);
}
function compareBoth(self, that) {
  if (self == null || that == null)
    return self === that;
  const selfType = typeof self;
  if (selfType !== "object" && selfType !== "function") {
    return self === that || self !== self && that !== that;
  }
  if (self === that) {
    if (pathLeft.length > 0 && !hashCache.has(self))
      hash(self);
    return true;
  }
  if (selfType !== typeof that || byReferenceInstances.has(self) || byReferenceInstances.has(that)) {
    return false;
  }
  return compareObjects(self, that);
}
function compareObjects(self, that) {
  const depth = pathLeft.length;
  const prev = seen.get(self);
  if (prev === that)
    return true;
  let known;
  if (!depth || prev !== undefined) {
    known = results.get(self);
    const cached = known?.get(that);
    if (cached !== undefined)
      return cached;
  }
  let revisited = false;
  for (let i = depth;i-- > 0; ) {
    const sameLeft = pathLeft[i] === self;
    if (sameLeft || pathRight[i] === that) {
      addBackEdge();
      if (sameLeft && pathRight[i] === that)
        return true;
      revisited = true;
    }
  }
  if (revisited && hash(self) !== hash(that))
    return false;
  const seenBack = backEdges;
  pathLeft.push(self);
  pathRight.push(that);
  let result;
  try {
    result = compareStructure(self, that);
  } finally {
    pathLeft.pop();
    pathRight.pop();
    if (!depth)
      seen.clear();
  }
  if (seenBack !== backEdges)
    return result && hash(self) === hash(that);
  if (depth && prev === undefined) {
    if (result)
      seen.set(self, that);
  } else {
    if (!known)
      results.set(self, known = new WeakMap);
    known.set(that, result);
  }
  return result;
}
var pathLeft = [];
var pathRight = [];
var seen = /* @__PURE__ */ new Map;
var results = /* @__PURE__ */ new WeakMap;
function compareStructure(self, that) {
  const selfHash = hashCache.get(self);
  if (selfHash !== undefined && selfHash !== (hashCache.get(that) ?? selfHash))
    return false;
  const kind = objectKind(self);
  if (kind === 1 || kind === 2) {
    if (objectKind(that) !== kind)
      return false;
    if (kind === 2)
      return self.toString() === that.toString();
    if (hash(self) !== hash(that))
      return false;
    const a = self.getTime();
    const b = that.getTime();
    return a === b || a !== a && b !== b;
  }
  const bothEquals = isEqual(self);
  if (bothEquals !== isEqual(that) || typeof self === "function" && !bothEquals) {
    return false;
  }
  if ((bothEquals || isHash(self) || isHash(that)) && hash(self) !== hash(that)) {
    return false;
  }
  if (bothEquals) {
    return self[symbol2](that);
  }
  if (kind !== objectKind(that)) {
    return false;
  }
  if (kind >= 7) {
    const selfBytes = toBytes(self, kind);
    const thatBytes = toBytes(that, kind);
    return selfBytes !== undefined && thatBytes !== undefined && compareTypedArrays(selfBytes, thatBytes);
  } else if (kind === 5) {
    return compareArrays(self, that);
  } else if (kind === 6) {
    return self.byteLength === that.byteLength && compareTypedArrays(self, that);
  } else if (kind === 3) {
    return self.size === that.size && compareHashed(self, that, entryHash, equalEntries);
  } else if (kind === 4) {
    return self.size === that.size && compareHashed(self, that, hash, compareBoth);
  }
  return !isDomReference(self) && !isDomReference(that) && compareRecords(self, that);
}
function compareArrays(self, that) {
  if (self.length !== that.length) {
    return false;
  }
  for (let i = 0;i < self.length; i++) {
    if (!compareBoth(self[i], that[i])) {
      return false;
    }
  }
  return true;
}
function compareTypedArrays(self, that) {
  if (self.length !== that.length) {
    return false;
  }
  for (let i = 0;i < self.length; i++) {
    if (self[i] !== that[i]) {
      return false;
    }
  }
  return true;
}
function compareRecords(self, that) {
  const selfKeys = getAllObjectKeys(self);
  const thatKeys = getAllObjectKeys(that);
  const thatIsSet = thatKeys instanceof Set;
  if ((selfKeys instanceof Set ? selfKeys.size : selfKeys.length) !== (thatIsSet ? thatKeys.size : thatKeys.length)) {
    return false;
  }
  for (const key of selfKeys) {
    if (!(thatIsSet ? thatKeys.has(key) : Object.hasOwn(that, key)) || !compareBoth(self[key], that[key])) {
      return false;
    }
  }
  return true;
}
function compareHashed(self, that, hashOf, equivalent) {
  const groups = new Map;
  let remaining = 0;
  for (const item of that) {
    const h = hashOf(item);
    const group = groups.get(h);
    if (group)
      group.push(item);
    else
      groups.set(h, [item]);
    remaining++;
  }
  outer:
    for (const item of self) {
      const group = groups.get(hashOf(item));
      if (group) {
        for (let i = 0;i < group.length; i++) {
          if (equivalent(item, group[i])) {
            group[i] = group[group.length - 1];
            group.pop();
            remaining--;
            continue outer;
          }
        }
      }
      return false;
    }
  return remaining === 0;
}
var entryHash = (entry) => hash(entry[0]);
var equalEntries = (self, that) => compareBoth(self[0], that[0]) && compareBoth(self[1], that[1]);
var isEqual = (u) => hasProperty(u, symbol2) && typeof u[symbol2] === "function";
var byReferenceUnsafe = (obj) => {
  byReferenceInstances.add(obj);
  return obj;
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/record.js
function ownEnumerableKeys(self) {
  const keys = Object.keys(self);
  for (const key of Object.getOwnPropertySymbols(self)) {
    if (Object.prototype.propertyIsEnumerable.call(self, key)) {
      keys.push(key);
    }
  }
  return keys;
}
function assignProperty(self, key, value) {
  if (key === "__proto__") {
    Object.defineProperty(self, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
  } else {
    self[key] = value;
  }
}
function assignProperties(self, source) {
  if (!Object.hasOwn(source, "__proto__")) {
    Object.assign(self, source);
    return;
  }
  for (const key of ownEnumerableKeys(source)) {
    assignProperty(self, key, source[key]);
  }
}

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Predicate.js
function isString(input) {
  return typeof input === "string";
}
function isNumber(input) {
  return typeof input === "number";
}
function isFunction(input) {
  return typeof input === "function";
}
function isUndefined(input) {
  return input === undefined;
}
function isNotUndefined(input) {
  return input !== undefined;
}
var hasProperty2 = /* @__PURE__ */ dual(2, hasProperty);
var isTagged = /* @__PURE__ */ dual(2, (self, tag) => hasProperty2(self, "_tag") && self["_tag"] === tag);
function isIterable(input) {
  return hasProperty2(input, Symbol.iterator) || isString(input);
}

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Redactable.js
var symbolRedactable = /* @__PURE__ */ Symbol.for("~effect/Redactable");
var isRedactable = (u) => hasProperty2(u, symbolRedactable);
function redact(u) {
  if (isRedactable(u))
    return getRedacted(u);
  return u;
}
function getRedacted(redactable) {
  return redactable[symbolRedactable](globalThis[currentFiberTypeId]?.context ?? emptyContext);
}
var currentFiberTypeId = "~effect/Fiber/currentFiber";
var emptyMap = /* @__PURE__ */ new Map;
var emptyContext = {
  "~effect/Context": {},
  base: emptyMap,
  depth: 0,
  mapUnsafe: emptyMap,
  pipe() {
    return pipeArguments(this, arguments);
  }
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Formatter.js
function format(input, options) {
  const space = options?.space ?? 0;
  const ancestors = new WeakSet;
  const gap = !space ? "" : typeof space === "number" ? " ".repeat(space) : space;
  const ind = (d) => gap.repeat(d);
  const wrap = (v, body) => {
    const ctor = v?.constructor;
    return ctor && ctor !== Object.prototype.constructor && ctor.name ? `${ctor.name}(${body})` : body;
  };
  const ownKeys2 = (o) => {
    try {
      return Reflect.ownKeys(o);
    } catch {
      return ["[ownKeys threw]"];
    }
  };
  function recur(v, d = 0) {
    try {
      return recurUnsafe(v, d);
    } catch {
      if (typeof v === "object" && v !== null || typeof v === "function")
        ancestors.delete(v);
      return "[inspection threw]";
    }
  }
  function recurUnsafe(v, d = 0) {
    if (typeof v === "string")
      return JSON.stringify(v);
    if (typeof v === "number" || v == null || typeof v === "boolean" || typeof v === "symbol")
      return String(v);
    if (typeof v === "bigint")
      return String(v) + "n";
    if (typeof v === "object" || typeof v === "function") {
      if (ancestors.has(v))
        return CIRCULAR;
      ancestors.add(v);
      let output;
      if (symbolRedactable in v) {
        output = recur(getRedacted(v), d);
      } else if (Array.isArray(v)) {
        output = !gap || v.length <= 1 ? `[${v.map((x) => recur(x, d)).join(",")}]` : `[
${ind(d + 1)}${v.map((x) => recur(x, d + 1)).join(`,
` + ind(d + 1))}
${ind(d)}]`;
      } else if (v instanceof Date) {
        output = formatDate(v);
      } else if (!options?.ignoreToString && hasProperty(v, "toString") && typeof v["toString"] === "function" && v["toString"] !== Object.prototype.toString && v["toString"] !== Array.prototype.toString) {
        const s = safeToString(v);
        output = v instanceof Error && v.cause !== undefined ? `${s} (cause: ${recur(v.cause, d)})` : s;
      } else if (Symbol.iterator in v) {
        output = `${v.constructor.name}(${recur(Array.from(v), d)})`;
      } else {
        const keys = ownKeys2(v);
        if (!gap || keys.length <= 1) {
          const body = `{${keys.map((k) => `${formatPropertyKey(k)}:${recur(safeGet(v, k), d)}`).join(",")}}`;
          output = wrap(v, body);
        } else {
          const body = `{
${keys.map((k) => `${ind(d + 1)}${formatPropertyKey(k)}: ${recur(safeGet(v, k), d + 1)}`).join(`,
`)}
${ind(d)}}`;
          output = wrap(v, body);
        }
      }
      ancestors.delete(v);
      return output;
    }
    return String(v);
  }
  return recur(input, 0);
}
var CIRCULAR = "[Circular]";
function formatPropertyKey(name) {
  return typeof name === "string" ? JSON.stringify(name) : String(name);
}
function formatDate(date) {
  try {
    return date.toISOString();
  } catch {
    return "Invalid Date";
  }
}
function safeToString(input) {
  try {
    const s = input.toString();
    return typeof s === "string" ? s : String(s);
  } catch {
    return "[toString threw]";
  }
}
function safeGet(input, key) {
  try {
    return input[key];
  } catch {
    return "[property access threw]";
  }
}
function formatJson(input, options) {
  const ancestors = [];
  let sources;
  return JSON.stringify(input, function(key, value) {
    const original = Object.getOwnPropertyDescriptor(sources?.get(this) ?? this, key)?.value;
    const redacted = hasProperty(original, symbolRedactable) ? redact(original) : redact(value);
    if (typeof redacted === "bigint") {
      return format(redacted);
    }
    if (typeof redacted !== "object" || redacted === null) {
      return redacted;
    }
    const current = redacted instanceof Error && !hasProperty(redacted, "toJSON") ? {
      ...redacted,
      name: redacted.name,
      message: redacted.message
    } : redacted;
    while (ancestors.length > 0 && ancestors[ancestors.length - 1] !== this) {
      ancestors.pop();
    }
    if (ancestors.includes(redacted)) {
      return;
    }
    ancestors.push(redacted);
    if (current !== redacted) {
      ancestors.push(current);
    }
    if (!hasGetter(current) || isJsonPrimitiveWrapper(current)) {
      return current;
    }
    const view = redactingView(current);
    (sources ??= new WeakMap).set(view, current);
    ancestors.push(view);
    return view;
  }, options?.space) ?? "null";
}
var lookupGetter = Object.prototype.__lookupGetter__;
function hasGetter(object) {
  const keys = Object.getOwnPropertyNames(object);
  for (let i = 0;i < keys.length; i++) {
    const getter = lookupGetter !== undefined ? lookupGetter.call(object, keys[i]) : Object.getOwnPropertyDescriptor(object, keys[i])?.get;
    if (getter !== undefined) {
      return true;
    }
  }
  return false;
}
function redactingView(object) {
  const view = Array.isArray(object) ? [] : {};
  const keys = Array.isArray(object) ? Array.from({
    length: object.length
  }, (_, i) => String(i)) : Object.keys(object);
  for (const key of keys) {
    Object.defineProperty(view, key, {
      enumerable: true,
      get: () => {
        const value = Reflect.get(object, key);
        return Object.getOwnPropertyDescriptor(object, key)?.get !== undefined ? redact(value) : value;
      }
    });
  }
  return view;
}
function isJsonPrimitiveWrapper(object) {
  for (const valueOf of [Number.prototype.valueOf, Boolean.prototype.valueOf, String.prototype.valueOf]) {
    try {
      Reflect.apply(valueOf, object, []);
      return true;
    } catch {}
  }
  return false;
}

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Inspectable.js
var NodeInspectSymbol = /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom");
var toJson = (input) => {
  try {
    input = redact(input);
    if (hasProperty2(input, "toJSON") && isFunction(input["toJSON"]) && input["toJSON"].length === 0) {
      return input.toJSON();
    } else if (Array.isArray(input)) {
      return input.map(toJson);
    }
    return input;
  } catch {
    return "[toJSON threw]";
  }
};
var toStringUnknown = (u, whitespace = 2) => {
  if (typeof u === "string") {
    return u;
  }
  try {
    return typeof u === "object" ? formatJson(u, {
      space: whitespace
    }) : format(u, {
      space: whitespace
    });
  } catch {
    return String(u);
  }
};
var BaseProto = {
  toJSON() {
    return toJson(this);
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  },
  toString() {
    return format(this.toJSON());
  }
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/stackTraceLimit.js
var isStackTraceLimitWritable = () => {
  const desc = Object.getOwnPropertyDescriptor(Error, "stackTraceLimit");
  if (desc === undefined) {
    return Object.isExtensible(Error);
  }
  return Object.hasOwn(desc, "writable") ? desc.writable === true : desc.set !== undefined;
};
var canWriteStackTraceLimit = /* @__PURE__ */ isStackTraceLimitWritable();
var getStackTraceLimit = () => Error.stackTraceLimit;
var setStackTraceLimit = (value) => {
  if (canWriteStackTraceLimit) {
    Error.stackTraceLimit = value;
  }
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Utils.js
class SingleShotGen {
  constructor(self) {
    this.value = self;
    this.done = false;
  }
  next(a) {
    if (this.done) {
      this.value = a;
      return this;
    }
    this.done = true;
    return {
      value: this.value,
      done: false
    };
  }
}
var pickInternalCall = () => {
  const InternalTypeId = "~effect/Utils/internal";
  const standard = {
    [InternalTypeId]: (body) => {
      return body();
    }
  };
  const forced = {
    [InternalTypeId]: (body) => {
      try {
        return body();
      } finally {}
    }
  };
  const limit = getStackTraceLimit();
  if (limit === 0)
    return forced[InternalTypeId];
  setStackTraceLimit(2);
  const error = standard[InternalTypeId](() => new Error);
  setStackTraceLimit(limit);
  return error.stack?.includes(InternalTypeId) === true ? standard[InternalTypeId] : forced[InternalTypeId];
};
var internalCall = /* @__PURE__ */ pickInternalCall();

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/core.js
var EffectTypeId = `~effect/Effect`;
var ExitTypeId = `~effect/Exit`;
var effectVariance = {
  _A: identity,
  _E: identity,
  _R: identity
};
var identifier = `${EffectTypeId}/identifier`;
var args = `${EffectTypeId}/args`;
var evaluate = `${EffectTypeId}/evaluate`;
var contA = `${EffectTypeId}/successCont`;
var contE = `${EffectTypeId}/failureCont`;
var contAll = `${EffectTypeId}/ensureCont`;
var Yield = /* @__PURE__ */ Symbol.for("effect/Effect/Yield");
var PipeInspectableProto = {
  pipe() {
    return pipeArguments(this, arguments);
  },
  toJSON() {
    return {
      ...this
    };
  },
  toString() {
    return format(this.toJSON(), {
      ignoreToString: true,
      space: 2
    });
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  }
};
var StructuralProto = {
  [symbol]() {
    return structureKeys(this, ownEnumerableKeys(this));
  },
  [symbol2](that) {
    const selfKeys = ownEnumerableKeys(this);
    if (selfKeys.length !== ownEnumerableKeys(that).length)
      return false;
    for (const key of selfKeys) {
      if (!Object.prototype.propertyIsEnumerable.call(that, key) || !equals(this[key], that[key])) {
        return false;
      }
    }
    return true;
  }
};
var EffectProto = {
  [EffectTypeId]: effectVariance,
  ...PipeInspectableProto,
  [Symbol.iterator]() {
    return new SingleShotGen(this);
  }
};
var isEffect = (u) => hasProperty(u, EffectTypeId);
var isExit = (u) => hasProperty(u, ExitTypeId);
var CauseTypeId = "~effect/Cause";
var CauseReasonTypeId = "~effect/Cause/Reason";
var isCause = (self) => hasProperty(self, CauseTypeId);
var isCauseReason = (self) => hasProperty(self, CauseReasonTypeId);

class CauseImpl {
  constructor(failures) {
    this[CauseTypeId] = CauseTypeId;
    this.reasons = failures;
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
  toJSON() {
    return {
      _id: "Cause",
      reasons: this.reasons.map((f) => f.toJSON())
    };
  }
  toString() {
    return `Cause(${format(this.reasons)})`;
  }
  [NodeInspectSymbol]() {
    return this.toJSON();
  }
  [symbol2](that) {
    return isCause(that) && this.reasons.length === that.reasons.length && this.reasons.every((e, i) => equals(e, that.reasons[i]));
  }
  [symbol]() {
    return array(this.reasons);
  }
}
var annotationsMap = /* @__PURE__ */ new WeakMap;
var annotateReasonMap = (reason, annotations, options) => {
  if (annotations.size === 0)
    return reason;
  const overwrite = options?.overwrite === true;
  const newAnnotations = new Map(reason.annotations);
  for (const [key, value] of annotations) {
    if (overwrite || !newAnnotations.has(key)) {
      newAnnotations.set(key, value);
    }
  }
  if (!overwrite && newAnnotations.size === reason.annotations.size)
    return reason;
  const self = Object.assign(Object.create(Object.getPrototypeOf(reason)), reason);
  self.annotations = newAnnotations;
  return self;
};

class ReasonBase {
  constructor(_tag, annotations, originalError) {
    if (annotations !== constEmptyAnnotations && typeof originalError === "object" && originalError !== null && annotations.size > 0) {
      const prevAnnotations = annotationsMap.get(originalError);
      if (prevAnnotations) {
        annotations = new Map([...prevAnnotations, ...annotations]);
      }
      annotationsMap.set(originalError, annotations);
    }
    this[CauseReasonTypeId] = CauseReasonTypeId;
    this.annotations = annotations;
    this._tag = _tag;
  }
  annotate(annotations, options) {
    return annotateReasonMap(this, annotations.mapUnsafe, options);
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
  [NodeInspectSymbol]() {
    return this.toString();
  }
}
var constEmptyAnnotations = /* @__PURE__ */ new Map;

class Fail extends ReasonBase {
  constructor(error, annotations = constEmptyAnnotations) {
    super("Fail", annotations, error);
    this.error = error;
  }
  toString() {
    return `Fail(${format(this.error)})`;
  }
  toJSON() {
    return {
      _tag: "Fail",
      error: this.error
    };
  }
  [symbol2](that) {
    return isFailReason(that) && equals(this.error, that.error) && equals(this.annotations, that.annotations);
  }
  [symbol]() {
    const error = hash(this.error);
    return combine(combine(hash(this.annotations), error), string(this._tag));
  }
}
var causeFromReasons = (reasons) => new CauseImpl(reasons);
var dedupeReasons = (self, that) => {
  const buckets = new Map;
  const out = [];
  for (const reason of self.concat(that)) {
    const hash2 = hash(reason);
    const bucket = buckets.get(hash2);
    if (bucket === undefined) {
      buckets.set(hash2, [reason]);
    } else if (bucket.some((previous) => equals(previous, reason))) {
      continue;
    } else {
      bucket.push(reason);
    }
    out.push(reason);
  }
  return out;
};
var causeCombine = /* @__PURE__ */ dual(2, (self, that) => {
  if (self.reasons.length === 0) {
    return that;
  } else if (that.reasons.length === 0) {
    return self;
  }
  const reasons = dedupeReasons(self.reasons, that.reasons);
  return reasons.length === self.reasons.length && reasons.every((reason, i) => reason === self.reasons[i]) ? self : new CauseImpl(reasons);
});
var causeAddInterrupts = (self, interrupts) => {
  const reasons = self.reasons.slice();
  for (const reason of interrupts.reasons) {
    if (isInterruptReason(reason) && !reasons.some((r) => isInterruptReason(r) && r.fiberId === reason.fiberId && r.annotations === reason.annotations)) {
      reasons.push(reason);
    }
  }
  return reasons.length === self.reasons.length ? self : new CauseImpl(reasons);
};
var causeEmpty = /* @__PURE__ */ new CauseImpl([]);
var causeFail = (error) => new CauseImpl([new Fail(error)]);

class Die extends ReasonBase {
  constructor(defect, annotations = constEmptyAnnotations) {
    super("Die", annotations, defect);
    this.defect = defect;
  }
  toString() {
    return `Die(${format(this.defect)})`;
  }
  toJSON() {
    return {
      _tag: "Die",
      defect: this.defect
    };
  }
  [symbol2](that) {
    return isDieReason(that) && equals(this.defect, that.defect) && equals(this.annotations, that.annotations);
  }
  [symbol]() {
    const defect = hash(this.defect);
    return combine(combine(hash(this.annotations), defect), string(this._tag));
  }
}
var causeDie = (defect) => new CauseImpl([new Die(defect)]);
var causeAnnotateMap = (self, annotations, options) => {
  if (annotations.size === 0)
    return self;
  return new CauseImpl(self.reasons.map((f) => annotateReasonMap(f, annotations, options)));
};
var causeAnnotate = /* @__PURE__ */ dual((args2) => isCause(args2[0]), (self, annotations, options) => causeAnnotateMap(self, annotations.mapUnsafe, options));
var isFailReason = (self) => self._tag === "Fail";
var isDieReason = (self) => self._tag === "Die";
var isInterruptReason = (self) => self._tag === "Interrupt";
function defaultEvaluate(_fiber) {
  return exitDie(`Effect.evaluate: Not implemented`);
}
var makePrimitiveProto = (options) => ({
  ...EffectProto,
  toJSON() {
    return {
      _id: "Effect",
      op: this[identifier],
      ...args in this ? {
        args: this[args]
      } : undefined
    };
  },
  [identifier]: options.op,
  [evaluate]: options[evaluate] ?? defaultEvaluate,
  [contA]: options[contA],
  [contE]: options[contE],
  [contAll]: options[contAll]
});
var makePrimitive = (options) => {
  const Proto = makePrimitiveProto(options);
  const PrimitiveImpl = function(value) {
    this[args] = value;
  };
  PrimitiveImpl.prototype = Proto;
  return function(value) {
    return new PrimitiveImpl(value);
  };
};
var makeExit = (options) => {
  const opHash = string(options.op);
  const Proto = {
    [ExitTypeId]: ExitTypeId,
    _tag: options.op,
    get [options.prop]() {
      return this[args];
    },
    ...EffectProto,
    [identifier]: options.op,
    [evaluate]: options[evaluate],
    toString() {
      return `${options.op}(${format(this[args])})`;
    },
    toJSON() {
      return {
        _id: "Exit",
        _tag: options.op,
        [options.prop]: this[args]
      };
    },
    [symbol2](that) {
      return isExit(that) && that._tag === this._tag && equals(this[args], that[args]);
    },
    [symbol]() {
      return combine(opHash, hash(this[args]));
    }
  };
  const ExitPrimitive = function(value) {
    this[args] = value;
  };
  ExitPrimitive.prototype = Proto;
  return function(value) {
    return new ExitPrimitive(value);
  };
};
var exitSucceed = /* @__PURE__ */ makeExit({
  op: "Success",
  prop: "value",
  [evaluate](fiber) {
    const cont = fiber.getCont(contA);
    return cont ? cont[contA](this[args], fiber, this) : fiber.yieldWith(this);
  }
});
var StackTraceKey = "effect/Cause/StackTrace";
var InterruptorStackTrace = {
  key: "effect/Cause/InterruptorStackTrace"
};
var needsStackFrame = (cause) => {
  for (let i = 0;i < cause.reasons.length; i++) {
    if (!cause.reasons[i].annotations.has(StackTraceKey))
      return true;
  }
  return false;
};
var exitFailCause = /* @__PURE__ */ makeExit({
  op: "Failure",
  prop: "cause",
  [evaluate](fiber) {
    let cause = this[args];
    let annotated = false;
    if (fiber.cache.stackFrame && needsStackFrame(cause)) {
      cause = causeAnnotateMap(cause, new Map([[StackTraceKey, fiber.cache.stackFrame]]));
      annotated = true;
    }
    let cont = fiber.getCont(contE);
    const interruptedCause = fiber._interruptedCause;
    if (interruptedCause && fiber.interruptible) {
      let skippedHandler = false;
      while (cont && fiber.interruptible) {
        skippedHandler ||= identifier in cont;
        cont = fiber.getCont(contE);
      }
      if (skippedHandler) {
        cause = causeFromReasons(cause.reasons.filter((reason) => reason._tag !== "Fail"));
      }
      cause = causeAddInterrupts(cause, interruptedCause);
      annotated = true;
    }
    return cont ? cont[contE](cause, fiber, annotated ? undefined : this) : fiber.yieldWith(annotated ? exitFailCause(cause) : this);
  }
});
var exitFail = (e) => exitFailCause(causeFail(e));
var exitDie = (defect) => exitFailCause(causeDie(defect));
var withFiber = /* @__PURE__ */ makePrimitive({
  op: "WithFiber",
  [evaluate](fiber) {
    return this[args](fiber);
  }
});
var withFiberSucceed = /* @__PURE__ */ makePrimitive({
  op: "WithFiberSucceed",
  [evaluate](fiber) {
    const value = this[args](fiber);
    const cont = fiber.getCont(contA);
    return cont ? cont[contA](value, fiber) : fiber.yieldWith(exitSucceed(value));
  }
});
var YieldableError = /* @__PURE__ */ function() {

  class YieldableError2 extends globalThis.Error {
  }
  const proto = /* @__PURE__ */ makePrimitiveProto({
    op: "YieldableError",
    [evaluate]() {
      return exitFail(this);
    }
  });
  delete proto.toString;
  Object.assign(YieldableError2.prototype, proto);
  return YieldableError2;
}();
var Error2 = /* @__PURE__ */ function() {
  const plainArgsSymbol = /* @__PURE__ */ Symbol.for("effect/Data/Error/plainArgs");
  return class Base extends YieldableError {
    constructor(args2) {
      super(args2?.message, args2?.cause ? {
        cause: args2.cause
      } : undefined);
      if (args2) {
        assignProperties(this, args2);
        Object.defineProperty(this, plainArgsSymbol, {
          value: args2,
          enumerable: false
        });
      }
    }
    toJSON() {
      return {
        ...this[plainArgsSymbol],
        ...this
      };
    }
  };
}();
var TaggedError = (tag) => {

  class Base extends Error2 {
    _tag = tag;
  }
  Base.prototype.name = tag;
  return Base;
};
var NoSuchElementErrorTypeId = "~effect/Cause/NoSuchElementError";
var isNoSuchElementError = (u) => hasProperty(u, NoSuchElementErrorTypeId);

class NoSuchElementError extends (/* @__PURE__ */ TaggedError("NoSuchElementError")) {
  [NoSuchElementErrorTypeId] = NoSuchElementErrorTypeId;
  constructor(message) {
    super({
      message
    });
  }
}
var DoneTypeId = "~effect/Cause/Done";
var isDone = (u) => hasProperty(u, DoneTypeId);
var DoneVoid = {
  [DoneTypeId]: DoneTypeId,
  _tag: "Done",
  value: undefined
};
var Done = (value) => {
  if (value === undefined)
    return DoneVoid;
  return {
    [DoneTypeId]: DoneTypeId,
    _tag: "Done",
    value
  };
};
var doneVoid = /* @__PURE__ */ exitFail(DoneVoid);
var done = (value) => {
  if (value === undefined)
    return doneVoid;
  return exitFail(Done(value));
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Effectable.js
var Prototype2 = (options) => makePrimitiveProto({
  op: options.label,
  [evaluate]: options.evaluate
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/fiberCachedKeys.js
var SchedulerKey = "effect/Scheduler";
var MaxOpsBeforeYieldKey = "effect/Scheduler/MaxOpsBeforeYield";
var PreventSchedulerYieldKey = "effect/Scheduler/PreventSchedulerYield";
var TracerKey = "effect/Tracer";
var ParentSpanKey = "effect/Tracer/ParentSpan";
var TracerEnabledKey = "effect/References/TracerEnabled";
var CurrentStackFrameKey = "effect/References/CurrentStackFrame";
var CurrentLogLevelKey = "effect/References/CurrentLogLevel";
var MinimumLogLevelKey = "effect/References/MinimumLogLevel";
var FiberRuntimeMetricsKey = "effect/Metric/FiberRuntimeMetrics";
var SupervisorKey = "effect/Supervisor";
var defaultMaxOpsBeforeYield = 2048;
var defaultPreventSchedulerYield = false;
var defaultTracerEnabled = true;
var defaultCurrentLogLevel = "Info";
var defaultMinimumLogLevel = "Info";
var runtimeKeys = [SchedulerKey, TracerKey, TracerEnabledKey, ParentSpanKey, CurrentLogLevelKey, MinimumLogLevelKey, CurrentStackFrameKey, FiberRuntimeMetricsKey, SupervisorKey, MaxOpsBeforeYieldKey, PreventSchedulerYieldKey];
var fiberCachedKeys = /* @__PURE__ */ new Set(runtimeKeys);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/doNotation.js
var let_ = (map) => dual(3, (self, name, f) => map(self, (a) => ({
  ...a,
  [name]: f(a)
})));
var bindTo = (map) => dual(2, (self, name) => map(self, (a) => ({
  [name]: a
})));
var bind = (map, flatMap) => dual(3, (self, name, f) => flatMap(self, (a) => map(f(a), (b) => ({
  ...a,
  [name]: b
}))));

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/option.js
var TypeId = "~effect/Option";
var CommonProto = {
  [TypeId]: {
    _A: (_) => _
  },
  ...PipeInspectableProto,
  [Symbol.iterator]() {
    return new SingleShotGen(this);
  }
};
var SomeProto = /* @__PURE__ */ Object.defineProperty(/* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto), {
  _tag: "Some",
  _op: "Some",
  [symbol2](that) {
    return isOption(that) && isSome(that) && equals(this.value, that.value);
  },
  [symbol]() {
    return combine2(hash(this._tag))(hash(this.value));
  },
  toString() {
    return `some(${format(this.value)})`;
  },
  toJSON() {
    return {
      _id: "Option",
      _tag: this._tag,
      value: toJson(this.value)
    };
  }
}), "valueOrUndefined", {
  get() {
    return this.value;
  }
});
var NoneHash = /* @__PURE__ */ hash("None");
var NoneProto = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto), {
  _tag: "None",
  _op: "None",
  valueOrUndefined: undefined,
  [symbol2](that) {
    return isOption(that) && isNone(that);
  },
  [symbol]() {
    return NoneHash;
  },
  toString() {
    return `none()`;
  },
  toJSON() {
    return {
      _id: "Option",
      _tag: this._tag
    };
  }
});
var isOption = (input) => hasProperty2(input, TypeId);
var isNone = (fa) => fa._tag === "None";
var isSome = (fa) => fa._tag === "Some";
var none = /* @__PURE__ */ Object.create(NoneProto);
var SomeImpl = function(value) {
  this.value = value;
};
SomeImpl.prototype = SomeProto;
var some = (value) => new SomeImpl(value);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/result.js
var TypeId2 = "~effect/Result";
var CommonProto2 = {
  [TypeId2]: {
    _A: (_) => _,
    _E: (_) => _
  },
  ...PipeInspectableProto,
  [Symbol.iterator]() {
    return new SingleShotGen(this);
  }
};
var SuccessProto = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto2), {
  _tag: "Success",
  _op: "Success",
  [symbol2](that) {
    return isResult(that) && isSuccess(that) && equals(this.success, that.success);
  },
  [symbol]() {
    return combine2(hash(this._tag))(hash(this.success));
  },
  toString() {
    return `success(${format(this.success)})`;
  },
  toJSON() {
    return {
      _id: "Result",
      _tag: this._tag,
      success: toJson(this.success)
    };
  }
});
var FailureProto = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(CommonProto2), {
  _tag: "Failure",
  _op: "Failure",
  [symbol2](that) {
    return isResult(that) && isFailure(that) && equals(this.failure, that.failure);
  },
  [symbol]() {
    return combine2(hash(this._tag))(hash(this.failure));
  },
  toString() {
    return `failure(${format(this.failure)})`;
  },
  toJSON() {
    return {
      _id: "Result",
      _tag: this._tag,
      failure: toJson(this.failure)
    };
  }
});
var isResult = (input) => hasProperty2(input, TypeId2);
var isFailure = (result) => result._tag === "Failure";
var isSuccess = (result) => result._tag === "Success";
var FailureImpl = function(failure) {
  this.failure = failure;
};
FailureImpl.prototype = FailureProto;
var fail = (failure) => new FailureImpl(failure);
var SuccessImpl = function(success) {
  this.success = success;
};
SuccessImpl.prototype = SuccessProto;
var succeed = (success) => new SuccessImpl(success);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Order.js
function make(compare) {
  return (self, that) => self === that ? 0 : compare(self, that);
}
var Number2 = /* @__PURE__ */ make((self, that) => {
  if (globalThis.Number.isNaN(self) && globalThis.Number.isNaN(that))
    return 0;
  if (globalThis.Number.isNaN(self))
    return -1;
  if (globalThis.Number.isNaN(that))
    return 1;
  return self < that ? -1 : 1;
});
var mapInput = /* @__PURE__ */ dual(2, (self, f) => make((b1, b2) => self(f(b1), f(b2))));
var isGreaterThan = (O) => dual(2, (self, that) => O(self, that) === 1);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Option.js
var none2 = () => none;
var some2 = some;
var isOption2 = isOption;
var isNone2 = isNone;
var isSome2 = isSome;
var getOrElse = /* @__PURE__ */ dual(2, (self, onNone) => isNone2(self) ? onNone() : self.value);
var getOrUndefined = /* @__PURE__ */ getOrElse(constUndefined);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Context.js
var ServiceTypeId = "~effect/Context/Service";
var Service = function() {
  function KeyClass() {}
  const self = KeyClass;
  Object.setPrototypeOf(self, ServiceProto);
  const init = (key, options) => {
    self.key = key;
    if (options?.defaultValue) {
      self[ReferenceTypeId] = ReferenceTypeId;
      self.defaultValue = options.defaultValue;
    }
    if (options?.make) {
      self.make = options.make;
    }
    if (options?.fiberCached) {
      fiberCachedKeys.add(key);
    }
    return self;
  };
  return arguments.length > 0 ? init(arguments[0], arguments[1]) : init;
};
var ServiceProto = /* @__PURE__ */ Object.assign({
  [ServiceTypeId]: ServiceTypeId
}, /* @__PURE__ */ Prototype2({
  label: "Service",
  evaluate(fiber) {
    return exitSucceed(get(fiber.context, this));
  }
}), {
  toJSON() {
    return {
      _id: "Service",
      key: this.key
    };
  },
  of(self) {
    return self;
  },
  context(self) {
    return make2(this, self);
  },
  use(f) {
    return withFiber((fiber) => f(get(fiber.context, this)));
  },
  useSync(f) {
    return withFiber((fiber) => exitSucceed(f(get(fiber.context, this))));
  }
});
var ReferenceTypeId = "~effect/Context/Reference";
var TypeId3 = "~effect/Context";
var FlattenAfterBaseHits = 8;
var makeFlat = (cacheRoot, base, maxDepth) => {
  const self = Object.create(Proto);
  self.cacheRoot = cacheRoot ?? {};
  self.base = base;
  self.depth = 0;
  self.maxDepth = maxDepth;
  return self;
};
var makeOverlay = (cacheRoot, base, overlay, depth, maxDepth) => {
  const self = Object.create(OverlayProto);
  self.cacheRoot = cacheRoot ?? {};
  self.base = base;
  self.overlay = overlay;
  self.depth = depth;
  self._flat = undefined;
  self.baseHits = 0;
  self.maxDepth = maxDepth;
  return self;
};
var applyOverlays = (map, overlay) => {
  if (!overlay)
    return;
  applyOverlays(map, overlay.parent);
  map.set(overlay.key, overlay.value);
};
var replaceOverlay = (overlay, key, value) => {
  let target = overlay;
  while (target !== undefined && target.key !== key)
    target = target.parent;
  if (target === undefined)
    return;
  const replaced = {
    key,
    value,
    parent: target.parent
  };
  let head;
  let tail;
  for (let node = overlay;node !== target; node = node.parent) {
    const copy = {
      key: node.key,
      value: node.value,
      parent: replaced
    };
    if (tail === undefined)
      head = copy;
    else
      tail.parent = copy;
    tail = copy;
  }
  return head ?? replaced;
};
var flatten = (self) => {
  if (self._flat)
    return self._flat;
  if (!self.overlay)
    return self._flat = self.base;
  const map = new Map(self.base);
  applyOverlays(map, self.overlay);
  return self._flat = map;
};
var copyMap = (self) => {
  const map = new Map(self._flat ?? self.base);
  if (!self._flat)
    applyOverlays(map, self.overlay);
  return map;
};
var withFlat = (self, f) => {
  const map = copyMap(self);
  f(map);
  return makeFlat(undefined, map, self.maxDepth);
};
var notFound = /* @__PURE__ */ Symbol();
var lookup = (self, key) => {
  const impl = self;
  if (impl.overlay !== undefined)
    return overlayLookup(impl, key);
  const value = impl.base.get(key);
  return value === undefined && !impl.base.has(key) ? notFound : value;
};
var overlayLookup = (self, key) => {
  for (let overlay = self.overlay;overlay; overlay = overlay.parent) {
    if (overlay.key === key)
      return overlay.value;
  }
  const value = self.base.get(key);
  if (value === undefined && !self.base.has(key))
    return notFound;
  if (++self.baseHits >= self.base.size && self.baseHits >= FlattenAfterBaseHits) {
    self.base = self.mapUnsafe;
    self.overlay = undefined;
    self.depth = 0;
  }
  return value;
};
var makeUnsafe = (mapUnsafe, options) => {
  const maxDepth = options?.maxDepth;
  return makeFlat(undefined, mapUnsafe, Number.isInteger(maxDepth) && maxDepth >= 0 ? maxDepth : 8);
};
var Proto = {
  get mapUnsafe() {
    return this.base;
  },
  ...PipeInspectableProto,
  [TypeId3]: {
    _Services: identity
  },
  toJSON() {
    return {
      _id: "Context",
      services: Array.from(this.mapUnsafe, ([key, value]) => ({
        key,
        value
      }))
    };
  },
  [symbol2](that) {
    if (!isContext(that))
      return false;
    const self = this.mapUnsafe;
    const other = that.mapUnsafe;
    if (self.size !== other.size)
      return false;
    for (const [key, value] of self) {
      if (!other.has(key) || !equals(value, other.get(key)))
        return false;
    }
    return true;
  },
  [symbol]() {
    return number(this.mapUnsafe.size);
  }
};
var OverlayProto = /* @__PURE__ */ Object.create(Proto, {
  mapUnsafe: {
    get() {
      return flatten(this);
    },
    enumerable: true,
    configurable: true
  }
});
var hasSameCache = (self, that) => self.cacheRoot === that.cacheRoot;
var isContext = (u) => hasProperty(u, TypeId3);
var isKey = (u) => hasProperty(u, ServiceTypeId);
var isReference = (u) => !!u[ReferenceTypeId];
var empty = () => emptyContext2;
var emptyContext2 = /* @__PURE__ */ makeUnsafe(/* @__PURE__ */ new Map);
var make2 = (key, service) => makeUnsafe(new Map([[key.key, service]]));
var add = /* @__PURE__ */ dual(3, (self, key, service) => addUnsafe(self, key.key, service));
var addUnsafe = (self, key, service) => {
  const impl = self;
  const cacheRoot = fiberCachedKeys.has(key) ? undefined : impl.cacheRoot;
  const overlay = replaceOverlay(impl.overlay, key, service);
  if (overlay !== undefined) {
    return makeOverlay(cacheRoot, impl.base, overlay, impl.depth, impl.maxDepth);
  }
  if (impl.depth >= impl.maxDepth) {
    const map = copyMap(impl);
    map.set(key, service);
    return makeFlat(cacheRoot, map, impl.maxDepth);
  }
  return makeOverlay(cacheRoot, impl.base, {
    key,
    value: service,
    parent: impl.overlay
  }, impl.depth + 1, impl.maxDepth);
};
var addOrOmit = /* @__PURE__ */ dual(3, (self, key, service) => service._tag === "None" ? omit(key)(self) : add(self, key, service.value));
var getOrElse2 = /* @__PURE__ */ dual(3, (self, key, orElse) => {
  const value = lookup(self, key.key);
  if (value !== notFound)
    return value;
  return isReference(key) ? getDefaultValue(key) : orElse();
});
var getOrUndefined2 = /* @__PURE__ */ dual(2, (self, key) => getOrUndefinedUnsafe(self, key.key));
var getOrUndefinedUnsafe = (self, key) => {
  const value = lookup(self, key);
  return value === notFound ? undefined : value;
};
var getUnsafe = /* @__PURE__ */ dual(2, (self, service) => {
  const value = lookup(self, service.key);
  if (value === notFound) {
    if (isReference(service))
      return getDefaultValue(service);
    throw serviceNotFoundError(service);
  }
  return value;
});
var get = getUnsafe;
var defaultValueCacheKey = "~effect/Context/defaultValue";
var getDefaultValue = (ref) => {
  if (defaultValueCacheKey in ref) {
    return ref[defaultValueCacheKey];
  }
  return ref[defaultValueCacheKey] = ref.defaultValue();
};
var shareDefaultValue = (ref, shared) => Object.defineProperty(ref, defaultValueCacheKey, {
  get: shared
});
var getReferenceUnsafe = (self, ref) => {
  const value = lookup(self, ref.key);
  return value === notFound ? getDefaultValue(ref) : value;
};
var ServiceNotFoundErrorTypeId = "~effect/Context/ServiceNotFoundError";
var isServiceNotFoundError = (u) => hasProperty(u, ServiceNotFoundErrorTypeId);
var serviceNotFoundError = (service) => {
  const error = Object.assign(new Error(`Service not found${service.key ? `: ${service.key}` : ""}`), {
    key: service.key
  });
  Object.defineProperty(error, ServiceNotFoundErrorTypeId, {
    value: ServiceNotFoundErrorTypeId
  });
  if (error.stack) {
    const lines = error.stack.split(`
`);
    lines.splice(1, 3);
    error.stack = lines.join(`
`);
  }
  return error;
};
var getOption = /* @__PURE__ */ dual(2, (self, service) => {
  const value = lookup(self, service.key);
  if (value !== notFound)
    return some2(value);
  return isReference(service) ? some2(getDefaultValue(service)) : none2();
});
var merge = /* @__PURE__ */ dual(2, (self, that) => {
  const impl = self;
  if (impl.overlay === undefined && impl.base.size === 0)
    return that;
  const right = that.mapUnsafe;
  if (right.size === 0)
    return self;
  let cacheRoot = isContext(impl.cacheRoot) ? undefined : impl.cacheRoot;
  right.forEach((_, key) => {
    if (fiberCachedKeys.has(key))
      cacheRoot = undefined;
  });
  if (right.size <= impl.maxDepth) {
    const entries = new Map;
    applyOverlays(entries, impl.overlay);
    right.forEach((value, key) => entries.set(key, value));
    let overlay;
    for (const [key, value] of entries) {
      if (entries.size > impl.maxDepth || impl.base.has(key)) {
        overlay = undefined;
        break;
      }
      overlay = {
        key,
        value,
        parent: overlay
      };
    }
    if (overlay)
      return makeOverlay(cacheRoot, impl.base, overlay, entries.size, impl.maxDepth);
  }
  const map = copyMap(impl);
  right.forEach((value, key) => map.set(key, value));
  return makeFlat(cacheRoot, map, impl.maxDepth);
});
var mergeAll = (...ctxs) => {
  const map = new Map;
  for (let i = 0;i < ctxs.length; i++) {
    ctxs[i].mapUnsafe.forEach((value, key) => {
      map.set(key, value);
    });
  }
  return makeUnsafe(map);
};
var pick = (...services) => (self) => {
  if (services.length <= 1) {
    const map = new Map;
    if (services.length === 1) {
      const key = services[0].key;
      const value = lookup(self, key);
      if (value !== notFound)
        map.set(key, value);
    }
    return makeFlat(undefined, map, self.maxDepth);
  }
  const keep = new Set(services.map((key) => key.key));
  return withFlat(self, (map) => map.forEach((_, key) => {
    if (!keep.has(key))
      map.delete(key);
  }));
};
var omit = (...keys) => (self) => withFlat(self, (map) => {
  for (let i = 0;i < keys.length; i++) {
    map.delete(keys[i].key);
  }
});
var Reference = Service;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/array.js
var isArrayNonEmpty = (self) => self.length > 0;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/count.js
var normalize = (n) => n > 0 ? Math.floor(n) : 0;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Result.js
var succeed2 = succeed;
var fail2 = fail;
var isFailure2 = isFailure;
var isSuccess2 = isSuccess;
var match = /* @__PURE__ */ dual(2, (self, {
  onFailure,
  onSuccess
}) => isFailure2(self) ? onFailure(self.failure) : onSuccess(self.success));

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Iterable.js
var constEmpty = {
  [Symbol.iterator]() {
    return constEmptyIterator;
  }
};
var constEmptyIterator = {
  next() {
    return {
      done: true,
      value: undefined
    };
  }
};
var filter = /* @__PURE__ */ dual(2, (self, predicate) => ({
  [Symbol.iterator]() {
    const iterator = self[Symbol.iterator]();
    let i = 0;
    return {
      next() {
        let result = iterator.next();
        while (!result.done) {
          if (predicate(result.value, i++)) {
            return {
              done: false,
              value: result.value
            };
          }
          result = iterator.next();
        }
        return {
          done: true,
          value: undefined
        };
      }
    };
  }
}));

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Array.js
var Array2 = globalThis.Array;
var allocate = (n) => new Array2(normalize(n));
var fromIterable = (collection) => Array2.isArray(collection) ? collection : Array2.from(collection);
var isArray = Array2.isArray;
var isArrayNonEmpty2 = isArrayNonEmpty;
var sort = /* @__PURE__ */ dual(2, (self, O) => {
  const out = Array2.from(self);
  return out.includes(undefined) ? sortWith(out, identity, O) : out.sort(O);
});
var sortWith = /* @__PURE__ */ dual(3, (self, f, order) => Array2.from(self).map((a) => [a, f(a)]).sort(([, a], [, b]) => order(a, b)).map(([_]) => _));
var empty2 = () => [];
var map = /* @__PURE__ */ dual(2, (self, f) => self.map(f));
var getSomes = (self) => {
  const out = [];
  for (const a of self) {
    if (isSome2(a)) {
      out.push(a.value);
    }
  }
  return out;
};
var partition = /* @__PURE__ */ dual(2, (self, f) => {
  const passes = [];
  const fails = [];
  let i = 0;
  for (const a of self) {
    const result = f(a, i++);
    if (isSuccess2(result)) {
      passes.push(result.success);
    } else {
      fails.push(result.failure);
    }
  }
  return [passes, fails];
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Duration.js
var TypeId4 = "~effect/Duration";
var bigint0 = /* @__PURE__ */ BigInt(0);
var bigint1 = /* @__PURE__ */ BigInt(1);
var bigint2 = /* @__PURE__ */ BigInt(2);
var bigint10 = /* @__PURE__ */ BigInt(10);
var bigint24 = /* @__PURE__ */ BigInt(24);
var bigint60 = /* @__PURE__ */ BigInt(60);
var bigint1e3 = /* @__PURE__ */ BigInt(1000);
var bigint1e6 = /* @__PURE__ */ BigInt(1e6);
var bigint1e9 = /* @__PURE__ */ BigInt(1e9);
var bigintNanosPerMinute = /* @__PURE__ */ BigInt(60000000000);
var bigintNanosPerHour = /* @__PURE__ */ BigInt(3600000000000);
var bigintNanosPerDay = /* @__PURE__ */ BigInt(86400000000000);
var bigintNanosPerWeek = /* @__PURE__ */ BigInt(604800000000000);
var roundTiesAwayFromZero = (input) => BigInt(Math.sign(input) * Math.round(Math.abs(input)));
var roundMillisToNanos = (millis) => Number.isInteger(millis) ? BigInt(millis) * bigint1e6 : roundTiesAwayFromZero(millis * 1e6);
var fromNanosNumber = (nanos) => make3(Number.isFinite(nanos) ? roundTiesAwayFromZero(nanos) : nanos);
var nanosToUnit = (nanos, divisor) => {
  const value = Number(nanos);
  if (Number.isFinite(value))
    return value / divisor;
  const scale = BigInt(divisor);
  return Number(nanos / scale) + Number(nanos % scale) / divisor;
};
var parseNanos = (input, scale) => {
  const decimalIndex = input.indexOf(".");
  if (decimalIndex === -1)
    return BigInt(input) * scale;
  const isNegative = input[0] === "-";
  const fractional = input.slice(decimalIndex + 1);
  const fractionalScale = bigint10 ** BigInt(fractional.length);
  const scaled = (BigInt(input.slice(isNegative ? 1 : 0, decimalIndex)) * fractionalScale + BigInt(fractional)) * scale;
  return divideTiesAwayFromZero(isNegative ? -scaled : scaled, fractionalScale);
};
var divideTiesAwayFromZero = (numerator, denominator) => {
  const absolute = numerator < bigint0 ? -numerator : numerator;
  const rounded = absolute / denominator + (absolute % denominator * bigint2 >= denominator ? bigint1 : bigint0);
  return numerator < bigint0 ? -rounded : rounded;
};
var fromMillisString = (input, scale) => {
  const millis = Number(input) * scale;
  if (!Number.isFinite(millis))
    return make3(millis);
  const nanos = parseNanos(input, BigInt(scale) * bigint1e6);
  return make3(Number.isInteger(millis) && BigInt(millis) * bigint1e6 === nanos ? millis : nanos);
};
var DURATION_REGEXP = /^(-?\d+(?:\.\d+)?)\s+(nanos?|micros?|millis?|seconds?|minutes?|hours?|days?|weeks?)$/;
var fromInputUnsafe = (input) => {
  switch (typeof input) {
    case "number":
      return millis(input);
    case "bigint":
      return nanos(input);
    case "string": {
      if (input === "Infinity") {
        return infinity;
      }
      if (input === "-Infinity") {
        return negativeInfinity;
      }
      const match2 = DURATION_REGEXP.exec(input);
      if (!match2)
        break;
      const [_, valueStr, unit] = match2;
      if (unit === "nano" || unit === "nanos") {
        return nanos(parseNanos(valueStr, bigint1));
      }
      if (unit === "micro" || unit === "micros") {
        return nanos(parseNanos(valueStr, bigint1e3));
      }
      switch (unit) {
        case "milli":
        case "millis":
          return fromMillisString(valueStr, 1);
        case "second":
        case "seconds":
          return fromMillisString(valueStr, 1000);
        case "minute":
        case "minutes":
          return fromMillisString(valueStr, 60000);
        case "hour":
        case "hours":
          return fromMillisString(valueStr, 3600000);
        case "day":
        case "days":
          return fromMillisString(valueStr, 86400000);
        case "week":
        case "weeks":
          return fromMillisString(valueStr, 604800000);
      }
      break;
    }
    case "object": {
      if (input === null)
        break;
      if (TypeId4 in input)
        return input;
      if (Array.isArray(input)) {
        if (input.length !== 2 || !input.every(isNumber)) {
          return invalid(input);
        }
        if (Number.isNaN(input[0]) || Number.isNaN(input[1])) {
          return zero;
        }
        if (input[0] === -Infinity || input[1] === -Infinity) {
          return negativeInfinity;
        }
        if (input[0] === Infinity || input[1] === Infinity) {
          return infinity;
        }
        const nanos2 = input[0] * 1e9 + input[1];
        return Number.isFinite(nanos2) && Number.isInteger(input[0]) && Number.isInteger(input[1]) ? make3(BigInt(input[0]) * bigint1e9 + BigInt(input[1])) : fromNanosNumber(nanos2);
      }
      const obj = input;
      let millis = 0;
      if (obj.weeks)
        millis += obj.weeks * 604800000;
      if (obj.days)
        millis += obj.days * 86400000;
      if (obj.hours)
        millis += obj.hours * 3600000;
      if (obj.minutes)
        millis += obj.minutes * 60000;
      if (obj.seconds)
        millis += obj.seconds * 1000;
      if (obj.milliseconds)
        millis += obj.milliseconds;
      if (!obj.microseconds && !obj.nanoseconds) {
        if (!Number.isFinite(millis))
          return make3(millis);
        const exact2 = sumObjectNanos(obj);
        return exact2 === undefined || BigInt(millis) * bigint1e6 === exact2 ? make3(millis) : make3(exact2);
      }
      const nanos = millis * 1e6 + (obj.microseconds ?? 0) * 1000 + (obj.nanoseconds ?? 0);
      const exact = Number.isFinite(nanos) ? sumObjectNanos(obj) : undefined;
      return exact === undefined ? fromNanosNumber(nanos) : make3(exact);
    }
  }
  return invalid(input);
};
var isIntegerOrUnset = (n) => !n || Number.isInteger(n);
var sumObjectNanos = (obj) => {
  if (!isIntegerOrUnset(obj.weeks) || !isIntegerOrUnset(obj.days) || !isIntegerOrUnset(obj.hours) || !isIntegerOrUnset(obj.minutes) || !isIntegerOrUnset(obj.seconds) || !isIntegerOrUnset(obj.milliseconds) || !isIntegerOrUnset(obj.microseconds) || !isIntegerOrUnset(obj.nanoseconds))
    return;
  let nanos = bigint0;
  if (obj.weeks)
    nanos += BigInt(obj.weeks) * bigintNanosPerWeek;
  if (obj.days)
    nanos += BigInt(obj.days) * bigintNanosPerDay;
  if (obj.hours)
    nanos += BigInt(obj.hours) * bigintNanosPerHour;
  if (obj.minutes)
    nanos += BigInt(obj.minutes) * bigintNanosPerMinute;
  if (obj.seconds)
    nanos += BigInt(obj.seconds) * bigint1e9;
  if (obj.milliseconds)
    nanos += BigInt(obj.milliseconds) * bigint1e6;
  if (obj.microseconds)
    nanos += BigInt(obj.microseconds) * bigint1e3;
  if (obj.nanoseconds)
    nanos += BigInt(obj.nanoseconds);
  return nanos;
};
var invalid = (input) => {
  throw new Error(`Invalid Input: ${input}`);
};
var zeroDurationValue = {
  _tag: "Millis",
  millis: 0
};
var infinityDurationValue = {
  _tag: "Infinity"
};
var negativeInfinityDurationValue = {
  _tag: "NegativeInfinity"
};
var DurationProto = {
  [TypeId4]: TypeId4,
  [symbol]() {
    switch (this.value._tag) {
      case "Millis":
        return hash(roundMillisToNanos(this.value.millis));
      case "Nanos":
        return hash(this.value.nanos);
      default:
        return structure(this.value);
    }
  },
  [symbol2](that) {
    return isDuration(that) && equals2(this, that);
  },
  toString() {
    switch (this.value._tag) {
      case "Infinity":
        return "Infinity";
      case "NegativeInfinity":
        return "-Infinity";
      case "Nanos":
        return `${this.value.nanos} nanos`;
      case "Millis":
        return `${this.value.millis} millis`;
    }
  },
  toJSON() {
    switch (this.value._tag) {
      case "Millis":
        return {
          _id: "Duration",
          _tag: "Millis",
          millis: this.value.millis
        };
      case "Nanos":
        return {
          _id: "Duration",
          _tag: "Nanos",
          nanos: String(this.value.nanos)
        };
      case "Infinity":
        return {
          _id: "Duration",
          _tag: "Infinity"
        };
      case "NegativeInfinity":
        return {
          _id: "Duration",
          _tag: "NegativeInfinity"
        };
    }
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var make3 = (input) => {
  const duration = Object.create(DurationProto);
  if (typeof input === "number") {
    if (isNaN(input) || input === 0 || Object.is(input, -0)) {
      duration.value = zeroDurationValue;
    } else if (!Number.isFinite(input)) {
      duration.value = input > 0 ? infinityDurationValue : negativeInfinityDurationValue;
    } else if (!Number.isInteger(input)) {
      duration.value = {
        _tag: "Nanos",
        nanos: roundMillisToNanos(input)
      };
    } else {
      duration.value = {
        _tag: "Millis",
        millis: input
      };
    }
  } else if (input === bigint0) {
    duration.value = zeroDurationValue;
  } else {
    duration.value = {
      _tag: "Nanos",
      nanos: input
    };
  }
  return duration;
};
var isDuration = (u) => hasProperty2(u, TypeId4);
var isZero = (self) => {
  switch (self.value._tag) {
    case "Millis":
      return self.value.millis === 0;
    case "Nanos":
      return self.value.nanos === bigint0;
    case "Infinity":
    case "NegativeInfinity":
      return false;
  }
};
var isNegative = (self) => {
  switch (self.value._tag) {
    case "Millis":
      return self.value.millis < 0;
    case "Nanos":
      return self.value.nanos < bigint0;
    case "NegativeInfinity":
      return true;
    case "Infinity":
      return false;
  }
};
var abs = (self) => {
  switch (self.value._tag) {
    case "Infinity":
    case "NegativeInfinity":
      return infinity;
    case "Millis":
      return self.value.millis < 0 ? make3(-self.value.millis) : self;
    case "Nanos":
      return self.value.nanos < bigint0 ? make3(-self.value.nanos) : self;
  }
};
var zero = /* @__PURE__ */ make3(0);
var infinity = /* @__PURE__ */ make3(Infinity);
var negativeInfinity = /* @__PURE__ */ make3(-Infinity);
var nanos = (nanos2) => make3(nanos2);
var millis = (millis2) => make3(millis2);
var toMillis = (self) => match2(fromInputUnsafe(self), {
  onMillis: identity,
  onNanos: (nanos2) => nanosToUnit(nanos2, 1e6),
  onInfinity: () => Infinity,
  onNegativeInfinity: () => -Infinity
});
var toNanosUnsafe = (input) => {
  const self = fromInputUnsafe(input);
  switch (self.value._tag) {
    case "Infinity":
    case "NegativeInfinity":
      throw new Error("Cannot convert infinite duration to nanos");
    case "Nanos":
      return self.value.nanos;
    case "Millis":
      return roundMillisToNanos(self.value.millis);
  }
};
var match2 = /* @__PURE__ */ dual(2, (self, options) => {
  switch (self.value._tag) {
    case "Millis":
      return options.onMillis(self.value.millis);
    case "Nanos":
      return options.onNanos(self.value.nanos);
    case "Infinity":
      return options.onInfinity();
    case "NegativeInfinity":
      return (options.onNegativeInfinity ?? options.onInfinity)();
  }
});
var matchPair = /* @__PURE__ */ dual(3, (self, that, options) => {
  if (self.value._tag === "Infinity" || self.value._tag === "NegativeInfinity" || that.value._tag === "Infinity" || that.value._tag === "NegativeInfinity")
    return options.onInfinity(self, that);
  if (self.value._tag === "Millis") {
    return that.value._tag === "Millis" ? options.onMillis(self.value.millis, that.value.millis) : options.onNanos(toNanosUnsafe(self), that.value.nanos);
  } else {
    return options.onNanos(self.value.nanos, toNanosUnsafe(that));
  }
});
var Equivalence = (self, that) => matchPair(self, that, {
  onMillis: (self2, that2) => self2 === that2,
  onNanos: (self2, that2) => self2 === that2,
  onInfinity: (self2, that2) => self2.value._tag === that2.value._tag
});
var subtract = /* @__PURE__ */ dual(2, (self, that) => matchPair(self, that, {
  onMillis: (self2, that2) => make3(self2 - that2),
  onNanos: (self2, that2) => make3(self2 - that2),
  onInfinity: (self2, that2) => {
    const s = self2.value._tag;
    const t = that2.value._tag;
    if (s === "Infinity")
      return t === "Infinity" ? zero : infinity;
    if (s === "NegativeInfinity")
      return t === "NegativeInfinity" ? zero : negativeInfinity;
    return t === "Infinity" ? negativeInfinity : infinity;
  }
}));
var equals2 = /* @__PURE__ */ dual(2, (self, that) => Equivalence(self, that));
var parts = (self) => {
  if (self.value._tag === "Infinity") {
    return {
      days: Infinity,
      hours: Infinity,
      minutes: Infinity,
      seconds: Infinity,
      millis: Infinity,
      nanos: Infinity
    };
  }
  if (self.value._tag === "NegativeInfinity") {
    return {
      days: -Infinity,
      hours: -Infinity,
      minutes: -Infinity,
      seconds: -Infinity,
      millis: -Infinity,
      nanos: -Infinity
    };
  }
  const n = toNanosUnsafe(self);
  const neg = n < bigint0;
  const a = neg ? -n : n;
  const ms = a / bigint1e6;
  const sec = ms / bigint1e3;
  const min = sec / bigint60;
  const hr = min / bigint60;
  const d = hr / bigint24;
  const sign = neg ? -1 : 1;
  return {
    days: sign * Number(d),
    hours: sign * Number(hr % bigint24),
    minutes: sign * Number(min % bigint60),
    seconds: sign * Number(sec % bigint60),
    millis: sign * Number(ms % bigint1e3),
    nanos: sign * Number(a % bigint1e6)
  };
};
var format2 = (self) => {
  if (self.value._tag === "Infinity") {
    return "Infinity";
  }
  if (self.value._tag === "NegativeInfinity") {
    return "-Infinity";
  }
  if (isZero(self)) {
    return "0";
  }
  if (isNegative(self)) {
    return "-" + format2(abs(self));
  }
  const fragments = parts(self);
  const pieces = [];
  if (fragments.days !== 0) {
    pieces.push(`${fragments.days}d`);
  }
  if (fragments.hours !== 0) {
    pieces.push(`${fragments.hours}h`);
  }
  if (fragments.minutes !== 0) {
    pieces.push(`${fragments.minutes}m`);
  }
  if (fragments.seconds !== 0) {
    pieces.push(`${fragments.seconds}s`);
  }
  if (fragments.millis !== 0) {
    pieces.push(`${fragments.millis}ms`);
  }
  if (fragments.nanos !== 0) {
    pieces.push(`${fragments.nanos}ns`);
  }
  return pieces.join(" ");
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Filter.js
var composePassthrough = /* @__PURE__ */ dual(2, (left, right) => (input) => {
  const leftOut = left(input);
  if (isFailure2(leftOut))
    return fail2(input);
  const rightOut = right(leftOut.success);
  if (isFailure2(rightOut))
    return fail2(input);
  return rightOut;
});
var toOption = (self) => (input) => {
  const result = self(input);
  return isFailure2(result) ? none2() : some2(result.success);
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Scheduler.js
var defaultScheduler;
var getDefaultScheduler = () => defaultScheduler ??= new MixedScheduler;
var Scheduler = /* @__PURE__ */ shareDefaultValue(/* @__PURE__ */ Reference(SchedulerKey, {
  defaultValue: () => new MixedScheduler
}), getDefaultScheduler);
var setMicrotask = (f) => {
  let cancelled = false;
  Promise.resolve().then(() => {
    if (!cancelled)
      f();
  });
  return () => {
    cancelled = true;
  };
};
var postTask = (scheduler, f) => {
  let cancelled = false;
  scheduler.postTask(() => {
    if (cancelled)
      return;
    try {
      f();
    } catch (error) {
      setTimeout(() => {
        throw error;
      }, 0);
    }
  });
  return () => {
    cancelled = true;
  };
};
var channel;
var makeChannel = () => {
  const tasks = [];
  const {
    port1,
    port2
  } = new MessageChannel;
  port1.onmessage = () => tasks.shift()();
  return {
    postTask(task) {
      port2.postMessage(0);
      tasks.push(task);
    }
  };
};
var setTimer = typeof globalThis.setImmediate === "function" ? (f) => {
  const timer = globalThis.setImmediate(f);
  return () => globalThis.clearImmediate(timer);
} : (f) => {
  const scheduler = globalThis.scheduler;
  if (typeof scheduler?.postTask === "function")
    return postTask(scheduler, f);
  if ("onmessage" in globalThis && typeof MessageChannel === "function") {
    return postTask(channel ??= makeChannel(), f);
  }
  const timer = setTimeout(f, 0);
  return () => clearTimeout(timer);
};
var setImmediate = (f) => {
  try {
    return setTimer(f);
  } catch {
    return setMicrotask(f);
  }
};

class MixedScheduler {
  executionMode;
  setImmediate;
  constructor(executionMode = "async", setImmediateFn) {
    this.executionMode = executionMode;
    this.setImmediate = setImmediateFn ?? (executionMode === "sync" ? setMicrotask : setImmediate);
  }
  shouldYield(fiber) {
    return fiber.currentOpCount >= fiber.cache.maxOpsBeforeYield;
  }
  makeDispatcher() {
    return new MixedSchedulerDispatcher(this.setImmediate);
  }
}

class MixedSchedulerDispatcher {
  buckets = [];
  running = undefined;
  setImmediate;
  constructor(setImmediateFn) {
    this.setImmediate = setImmediateFn;
  }
  scheduleTask(task, priority) {
    const buckets = this.buckets;
    let index = 0;
    while (index < buckets.length && buckets[index][0] < priority)
      index++;
    if (index === buckets.length) {
      buckets.push([priority, [task]]);
    } else if (buckets[index][0] === priority) {
      buckets[index][1].push(task);
    } else {
      buckets.splice(index, 0, [priority, [task]]);
    }
    this.running ??= this.setImmediate(this.afterScheduled);
  }
  afterScheduled = () => {
    this.running = undefined;
    this.runTasks();
  };
  runTasks() {
    const buckets = this.buckets;
    this.buckets = [];
    for (let i = 0;i < buckets.length; i++) {
      const toRun = buckets[i][1];
      for (let j = 0;j < toRun.length; j++) {
        toRun[j]();
      }
    }
  }
  flush() {
    while (this.buckets.length > 0) {
      this.running?.();
      this.running = undefined;
      this.runTasks();
    }
  }
}

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Data.js
var exports_Data = {};
__export(exports_Data, {
  taggedEnum: () => taggedEnum,
  TaggedError: () => TaggedError2,
  TaggedClass: () => TaggedClass,
  Error: () => Error3,
  Class: () => Class2
});
var Class2 = class extends Class {
  constructor(props) {
    super();
    if (props) {
      assignProperties(this, props);
    }
  }
};
var TaggedClass = (tag) => class extends Class2 {
  _tag = tag;
};
var taggedEnum = () => new Proxy({}, {
  get(_target, tag, _receiver) {
    if (tag === "$is") {
      return isTagged;
    } else if (tag === "$match") {
      return taggedMatch;
    }
    return (props) => ({
      ...props,
      _tag: tag
    });
  }
});
function taggedMatch() {
  if (arguments.length === 1) {
    const cases2 = arguments[0];
    return function(value2) {
      return cases2[value2._tag](value2);
    };
  }
  const value = arguments[0];
  const cases = arguments[1];
  return cases[value._tag](value);
}
var Error3 = Error2;
var TaggedError2 = TaggedError;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/encoding/Hex.js
var random2 = (length) => {
  switch (length) {
    case 16:
      return random16();
    case 32:
      return random32();
    default: {
      let result = "";
      for (let i = length >>> 3;i > 0; i--) {
        result += random8();
      }
      return result;
    }
  }
};
var hexCharCodes = /* @__PURE__ */ Uint8Array.from("0123456789abcdef", (c) => c.charCodeAt(0));
var randomWord = () => Math.random() * 4294967296 >>> 0;
var random8 = () => {
  const a = randomWord();
  return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15]);
};
var random16 = () => {
  const a = randomWord();
  const b = randomWord();
  return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15], hexCharCodes[b >>> 28], hexCharCodes[b >>> 24 & 15], hexCharCodes[b >>> 20 & 15], hexCharCodes[b >>> 16 & 15], hexCharCodes[b >>> 12 & 15], hexCharCodes[b >>> 8 & 15], hexCharCodes[b >>> 4 & 15], hexCharCodes[b & 15]);
};
var random32 = () => {
  const a = randomWord();
  const b = randomWord();
  const c = randomWord();
  const d = randomWord();
  return String.fromCharCode(hexCharCodes[a >>> 28], hexCharCodes[a >>> 24 & 15], hexCharCodes[a >>> 20 & 15], hexCharCodes[a >>> 16 & 15], hexCharCodes[a >>> 12 & 15], hexCharCodes[a >>> 8 & 15], hexCharCodes[a >>> 4 & 15], hexCharCodes[a & 15], hexCharCodes[b >>> 28], hexCharCodes[b >>> 24 & 15], hexCharCodes[b >>> 20 & 15], hexCharCodes[b >>> 16 & 15], hexCharCodes[b >>> 12 & 15], hexCharCodes[b >>> 8 & 15], hexCharCodes[b >>> 4 & 15], hexCharCodes[b & 15], hexCharCodes[c >>> 28], hexCharCodes[c >>> 24 & 15], hexCharCodes[c >>> 20 & 15], hexCharCodes[c >>> 16 & 15], hexCharCodes[c >>> 12 & 15], hexCharCodes[c >>> 8 & 15], hexCharCodes[c >>> 4 & 15], hexCharCodes[c & 15], hexCharCodes[d >>> 28], hexCharCodes[d >>> 24 & 15], hexCharCodes[d >>> 20 & 15], hexCharCodes[d >>> 16 & 15], hexCharCodes[d >>> 12 & 15], hexCharCodes[d >>> 8 & 15], hexCharCodes[d >>> 4 & 15], hexCharCodes[d & 15]);
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Tracer.js
var ParentSpanKey2 = "effect/Tracer/ParentSpan";

class ParentSpan extends (/* @__PURE__ */ Service()(ParentSpanKey2)) {
}
var make4 = (options) => options;
var DisablePropagation = /* @__PURE__ */ Reference("effect/Tracer/DisablePropagation", {
  defaultValue: constFalse
});
var CurrentTraceLevel = /* @__PURE__ */ Reference("effect/Tracer/CurrentTraceLevel", {
  defaultValue: () => "Info"
});
var MinimumTraceLevel = /* @__PURE__ */ Reference("effect/Tracer/MinimumTraceLevel", {
  defaultValue: () => "All"
});
var TracerKey2 = "effect/Tracer";
var Tracer = /* @__PURE__ */ Reference(TracerKey2, {
  defaultValue: () => nativeTracer
});
var nativeTracer = /* @__PURE__ */ make4({
  span: (options) => new NativeSpan(options)
});

class NativeSpan {
  _tag = "Span";
  sampled;
  name;
  parent;
  annotations;
  links;
  startTime;
  kind;
  status;
  _traceId = undefined;
  _spanId = undefined;
  _attributes = undefined;
  _events = undefined;
  constructor(options) {
    this.name = options.name;
    this.parent = options.parent;
    this.annotations = options.annotations;
    this.links = options.links;
    this.startTime = options.startTime;
    this.kind = options.kind;
    this.sampled = options.sampled;
    this.status = {
      _tag: "Started",
      startTime: options.startTime
    };
  }
  get traceId() {
    return this._traceId ??= getOrUndefined(this.parent)?.traceId ?? random2(32);
  }
  get spanId() {
    return this._spanId ??= random2(16);
  }
  get attributes() {
    return this._attributes ??= new Map;
  }
  get events() {
    return this._events ??= [];
  }
  end(endTime, exit) {
    if (this.status._tag === "Ended")
      return;
    this.status = {
      _tag: "Ended",
      endTime,
      exit,
      startTime: this.status.startTime
    };
  }
  attribute(key, value) {
    if (this.status._tag === "Ended")
      return;
    this.attributes.set(key, value);
  }
  event(name, startTime, attributes) {
    if (this.status._tag === "Ended")
      return;
    this.events.push([name, startTime, attributes ?? {}]);
  }
  addLinks(links) {
    if (this.status._tag === "Ended")
      return;
    this.links.push(...links);
  }
}

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/references.js
var CurrentErrorReporters = /* @__PURE__ */ Reference("effect/ErrorReporter/CurrentErrorReporters", {
  defaultValue: () => new Set
});
var CurrentStackFrame = /* @__PURE__ */ Reference(CurrentStackFrameKey, {
  defaultValue: constUndefined
});
var TracerEnabled = /* @__PURE__ */ Reference(TracerEnabledKey, {
  defaultValue: () => defaultTracerEnabled
});
var TracerTimingEnabled = /* @__PURE__ */ Reference("effect/References/TracerTimingEnabled", {
  defaultValue: constTrue
});
var TracerSpanAnnotations = /* @__PURE__ */ Reference("effect/References/TracerSpanAnnotations", {
  defaultValue: () => ({})
});
var TracerSpanLinks = /* @__PURE__ */ Reference("effect/References/TracerSpanLinks", {
  defaultValue: () => []
});
var CurrentLogAnnotations = /* @__PURE__ */ Reference("effect/References/CurrentLogAnnotations", {
  defaultValue: () => ({})
});
var UnhandledLogLevel = /* @__PURE__ */ Reference("effect/References/UnhandledLogLevel", {
  defaultValue: () => "Error"
});
var CurrentLogSpans = /* @__PURE__ */ Reference("effect/References/CurrentLogSpans", {
  defaultValue: () => []
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/tracer.js
var addSpanStackTrace = (options) => {
  if (options?.captureStackTrace === false) {
    return options;
  } else if (options?.captureStackTrace !== undefined && typeof options.captureStackTrace !== "boolean") {
    return options;
  }
  const limit = getStackTraceLimit();
  if (limit === 0 && options?.captureStackTrace !== true) {
    return {
      ...options,
      captureStackTrace: false
    };
  }
  setStackTraceLimit(3);
  const traceError = new Error;
  setStackTraceLimit(limit);
  return {
    ...options,
    captureStackTrace: spanCleaner(() => traceError.stack)
  };
};
var makeStackCleaner = (line) => (stack) => {
  let cache;
  return () => {
    if (cache !== undefined)
      return cache;
    const trace = stack();
    if (!trace)
      return;
    const lines = trace.split(`
`);
    if (lines[line] !== undefined) {
      cache = lines[line].trim();
      return cache;
    }
  };
};
var spanCleaner = /* @__PURE__ */ makeStackCleaner(3);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/effect.js
class Interrupt extends ReasonBase {
  constructor(fiberId, annotations = constEmptyAnnotations) {
    super("Interrupt", annotations, "Interrupted");
    this.fiberId = fiberId;
  }
  toString() {
    return `Interrupt(${this.fiberId})`;
  }
  toJSON() {
    return {
      _tag: "Interrupt",
      fiberId: this.fiberId
    };
  }
  [symbol2](that) {
    return isInterruptReason(that) && this.fiberId === that.fiberId && this.annotations === that.annotations;
  }
  [symbol]() {
    return string(`${this._tag}:${this.fiberId}`);
  }
}
var makeInterruptReason = (fiberId) => new Interrupt(fiberId);
var causeInterrupt = (fiberId) => new CauseImpl([new Interrupt(fiberId)]);
var hasFails = (self) => self.reasons.some(isFailReason);
var findFail = (self) => {
  const reason = self.reasons.find(isFailReason);
  return reason ? succeed2(reason) : fail2(self);
};
var findError = (self) => {
  for (let i = 0;i < self.reasons.length; i++) {
    const reason = self.reasons[i];
    if (reason._tag === "Fail") {
      return succeed2(reason.error);
    }
  }
  return fail2(self);
};
var findErrorOption = /* @__PURE__ */ toOption(findError);
var hasDies = (self) => self.reasons.some(isDieReason);
var causeElectDefects = (self) => hasDies(self) && hasFails(self) ? causeFromReasons(self.reasons.map((reason) => reason._tag === "Fail" && !isDone(reason.error) ? new Die(reason.error, reason.annotations) : reason)) : self;
var findRecoverableError = (self) => hasDies(self) ? fail2(causeElectDefects(self)) : findError(self);
var findDie = (self) => {
  const reason = self.reasons.find(isDieReason);
  return reason ? succeed2(reason) : fail2(self);
};
var findDefect = (self) => {
  const reason = self.reasons.find(isDieReason);
  return reason ? succeed2(reason.defect) : fail2(self);
};
var hasInterrupts = (self) => self.reasons.some(isInterruptReason);
var findInterrupt = (self) => {
  const reason = self.reasons.find(isInterruptReason);
  return reason ? succeed2(reason) : fail2(self);
};
var causeFilterInterruptors = (self) => {
  let interruptors;
  for (let i = 0;i < self.reasons.length; i++) {
    const f = self.reasons[i];
    if (f._tag !== "Interrupt")
      continue;
    interruptors ??= new Set;
    if (f.fiberId !== undefined) {
      interruptors.add(f.fiberId);
    }
  }
  return interruptors ? succeed2(interruptors) : fail2(self);
};
var causeInterruptors = (self) => {
  const result = causeFilterInterruptors(self);
  return isFailure2(result) ? emptySet : result.success;
};
var emptySet = /* @__PURE__ */ new Set;
var hasInterruptsOnly = (self) => self.reasons.length > 0 && self.reasons.every(isInterruptReason);
var reasonAnnotations = (self) => makeUnsafe(self.annotations);
var causeAnnotations = (self) => {
  const map3 = new Map;
  for (const f of self.reasons) {
    if (f.annotations.size > 0) {
      for (const [key, value] of f.annotations) {
        map3.set(key, value);
      }
    }
  }
  return makeUnsafe(map3);
};
var causeMap = /* @__PURE__ */ dual(2, (self, f) => {
  let hasFail = false;
  const failures = self.reasons.map((failure) => {
    if (isFailReason(failure)) {
      hasFail = true;
      return new Fail(f(failure.error), failure.annotations);
    }
    return failure;
  });
  return hasFail ? causeFromReasons(failures) : self;
});
var causeSquash = (self) => {
  let die;
  for (const reason of self.reasons) {
    if (reason._tag === "Fail")
      return reason.error;
    if (reason._tag === "Die")
      die ??= reason;
  }
  if (die !== undefined)
    return die.defect;
  if (self.reasons.length > 0)
    return new globalThis.Error("All fibers interrupted without error");
  return new globalThis.Error("Empty cause");
};
var causePrettyErrors = (self, options) => {
  const errors2 = [];
  const interrupts = [];
  if (self.reasons.length === 0)
    return errors2;
  const prevStackLimit = getStackTraceLimit();
  if (prevStackLimit !== 0)
    setStackTraceLimit(1);
  try {
    for (const failure of self.reasons) {
      if (failure._tag === "Interrupt") {
        interrupts.push(failure);
        continue;
      }
      errors2.push(causePrettyError(failure._tag === "Die" ? failure.defect : failure.error, failure.annotations, options));
    }
    if (errors2.length === 0) {
      const cause = new Error("The fiber was interrupted by:");
      cause.name = "InterruptCause";
      cause.stack = interruptCauseStack(cause, interrupts);
      const error = new globalThis.Error("All fibers interrupted without error", {
        cause
      });
      error.name = "InterruptError";
      error.stack = `${error.name}: ${error.message}`;
      errors2.push(causePrettyError(error, interrupts[0].annotations, options));
    }
  } finally {
    if (prevStackLimit !== 0)
      setStackTraceLimit(prevStackLimit);
  }
  return errors2;
};
var causePrettyError = (original, annotations, options, seen2 = new Set) => {
  const kind = typeof original;
  let error;
  if (original && kind === "object") {
    seen2.add(original);
    const cause = original.cause;
    error = new globalThis.Error(causePrettyMessage(original), {
      cause: cause !== undefined && !seen2.has(cause) ? causePrettyError(cause, undefined, undefined, seen2) : undefined
    });
    if (typeof original.name === "string") {
      error.name = original.name;
    }
    if (typeof original.stack === "string") {
      error.stack = cleanErrorStack(original.stack, error, annotations);
    } else {
      const stack = `${error.name}: ${error.message}`;
      error.stack = annotations ? addStackAnnotations(stack, annotations) : stack;
    }
    if (options?.includeCauseInStack) {
      error.stack = renderPrettyError(error);
    }
    for (const key of Object.keys(original)) {
      if (!(key in error)) {
        error[key] = original[key];
      }
    }
  } else {
    error = new globalThis.Error(!original ? `Unknown error: ${original}` : kind === "string" ? original : formatJson(original));
    const stack = `${error.name}: ${error.message}`;
    error.stack = annotations ? addStackAnnotations(stack, annotations) : stack;
  }
  return error;
};
var causePrettyMessage = (u) => {
  if (typeof u.message === "string") {
    return u.message;
  } else if (typeof u.toString === "function" && u.toString !== Object.prototype.toString && u.toString !== Array.prototype.toString) {
    try {
      return u.toString();
    } catch {}
  }
  return formatJson(u);
};
var locationRegExp = /\((.*)\)/g;
var cleanErrorStack = (stack, error, annotations) => {
  const message = `${error.name}: ${error.message}`;
  const lines = (stack.startsWith(message) ? stack.slice(message.length) : stack).split(`
`);
  const out = [message];
  for (let i = 1;i < lines.length; i++) {
    if (/Generator\.next|~effect\/(?:Effect|Utils)/.test(lines[i])) {
      break;
    }
    out.push(lines[i]);
  }
  return annotations ? addStackAnnotations(out.join(`
`), annotations) : out.join(`
`);
};
var addStackAnnotations = (stack, annotations) => {
  const frame = annotations?.get(StackTraceKey);
  if (frame) {
    stack = `${stack}
${currentStackTrace(frame)}`;
  }
  return stack;
};
var interruptCauseStack = (error, interrupts) => {
  const out = [`${error.name}: ${error.message}`];
  for (const current of interrupts) {
    const fiberId = current.fiberId !== undefined ? `#${current.fiberId}` : "unknown";
    const frame = current.annotations.get(InterruptorStackTrace.key);
    out.push(`    at fiber (${fiberId})`);
    if (frame)
      out.push(currentStackTrace(frame));
  }
  return out.join(`
`);
};
var currentStackTrace = (frame) => {
  const out = [];
  let current = frame;
  let i = 0;
  while (current && i < 10) {
    const stack = current.stack();
    if (stack) {
      const locationMatchAll = stack.matchAll(locationRegExp);
      let match3 = false;
      for (const [, location] of locationMatchAll) {
        match3 = true;
        out.push(`    at ${current.name} (${location})`);
      }
      if (!match3) {
        out.push(`    at ${current.name} (${stack.replace(/^at /, "")})`);
      }
    } else {
      out.push(`    at ${current.name}`);
    }
    current = current.parent;
    i++;
  }
  return out.join(`
`);
};
var causePretty = (cause) => causePrettyErrors(cause).map(renderPrettyError).join(`
`);
var renderPrettyError = (e) => e.cause ? `${e.stack} {
${renderErrorCause(e.cause, "  ")}
}` : e.stack;
var renderErrorCause = (cause, prefix) => {
  const lines = cause.stack.split(`
`);
  let stack = `${prefix}[cause]: ${lines[0]}`;
  for (let i = 1, len = lines.length;i < len; i++) {
    stack += `
${prefix}${lines[i]}`;
  }
  if (cause.cause) {
    stack += ` {
${renderErrorCause(cause.cause, `${prefix}  `)}
${prefix}}`;
  }
  return stack;
};
var FiberTypeId = "~effect/Fiber";
var fiberVariance = {
  _A: identity,
  _E: identity
};
var nextFiberId = 0;
var AsyncResource = /* @__PURE__ */ (() => {
  try {
    return globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncResource;
  } catch {
    return;
  }
})();
var captureAsyncContext = () => AsyncResource === undefined ? undefined : new AsyncResource("effect/Fiber");
var getCurrentFiber = () => globalThis[currentFiberTypeId];

class FiberImpl {
  constructor(context, interruptible = true, parent) {
    this.setContext(context);
    this.id = ++nextFiberId;
    this.currentOpCount = 0;
    this.interruptible = interruptible;
    this._stack = [];
    this._observers = undefined;
    this._exit = undefined;
    this._children = undefined;
    this._interruptedCause = undefined;
    this._yielded = undefined;
    this._autoYielded = false;
    this._running = false;
    this._deferredInterrupt = false;
    this._parent = undefined;
    this._asyncContext = undefined;
    this.cache.runtimeMetrics?.recordFiberStart(this.context);
    this.supervisor = this.cache.supervisor;
    this.supervisor?.onStart(this, parent);
  }
  get [FiberTypeId]() {
    return fiberVariance;
  }
  get currentDispatcher() {
    return this._dispatcher ??= this.cache.scheduler.makeDispatcher();
  }
  getRef(ref) {
    return getReferenceUnsafe(this.context, ref);
  }
  addObserver(cb) {
    if (this._exit) {
      cb(this._exit);
      return constVoid;
    }
    (this._observers ??= []).push(cb);
    return () => this.removeObserver(cb);
  }
  removeObserver(cb) {
    if (this._exit || this._observers === undefined)
      return;
    const index = this._observers.indexOf(cb);
    if (index >= 0) {
      this._observers.splice(index, 1);
    }
  }
  interruptUnsafe(fiberId, annotations) {
    if (this._exit) {
      return;
    }
    let cause = causeInterrupt(fiberId);
    if (this.cache.stackFrame) {
      cause = causeAnnotateMap(cause, new Map([[StackTraceKey, this.cache.stackFrame]]));
    }
    if (annotations) {
      cause = causeAnnotateMap(cause, annotations.mapUnsafe);
    }
    this._interruptedCause = this._interruptedCause ? causeAddInterrupts(this._interruptedCause, cause) : cause;
    if (this.interruptible) {
      if (this._running) {
        this._deferredInterrupt = true;
      } else {
        this.evaluate(failCause(this._interruptedCause));
      }
    }
  }
  pollUnsafe() {
    return this._exit;
  }
  evaluate(effect) {
    if (this._exit) {
      return;
    } else if (this._asyncContext !== undefined) {
      const asyncContext = this._asyncContext;
      this._asyncContext = undefined;
      let entered = false;
      try {
        return asyncContext.runInAsyncScope(() => {
          entered = true;
          return this.evaluate(effect);
        });
      } catch (error) {
        if (entered)
          throw error;
      } finally {
        asyncContext.emitDestroy();
      }
      return this.evaluate(effect);
    } else if (this._yielded !== undefined) {
      const yielded = this._yielded;
      this._yielded = undefined;
      yielded();
    }
    const exit = this.runLoop(effect);
    if (exit === Yield) {
      this._asyncContext = captureAsyncContext();
      return;
    }
    const interruptChildren = fiberMiddleware.interruptChildren && fiberMiddleware.interruptChildren(this, exit);
    if (interruptChildren !== undefined) {
      this.interruptible = false;
      return this.evaluate(interruptChildren);
    }
    this._exit = exit;
    this.cache.runtimeMetrics?.recordFiberEnd(this.context, exit);
    if (this._parent) {
      this._parent._children?.delete(this);
      this._parent = undefined;
    }
    this.supervisor?.onEnd(this, exit);
    if (this._observers !== undefined) {
      const observers = this._observers;
      this._observers = undefined;
      for (let i = 0;i < observers.length; i++) {
        observers[i](exit);
      }
    }
    this._children = undefined;
    this.context = empty();
    const cache = this.cache;
    if (cache.span !== undefined || cache.stackFrame !== undefined) {
      this.cache = {
        ...cache,
        span: undefined,
        stackFrame: undefined
      };
    }
  }
  runLoop(effect) {
    const prevFiber = globalThis[currentFiberTypeId];
    globalThis[currentFiberTypeId] = this;
    const prevRunning = this._running;
    this._running = true;
    let yielding = false;
    let resuming = this._autoYielded;
    this._autoYielded = false;
    let current = effect;
    this.currentOpCount = resuming ? 1 : 0;
    try {
      while (true) {
        try {
          if (this._deferredInterrupt) {
            this._deferredInterrupt = false;
            current = failCause(this._interruptedCause);
          }
          this.currentOpCount++;
          const cache = this.cache;
          if (!resuming && !yielding && !cache.preventYield && cache.scheduler.shouldYield(this)) {
            yielding = true;
            current = this.yieldNow(current, 0, true);
          } else {
            resuming = false;
            current = cache.tracerContext ? cache.tracerContext(current, this) : current[evaluate](this);
          }
          if (current === Yield) {
            const yielded = this._yielded;
            if (ExitTypeId in yielded) {
              this._deferredInterrupt = false;
              this._yielded = undefined;
              return yielded;
            } else if (this._deferredInterrupt) {
              this._yielded = undefined;
              yielded();
              continue;
            }
            return Yield;
          }
        } catch (error) {
          if (!hasProperty(current, evaluate)) {
            this._stack.length = 0;
            return exitDie(`Fiber.runLoop: Not a valid effect: ${String(current)}`);
          }
          current = exitDie(error);
        }
      }
    } finally {
      this._running = prevRunning;
      globalThis[currentFiberTypeId] = prevFiber;
    }
  }
  getCont(symbol3) {
    if (this._deferredInterrupt) {
      this._deferredInterrupt = false;
      return deferredInterruptCont;
    }
    while (true) {
      const op = this._stack.pop();
      if (!op)
        return;
      const all = op[contAll];
      if (all !== undefined) {
        const cont = all.call(op, this);
        if (cont) {
          cont[symbol3] = cont;
          return cont;
        }
      }
      if (op[symbol3])
        return op;
    }
  }
  succeedWith(value) {
    if ((++this.currentOpCount & maxInlineSteps - 1) === 0) {
      return exitSucceed(value);
    }
    const cont = this.getCont(contA);
    return cont ? cont[contA](value, this) : this.yieldWith(exitSucceed(value));
  }
  yieldWith(value) {
    this._yielded = value;
    return Yield;
  }
  yieldNow(effect, priority = 0, automatic = false, dispatcher = this.currentDispatcher) {
    let resumed = false;
    dispatcher.scheduleTask(() => {
      if (resumed)
        return;
      this._autoYielded = automatic;
      this.evaluate(effect);
    }, priority);
    return this.yieldWith(() => {
      resumed = true;
    });
  }
  children() {
    return this._children ??= new Set;
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
  setContext(context) {
    const previous = this.context;
    this.context = context;
    if (previous !== undefined && hasSameCache(previous, context))
      return;
    const root = context.cacheRoot;
    const cache = root._fiberCache ??= deriveFiberContextCache(previous, context) ?? makeFiberContextCache(context);
    if (this.cache?.scheduler !== cache.scheduler) {
      this._dispatcher = undefined;
    }
    this.cache = cache;
  }
  get currentSpanLocal() {
    const span = this.cache.span;
    return span?._tag === "Span" ? span : undefined;
  }
}
var deriveFiberContextCache = (previous, context) => {
  const overlay = context.overlay;
  const cache = previous?.cacheRoot._fiberCache;
  if (cache === undefined || overlay === undefined || overlay.parent !== previous.overlay || context.base !== previous.base)
    return;
  if (overlay.key === ParentSpanKey)
    return {
      ...cache,
      span: overlay.value
    };
  if (overlay.key === CurrentStackFrameKey)
    return {
      ...cache,
      stackFrame: overlay.value
    };
};
var makeFiberContextCache = (context) => {
  const get2 = (key) => getOrUndefinedUnsafe(context, key);
  const currentTracer = get2(TracerKey);
  return {
    scheduler: get2(SchedulerKey) ?? getDefaultScheduler(),
    tracer: currentTracer,
    tracerContext: currentTracer?.["context"],
    tracerEnabled: get2(TracerEnabledKey) ?? defaultTracerEnabled,
    span: get2(ParentSpanKey),
    logLevel: get2(CurrentLogLevelKey) ?? defaultCurrentLogLevel,
    minimumLogLevel: get2(MinimumLogLevelKey) ?? defaultMinimumLogLevel,
    stackFrame: get2(CurrentStackFrameKey),
    runtimeMetrics: get2(FiberRuntimeMetricsKey),
    supervisor: get2(SupervisorKey),
    maxOpsBeforeYield: get2(MaxOpsBeforeYieldKey) ?? defaultMaxOpsBeforeYield,
    preventYield: get2(PreventSchedulerYieldKey) ?? defaultPreventSchedulerYield
  };
};
var deferredInterruptCont = {
  [contA](_value, fiber) {
    return failCause(fiber._interruptedCause);
  },
  [contE](_cause, fiber) {
    return failCause(fiber._interruptedCause);
  }
};
var maxInlineSteps = 32;
var fiberMiddleware = {
  interruptChildren: undefined
};
var fiberStackAnnotations = (fiber) => {
  if (!fiber.cache.stackFrame)
    return;
  const annotations = new Map;
  annotations.set(InterruptorStackTrace.key, fiber.cache.stackFrame);
  return makeUnsafe(annotations);
};
var fiberInterruptChildren = (fiber, exit) => {
  if (fiber._children === undefined || fiber._children.size === 0) {
    return;
  }
  return flatMap(fiberInterruptAll(fiber._children), () => exit);
};
var fiberAwait = (self) => {
  const impl = self;
  if (impl._exit)
    return succeed3(impl._exit);
  return callbackNoSignal((resume) => {
    if (impl._exit)
      return resume(succeed3(impl._exit));
    return sync(self.addObserver((exit) => resume(succeed3(exit))));
  }, impl);
};
var fiberAwaitAll = (self) => suspend(() => {
  const fibers = Array.from(self);
  return callbackNoSignal((resume) => {
    const exits = [];
    let cancel = undefined;
    function loop() {
      while (exits.length < fibers.length) {
        const fiber = fibers[exits.length];
        if (fiber._exit) {
          exits.push(fiber._exit);
          continue;
        }
        cancel = fiber.addObserver((exit) => {
          exits.push(exit);
          loop();
        });
        return;
      }
      resume(succeed3(exits));
    }
    loop();
    return sync(() => cancel?.());
  }, fibers);
});
var fiberJoin = (self) => {
  const impl = self;
  if (impl._exit)
    return impl._exit;
  return callbackNoSignal((resume) => {
    if (impl._exit)
      return resume(impl._exit);
    return sync(self.addObserver(resume));
  }, impl);
};
var fiberInterrupt = (self) => withFiber((fiber) => fiberInterruptAs(self, fiber.id));
var fiberInterruptAs = /* @__PURE__ */ dual((args2) => hasProperty(args2[0], FiberTypeId), (self, fiberId, annotations) => withFiber((parent) => {
  let ann = fiberStackAnnotations(parent);
  ann = ann && annotations ? merge(ann, annotations) : ann ?? annotations;
  self.interruptUnsafe(fiberId, ann);
  return asVoid(fiberAwait(self));
}));
var fiberInterruptAll = (fibers) => withFiber((parent) => {
  const annotations = fiberStackAnnotations(parent);
  let fiberArr = empty2();
  for (const fiber of fibers) {
    fiber.interruptUnsafe(parent.id, annotations);
    fiberArr.push(fiber);
  }
  return asVoid(fiberAwaitAll(fiberArr));
});
var succeed3 = exitSucceed;
var failCause = exitFailCause;
var fail3 = exitFail;
var sync = /* @__PURE__ */ makePrimitive({
  op: "Sync",
  [evaluate](fiber) {
    const thunk = this[args];
    const value = thunk();
    const cont = fiber.getCont(contA);
    return cont ? cont[contA](value, fiber) : fiber.yieldWith(exitSucceed(value));
  }
});
var suspend = /* @__PURE__ */ makePrimitive({
  op: "Suspend",
  [evaluate](_fiber) {
    const thunk = this[args];
    return thunk();
  }
});
var fromOption2 = /* @__PURE__ */ dual((args2) => args2.length >= 2 || isOption2(args2[0]), (option, onNone) => isNone2(option) ? onNone ? failSync(onNone) : fail3(new NoSuchElementError("Effect.fromOption: Option.none")) : succeed3(option.value));
var fromResult = /* @__PURE__ */ match({
  onFailure: fail3,
  onSuccess: succeed3
});
var fromNullishOr = (value) => value == null ? fail3(new NoSuchElementError) : succeed3(value);
var yieldNowWith = /* @__PURE__ */ makePrimitive({
  op: "Yield",
  [evaluate](fiber) {
    return fiber.yieldNow(exitVoid, this[args] ?? 0);
  }
});
var yieldNow = /* @__PURE__ */ yieldNowWith(0);
var succeedSome = (a) => succeed3(some2(a));
var succeedNone = /* @__PURE__ */ succeed3(/* @__PURE__ */ none2());
var transposeOption = (self) => isNone2(self) ? succeedNone : map3(self.value, some2);
var failCauseSync = (evaluate2) => suspend(() => failCause(evaluate2()));
var die = (defect) => exitDie(defect);
var failSync = (error) => suspend(() => fail3(error()));
var void_ = /* @__PURE__ */ succeed3(undefined);
var try_ = (options) => {
  const evaluate2 = typeof options === "function" ? options : options.try;
  const catcher = typeof options === "function" ? (cause) => new UnknownError(cause, "An error occurred in Effect.try") : options.catch;
  return suspend(() => {
    try {
      return succeed3(evaluate2());
    } catch (err) {
      return fail3(catcher(err));
    }
  });
};
var promise = (evaluate2) => callbackOptions(function(resume, signal) {
  evaluate2(signal).then((a) => resume(succeed3(a)), (e) => resume(die(e)));
}, evaluate2.length !== 0);
var tryPromise = (options) => {
  const f = typeof options === "function" ? options : options.try;
  const catcher = typeof options === "function" ? (cause) => new UnknownError(cause, "An error occurred in Effect.tryPromise") : options.catch;
  return callbackOptions(function(resume, signal) {
    const failWithCatch = (cause) => suspend(() => {
      try {
        return fail3(internalCall(() => catcher(cause)));
      } catch (err) {
        return die(err);
      }
    });
    try {
      f(signal).then((a) => resume(succeed3(a)), (e) => resume(failWithCatch(e)));
    } catch (err) {
      resume(failWithCatch(err));
    }
  }, f.length !== 0);
};
var withFiberId = (f) => withFiber((fiber) => f(fiber.id));
var fiber = /* @__PURE__ */ withFiber(succeed3);
var fiberId = /* @__PURE__ */ withFiberId(succeed3);
var callbackOptions = /* @__PURE__ */ function() {
  const Proto2 = /* @__PURE__ */ makePrimitiveProto({
    op: "Async",
    [evaluate](fiber2) {
      let resumed = false;
      let yielded = false;
      const controller = this.withSignal ? new AbortController : undefined;
      const onCancel = this.register.call(fiber2.cache.scheduler, (effect) => {
        if (resumed)
          return;
        resumed = true;
        if (yielded) {
          fiber2.evaluate(effect);
        } else {
          yielded = effect;
        }
      }, controller?.signal);
      if (yielded !== false)
        return yielded;
      yielded = true;
      fiber2.supervisor?.onBlock(fiber2, this.blockedOn);
      fiber2.yieldWith(() => {
        resumed = true;
        fiber2.supervisor?.onUnblock(fiber2);
      });
      const cancel = controller === undefined ? onCancel : suspend(() => {
        controller.abort();
        return onCancel ?? exitVoid;
      });
      if (cancel !== undefined)
        fiber2._stack.push(asyncFinalizer(cancel));
      return Yield;
    }
  });
  const AsyncImpl = function(register, withSignal, blockedOn) {
    this.register = register;
    this.withSignal = withSignal;
    this.blockedOn = blockedOn;
  };
  AsyncImpl.prototype = Proto2;
  return function(register, withSignal, blockedOn) {
    return new AsyncImpl(register, withSignal, blockedOn);
  };
}();
var asyncFinalizer = /* @__PURE__ */ makePrimitive({
  op: "AsyncFinalizer",
  [contAll](fiber2) {
    if (fiber2.interruptible) {
      fiber2.interruptible = false;
      fiber2._stack.push(setInterruptibleTrue);
    }
  },
  [contE](cause, _fiber) {
    return hasInterrupts(cause) ? new ContImpl(combineFinalizerCause(exitFailCause(cause), this[args]), returnPayload, failCause(cause)) : failCause(cause);
  }
});
var callback = (register, options) => callbackOptions(register, register.length >= 2, options?.blockedOn);
var callbackNoSignal = (register, blockedOn) => callbackOptions(register, false, blockedOn);
var never = /* @__PURE__ */ (() => {
  const self = /* @__PURE__ */ callback(constVoid);
  self.blockedOn = self;
  return self;
})();
var gen = (...args2) => {
  if (args2.length === 1) {
    const body2 = args2[0];
    return suspend(() => fromIteratorUnsafe(body2()));
  }
  const [options, body] = args2;
  return suspend(() => fromIteratorUnsafe(body.call(options.self)));
};
var fnBody = (bodyOrOptions, pipeables) => typeof bodyOrOptions === "function" ? bodyOrOptions : pipeables.shift().bind(bodyOrOptions.self);
var fnUntraced = (bodyOrOptions, ...pipeables) => {
  const body = fnBody(bodyOrOptions, pipeables);
  const fn = pipeables.length === 0 ? function() {
    return suspend(() => fromIteratorUnsafe(body.apply(this, arguments)));
  } : function(...args2) {
    let effect = suspend(() => fromIteratorUnsafe(body.apply(this, args2)));
    for (let i = 0;i < pipeables.length; i++) {
      effect = pipeables[i](effect, ...args2);
    }
    return effect;
  };
  return defineFunctionLength(body.length, fn);
};
var defineFunctionLength = (length, fn) => Object.defineProperty(fn, "length", {
  value: length,
  configurable: true
});
var fnStackCleaner = /* @__PURE__ */ makeStackCleaner(2);
var fn = function() {
  const nameFirst = typeof arguments[0] === "string";
  const curried = nameFirst || arguments.length === 1 && typeof arguments[0] === "object";
  const name = nameFirst ? arguments[0] : "Effect.fn";
  const options = nameFirst ? arguments[1] : curried ? arguments[0] : undefined;
  const prevLimit = getStackTraceLimit();
  let defError;
  if (prevLimit !== 0) {
    setStackTraceLimit(2);
    defError = new globalThis.Error;
    setStackTraceLimit(prevLimit);
  }
  if (curried) {
    return (body, ...pipeables) => makeFn(name, body, defError, pipeables, nameFirst, options);
  }
  return makeFn(name, arguments[0], defError, Array.prototype.slice.call(arguments, 1), nameFirst, options);
};
var makeFn = (name, bodyOrOptions, defError, pipeables, addSpan, options) => {
  const body = fnBody(bodyOrOptions, pipeables);
  const definitionName = `${name} (definition)`;
  const definitionStack = defError ? fnStackCleaner(() => defError.stack) : constUndefined;
  const definitionFrame = (prev) => ({
    name: definitionName,
    stack: definitionStack,
    parent: prev
  });
  const makeCallFrame = (callError) => (prev) => ({
    name,
    stack: callError ? fnStackCleaner(() => callError.stack) : constUndefined,
    parent: definitionFrame(prev)
  });
  const captureCallSite = options?.captureStackTrace !== false;
  return defineFunctionLength(body.length, function(...args2) {
    let result = suspend(() => {
      const iter = body.apply(this, args2);
      return isEffect(iter) ? iter : fromIteratorUnsafe(iter);
    });
    for (let i = 0;i < pipeables.length; i++) {
      result = pipeables[i](result, ...args2);
    }
    if (!isEffect(result)) {
      return result;
    }
    let frame = definitionFrame;
    if (captureCallSite) {
      const prevLimit = getStackTraceLimit();
      let callError;
      if (prevLimit !== 0) {
        setStackTraceLimit(2);
        callError = new globalThis.Error;
        setStackTraceLimit(prevLimit);
      }
      frame = makeCallFrame(callError);
    }
    return addSpan ? withSpanAndFrame(result, name, options, frame) : updateService(result, CurrentStackFrame, frame);
  });
};
var fnUntracedEager = (bodyOrOptions, ...pipeables) => {
  const body = fnBody(bodyOrOptions, pipeables);
  return defineFunctionLength(body.length, pipeables.length === 0 ? function() {
    return fromIteratorEagerUnsafe(() => body.apply(this, arguments));
  } : function(...args2) {
    let effect = fromIteratorEagerUnsafe(() => body.apply(this, args2));
    for (const pipeable of pipeables) {
      effect = pipeable(effect, ...args2);
    }
    return effect;
  });
};
var fromIteratorEagerUnsafe = (evaluate2) => {
  try {
    const iterator = evaluate2();
    let value = undefined;
    while (true) {
      const state = iterator.next(value);
      if (state.done) {
        return succeed3(state.value);
      }
      const primitive = state.value;
      if (primitive && primitive._tag === "Success") {
        value = primitive.value;
        continue;
      } else if (primitive && primitive._tag === "Failure") {
        return state.value;
      } else {
        let isFirstExecution = true;
        return suspend(() => {
          if (isFirstExecution) {
            isFirstExecution = false;
            return flatMap(state.value, (value2) => fromIteratorUnsafe(iterator, value2));
          } else {
            return suspend(() => fromIteratorUnsafe(evaluate2()));
          }
        });
      }
    }
  } catch (error) {
    return die(error);
  }
};
var fromIteratorUnsafe = /* @__PURE__ */ function() {
  const Proto2 = /* @__PURE__ */ makePrimitiveProto({
    op: "Iterator",
    [contA](value, fiber2) {
      const iter = this.iterator;
      while (true) {
        const state = iter.next(value);
        if (state.done)
          return fiber2.succeedWith(state.value);
        if (!effectIsExit(state.value)) {
          fiber2._stack.push(this);
          return state.value;
        } else if (state.value._tag === "Failure") {
          return state.value;
        }
        value = state.value.value;
      }
    },
    [evaluate](fiber2) {
      return this[contA](this.initial, fiber2);
    }
  });
  const IteratorImpl = function(iterator, initial) {
    this.iterator = iterator;
    this.initial = initial;
  };
  IteratorImpl.prototype = Proto2;
  return function(iterator, initial) {
    return new IteratorImpl(iterator, initial);
  };
}();
var as = /* @__PURE__ */ dual(2, (self, value) => new ContImpl(self, returnPayload, succeed3(value)));
var evaluateCont = function(fiber2) {
  fiber2._stack.push(this);
  return this[args];
};
var OnSuccessProto = /* @__PURE__ */ makePrimitiveProto({
  op: "OnSuccess",
  [evaluate]: evaluateCont
});
var ContImpl = function(self, cont, payload) {
  this[args] = self;
  this[contA] = cont;
  this.payload = payload;
};
ContImpl.prototype = OnSuccessProto;
var returnPayload = function() {
  return this.payload;
};
var succeedPayload = function(_value, fiber2) {
  return fiber2.succeedWith(this.payload);
};
var continuationMarksStack = /* @__PURE__ */ (() => {
  const limit = /* @__PURE__ */ getStackTraceLimit();
  if (limit === 0)
    return false;
  const marker = "~effect/Effect/stackProbe";
  const probe = {
    [marker]: function stackProbe() {
      return new Error;
    }
  };
  setStackTraceLimit(1);
  const error = /* @__PURE__ */ probe[marker]();
  setStackTraceLimit(limit);
  return error.stack?.includes("[as " + marker + "]") === true;
})();
var mapCont = function(value, fiber2) {
  const f = this.payload;
  return fiber2.succeedWith(continuationMarksStack ? f(value) : internalCall(() => f(value)));
};
var andThenCont = function(value) {
  const f = this.payload;
  return f(value);
};
var tapCont = function(value) {
  const f = this.payload;
  return new ContImpl(f(value), succeedPayload, value);
};
var tapEffectCont = function(value) {
  return new ContImpl(this.payload, succeedPayload, value);
};
var asSome = (self) => map3(self, some2);
var flip = (self) => matchEffect(self, {
  onFailure: succeed3,
  onSuccess: fail3
});
var andThen = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, isEffect(f) ? returnPayload : andThenCont, f));
var tap = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, isEffect(f) ? tapEffectCont : tapCont, f));
var asVoid = (self) => new ContImpl(self, returnPayload, exitVoid);
var sandbox = (self) => catchCauseUnary(self, fail3);
var raceAll = (all, options) => withFiber((parent) => {
  const fibers = new Set;
  onExitUnsafe(parent, () => fibers.size === 0 ? undefined : fiberInterruptAll(fibers));
  return callbackNoSignal((resume) => {
    const effects = fromIterable(all);
    const len = effects.length;
    let doneCount = 0;
    let done2 = false;
    const failures = [];
    const onExit = (exit, fiber2, i) => {
      doneCount++;
      if (exit._tag === "Failure") {
        failures.push(...exit.cause.reasons);
        if (doneCount >= len) {
          resume(failCause(causeElectDefects(causeFromReasons(failures))));
        }
        return;
      }
      const isWinner = !done2;
      done2 = true;
      resume(exit);
      if (isWinner) {
        interruptRaceLosers(fibers, parent);
        options?.onWinner?.({
          fiber: fiber2,
          index: i,
          parentFiber: parent
        });
      }
    };
    for (let i = 0;i < len; i++) {
      const fiber2 = new FiberImpl(parent.context);
      fibers.add(fiber2);
      fiber2.addObserver((exit) => {
        fibers.delete(fiber2);
        onExit(exit, fiber2, i);
      });
      if (done2)
        fiber2.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
      else
        fiber2.evaluate(effects[i]);
      if (done2)
        break;
    }
  }, fibers);
});
var raceAllFirst = (all, options) => withFiber((parent) => {
  const fibers = new Set;
  onExitUnsafe(parent, () => fibers.size === 0 ? undefined : fiberInterruptAll(fibers));
  return callbackNoSignal((resume) => {
    let done2 = false;
    let i = 0;
    for (const effect of all) {
      if (done2)
        break;
      const index = i++;
      const fiber2 = new FiberImpl(parent.context);
      fibers.add(fiber2);
      fiber2.addObserver((exit) => {
        fibers.delete(fiber2);
        const isWinner = !done2;
        done2 = true;
        resume(exit);
        if (isWinner) {
          interruptRaceLosers(fibers, parent);
          options?.onWinner?.({
            fiber: fiber2,
            index,
            parentFiber: parent
          });
        }
      });
      if (done2)
        fiber2.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
      else
        fiber2.evaluate(effect);
      if (done2)
        break;
    }
  }, fibers);
});
var interruptRaceLosers = (fibers, parent) => {
  const annotations = fiberStackAnnotations(parent);
  for (const fiber2 of fibers) {
    fiber2.interruptUnsafe(parent.id, annotations);
  }
};
var race = /* @__PURE__ */ dual((args2) => isEffect(args2[1]), (self, that, options) => raceAll([self, that], options));
var raceFirst = /* @__PURE__ */ dual((args2) => isEffect(args2[1]), (self, that, options) => raceAllFirst([self, that], options));
var flatMap = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, andThenCont, f));
var matchCauseEffectEager = /* @__PURE__ */ dual(2, (self, options) => {
  if (effectIsExit(self)) {
    return self._tag === "Success" ? options.onSuccess(self.value) : options.onFailure(self.cause);
  }
  return matchCauseEffect(self, options);
});
var effectIsExit = (effect) => effect[ExitTypeId] !== undefined;
var flatMapEager = /* @__PURE__ */ dual(2, (self, f) => {
  if (effectIsExit(self)) {
    return self._tag === "Success" ? f(self.value) : self;
  }
  return flatMap(self, f);
});
var flatten2 = (self) => flatMap(self, identity);
var map3 = /* @__PURE__ */ dual(2, (self, f) => new ContImpl(self, mapCont, f));
var mapEager = /* @__PURE__ */ dual(2, (self, f) => effectIsExit(self) ? exitMap(self, f) : map3(self, f));
var mapErrorEager = /* @__PURE__ */ dual(2, (self, f) => effectIsExit(self) ? exitMapError(self, f) : mapError2(self, f));
var mapBothEager = /* @__PURE__ */ dual(2, (self, options) => effectIsExit(self) ? exitMapBoth(self, options) : mapBoth(self, options));
var catchEager = /* @__PURE__ */ dual(2, (self, f) => {
  if (effectIsExit(self)) {
    if (self._tag === "Success")
      return self;
    const error = findRecoverableError(self.cause);
    if (isFailure2(error))
      return exitFailCause(error.failure);
    return f(error.success);
  }
  return catch_(self, f);
});
var exitInterrupt = (fiberId2) => exitFailCause(causeInterrupt(fiberId2));
var exitIsSuccess = (self) => self._tag === "Success";
var exitFilterSuccess = (self) => self._tag === "Success" ? succeed2(self) : fail2(self);
var exitFilterValue = (self) => self._tag === "Success" ? succeed2(self.value) : fail2(self);
var exitIsFailure = (self) => self._tag === "Failure";
var exitFilterFailure = (self) => self._tag === "Failure" ? succeed2(self) : fail2(self);
var exitFilterCause = (self) => self._tag === "Failure" ? succeed2(self.cause) : fail2(self);
var exitFindError = /* @__PURE__ */ composePassthrough(exitFilterCause, findError);
var exitFindDefect = /* @__PURE__ */ composePassthrough(exitFilterCause, findDefect);
var exitHasInterrupts = (self) => self._tag === "Failure" && hasInterrupts(self.cause);
var exitHasDies = (self) => self._tag === "Failure" && hasDies(self.cause);
var exitHasFails = (self) => self._tag === "Failure" && hasFails(self.cause);
var exitVoid = /* @__PURE__ */ exitSucceed(undefined);
var exitMap = /* @__PURE__ */ dual(2, (self, f) => self._tag === "Success" ? exitSucceed(f(self.value)) : self);
var exitMapError = /* @__PURE__ */ dual(2, (self, f) => {
  if (self._tag === "Success")
    return self;
  return exitFailCause(causeMap(self.cause, f));
});
var exitMapBoth = /* @__PURE__ */ dual(2, (self, options) => {
  if (self._tag === "Success")
    return exitSucceed(options.onSuccess(self.value));
  return exitFailCause(causeMap(self.cause, options.onFailure));
});
var exitAs = /* @__PURE__ */ dual(2, (self, b) => exitIsSuccess(self) ? exitSucceed(b) : self);
var exitMatch = /* @__PURE__ */ dual(2, (self, options) => exitIsSuccess(self) ? options.onSuccess(self.value) : options.onFailure(self.cause));
var exitAsVoid = /* @__PURE__ */ exitAs(undefined);
var exitAsVoidAll = (exits) => {
  const failures = [];
  for (const exit of exits) {
    if (exit._tag === "Failure") {
      failures.push(...exit.cause.reasons);
    }
  }
  return failures.length === 0 ? exitVoid : exitFailCause(causeFromReasons(failures));
};
var exitGetSuccess = (self) => exitIsSuccess(self) ? some2(self.value) : none2();
var exitGetCause = (self) => exitIsFailure(self) ? some2(self.cause) : none2();
var exitFindErrorOption = (self) => {
  const error = exitFindError(self);
  return isFailure2(error) ? none2() : some2(error.success);
};
var service = (service2) => service2;
var serviceOption = (service2) => withFiber((fiber2) => succeed3(getOption(fiber2.context, service2)));
var serviceOptional = (service2) => withFiber((fiber2) => fromOption2(getOption(fiber2.context, service2)));
var updateContext = /* @__PURE__ */ dual(2, (self, f) => withFiber((fiber2) => {
  const prevContext = fiber2.context;
  const nextContext = f(prevContext);
  if (prevContext === nextContext)
    return self;
  fiber2.setContext(nextContext);
  onExitUnsafe(fiber2, () => {
    fiber2.setContext(prevContext);
    return;
  });
  return self;
}));
var updateService = /* @__PURE__ */ dual(3, (self, service2, f) => updateContext(self, (s) => {
  const prev = getUnsafe(s, service2);
  const next = f(prev);
  if (prev === next)
    return s;
  return add(s, service2, next);
}));
var updateServiceScoped = (service2, update, options) => uninterruptible(withFiber((fiber2) => {
  const original = getUnsafe(fiber2.context, service2);
  const updated = update(original);
  fiber2.setContext(add(fiber2.context, service2, updated));
  return scopeAddFinalizerExit(getUnsafe(fiber2.context, scopeTag), (_) => {
    const currentOption = getOption(fiber2.context, service2);
    if (isNone2(currentOption))
      return void_;
    const current = currentOption.value;
    let next;
    if (options?.reset === undefined) {
      if (current !== updated)
        return void_;
      next = original;
    } else {
      next = options.reset(original, updated, current);
    }
    fiber2.setContext(add(fiber2.context, service2, next));
    return void_;
  });
}));
var context = () => getContext;
var getContext = /* @__PURE__ */ withFiber((fiber2) => succeed3(fiber2.context));
var contextWith = (f) => withFiber((fiber2) => f(fiber2.context));
var setContext = /* @__PURE__ */ dual(2, (self, context2) => updateContext(self, constant(context2)));
var provideContext = /* @__PURE__ */ dual(2, (self, context2) => {
  if (effectIsExit(self))
    return self;
  return updateContext(self, merge(context2));
});
var provideService = function(first, second, third) {
  switch (arguments.length) {
    case 1:
      return dual(2, (self, implementation) => provideServiceImpl(self, first, implementation));
    case 2:
      return (self) => provideServiceImpl(self, first, second);
  }
  return provideServiceImpl(first, second, third);
};
var provideServiceImpl = (self, service2, implementation) => updateContext(self, add(service2, implementation));
var provideServiceEffect = /* @__PURE__ */ dual(3, (self, service2, acquire) => flatMap(acquire, (implementation) => provideServiceImpl(self, service2, implementation)));
var zip = /* @__PURE__ */ dual((args2) => isEffect(args2[1]), (self, that, options) => zipWith(self, that, (a, a2) => [a, a2], options));
var zipWith = /* @__PURE__ */ dual((args2) => isEffect(args2[1]), (self, that, f, options) => options?.concurrent ? map3(all([self, that], {
  concurrency: 2
}), ([a, a2]) => f(a, a2)) : flatMap(self, (a) => map3(that, (a2) => f(a, a2))));
var filterOrFail = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, predicate, orFailWith) => filterOrElse(self, predicate, orFailWith ? (a) => fail3(orFailWith(a)) : () => fail3(new NoSuchElementError)));
var when = /* @__PURE__ */ dual(2, (self, condition) => flatMap(condition, (pass) => pass ? asSome(self) : succeedNone));
var replicate = /* @__PURE__ */ dual(2, (self, n) => Array.from({
  length: n
}, () => self));
var replicateEffect = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, n, options) => all(replicate(self, n), options));
var forever = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, options) => whileLoop({
  while: constTrue,
  body: constant(options?.disableYield ? self : flatMap(self, (_) => yieldNow)),
  step: constVoid
}));
var catchCause = /* @__PURE__ */ dual(2, (self, f) => catchCauseUnary(self, f.length !== 1 ? (cause) => f(cause) : f));
var catchCauseUnary = (self, f) => new OnFailureImpl(self, f);
var OnFailureProto = /* @__PURE__ */ makePrimitiveProto({
  op: "OnFailure",
  [evaluate]: evaluateCont
});
var OnFailureImpl = function(self, f) {
  this[args] = self;
  this[contE] = f;
};
OnFailureImpl.prototype = OnFailureProto;
var catchCauseIf = /* @__PURE__ */ dual(3, (self, predicate, f) => catchCauseUnary(self, (cause) => {
  if (!predicate(cause)) {
    return failCause(cause);
  }
  return f(cause);
}));
var catchCauseFilter = /* @__PURE__ */ dual(3, (self, filter2, f) => catchCauseUnary(self, (cause) => {
  const eb = filter2(cause);
  return isFailure2(eb) ? failCause(eb.failure) : f(eb.success, cause);
}));
var catch_ = /* @__PURE__ */ dual(2, (self, f) => catchCauseFilter(self, findRecoverableError, (e) => f(e)));
var catchNoSuchElement = (self) => matchEffect(self, {
  onFailure: (error) => isNoSuchElementError(error) ? succeedNone : fail3(error),
  onSuccess: succeedSome
});
var catchDefect = /* @__PURE__ */ dual(2, (self, f) => catchCauseFilter(self, findDefect, f));
var tapCause = /* @__PURE__ */ dual(2, (self, f) => catchCauseUnary(self, (cause) => andThen(f(cause), failCause(cause))));
var tapCauseIf = /* @__PURE__ */ dual(3, (self, predicate, f) => catchCauseIf(self, predicate, (cause) => andThen(f(cause), failCause(cause))));
var tapCauseFilter = /* @__PURE__ */ dual(3, (self, filter2, f) => catchCauseUnary(self, (cause) => {
  const result = filter2(cause);
  if (isFailure2(result)) {
    return failCause(cause);
  }
  return andThen(f(result.success, cause), failCause(cause));
}));
var tapError = /* @__PURE__ */ dual(2, (self, f) => tapCauseFilter(self, findError, (e) => f(e)));
var tapErrorTag = /* @__PURE__ */ dual(3, (self, k, f) => {
  const predicate = Array.isArray(k) ? (e) => hasProperty(e, "_tag") && k.includes(e._tag) : isTagged(k);
  return tapError(self, (error) => predicate(error) ? f(error) : void_);
});
var tapDefect = /* @__PURE__ */ dual(2, (self, f) => tapCauseFilter(self, findDefect, (_) => f(_)));
var catchIf = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, predicate, f, orElse) => catchCauseUnary(self, (cause) => {
  const error = findRecoverableError(cause);
  if (isFailure2(error))
    return failCause(error.failure);
  if (!predicate(error.success)) {
    return orElse ? orElse(error.success) : failCause(cause);
  }
  return f(error.success);
}));
var catchFilter = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, filter2, f, orElse) => catchCauseUnary(self, (cause) => {
  const error = findRecoverableError(cause);
  if (isFailure2(error))
    return failCause(error.failure);
  const result = filter2(error.success);
  if (isFailure2(result)) {
    return orElse ? orElse(result.failure) : failCause(cause);
  }
  return f(result.success);
}));
var catchTag = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, k, f, orElse) => {
  const pred = Array.isArray(k) ? (e) => hasProperty(e, "_tag") && k.includes(e._tag) : isTagged(k);
  return catchIf(self, pred, f, orElse);
});
var catchTags = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, cases, orElse) => {
  let keys;
  return catchFilter(self, (e) => {
    keys ??= Object.keys(cases);
    return hasProperty(e, "_tag") && isString(e["_tag"]) && keys.includes(e["_tag"]) ? succeed2(e) : fail2(e);
  }, (e) => cases[e["_tag"]](e), orElse);
});
var catchReason = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, errorTag, reasonTag, f, orElse) => catchIf(self, (e) => isTagged(e, errorTag) && hasProperty(e, "reason") && (orElse !== undefined || isTagged(e.reason, reasonTag)), (e) => {
  const reason = e.reason;
  if (isTagged(reason, reasonTag))
    return f(reason, e);
  return orElse ? orElse(reason, e) : fail3(e);
}));
var catchReasons = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, errorTag, cases, orElse) => {
  let keys;
  return catchIf(self, (e) => isTagged(e, errorTag) && hasProperty(e, "reason") && hasProperty(e.reason, "_tag") && isString(e.reason._tag) && (orElse !== undefined || (keys ??= Object.keys(cases)).includes(e.reason._tag)), (e) => {
    const reason = e.reason;
    keys ??= Object.keys(cases);
    if (keys.includes(reason._tag)) {
      return cases[reason._tag](reason, e);
    }
    return orElse ? orElse(reason, e) : fail3(e);
  });
});
var unwrapReason = /* @__PURE__ */ dual(2, (self, errorTag) => catchFilter(self, (e) => {
  if (isTagged(e, errorTag) && hasProperty(e, "reason")) {
    return succeed2(e.reason);
  }
  return fail2(e);
}, fail3));
var mapError2 = /* @__PURE__ */ dual(2, (self, f) => catchCauseUnary(self, (cause) => failCause(causeMap(cause, f))));
var mapBoth = /* @__PURE__ */ dual(2, (self, options) => matchCauseEffect(self, {
  onFailure: (cause) => failCause(causeMap(cause, options.onFailure)),
  onSuccess: (a) => sync(() => options.onSuccess(a))
}));
var orDie = (self) => catch_(self, die);
var orElseSucceed = /* @__PURE__ */ dual(2, (self, f) => catch_(self, (error) => sync(() => f(error))));
var firstSuccessOf = (effects) => suspend(() => {
  const iterator = effects[Symbol.iterator]();
  let state = iterator.next();
  if (state.done) {
    return die(new Error("Received an empty collection of effects"));
  }
  function loop(current) {
    const next = iterator.next();
    if (next.done)
      return current.value;
    return catch_(current.value, (_) => loop(next));
  }
  return loop(state);
});
var eventually = (self) => catch_(self, (_) => flatMap(yieldNow, () => eventually(self)));
var ignoreCauseLogger = (log) => log === "Unhandled" ? (...message) => withFiber((fiber2) => {
  const level = fiber2.getRef(UnhandledLogLevel);
  return level === undefined ? void_ : logWithLevel(level)(...message);
}) : logWithLevel(log === true ? undefined : log);
var ignore = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, options) => {
  if (!options?.log) {
    return matchEffect(self, {
      onFailure: (_) => void_,
      onSuccess: (_) => void_
    });
  }
  const logEffect = ignoreCauseLogger(options.log);
  return matchCauseEffect(self, {
    onFailure(cause) {
      const error = findRecoverableError(cause);
      return isFailure2(error) ? failCause(error.failure) : options.message === undefined ? logEffect(cause) : logEffect(options.message, cause);
    },
    onSuccess: (_) => void_
  });
});
var ignoreCause = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, options) => {
  if (!options?.log) {
    return matchCauseEffect(self, {
      onFailure: (_) => void_,
      onSuccess: (_) => void_
    });
  }
  const logEffect = ignoreCauseLogger(options.log);
  return matchCauseEffect(self, {
    onFailure: (cause) => options.message === undefined ? logEffect(cause) : logEffect(options.message, cause),
    onSuccess: (_) => void_
  });
});
var option = (self) => match3(self, {
  onFailure: none2,
  onSuccess: some2
});
var result = (self) => matchEager(self, {
  onFailure: fail2,
  onSuccess: succeed2
});
var matchCauseEffect = /* @__PURE__ */ dual(2, (self, options) => new OnSuccessAndFailureImpl(self, options.onSuccess.length !== 1 ? (a) => options.onSuccess(a) : options.onSuccess, options.onFailure.length !== 1 ? (cause) => options.onFailure(cause) : options.onFailure));
var OnSuccessAndFailureProto = /* @__PURE__ */ makePrimitiveProto({
  op: "OnSuccessAndFailure",
  [evaluate]: evaluateCont
});
var OnSuccessAndFailureImpl = function(self, onSuccess, onFailure) {
  this[args] = self;
  this[contA] = onSuccess;
  this[contE] = onFailure;
};
OnSuccessAndFailureImpl.prototype = OnSuccessAndFailureProto;
var matchSuccess = function(value, fiber2) {
  const handlers = this.payload;
  return fiber2.succeedWith(continuationMarksStack ? handlers.onSuccess(value) : internalCall(() => handlers.onSuccess(value)));
};
var makeMatch = (op, onFailure) => {
  const Proto2 = makePrimitiveProto({
    op,
    [evaluate]: evaluateCont,
    [contA]: matchSuccess,
    [contE]: onFailure
  });
  const MatchImpl = function(self, handlers) {
    this[args] = self;
    this.payload = handlers;
  };
  MatchImpl.prototype = Proto2;
  return MatchImpl;
};
var MatchImpl = /* @__PURE__ */ makeMatch("Match", function(cause, fiber2) {
  const error = findRecoverableError(cause);
  if (isFailure2(error))
    return failCause(error.failure);
  const handlers = this.payload;
  return fiber2.succeedWith(continuationMarksStack ? handlers.onFailure(error.success) : internalCall(() => handlers.onFailure(error.success)));
});
var MatchCauseImpl = /* @__PURE__ */ makeMatch("MatchCause", function(cause, fiber2) {
  const handlers = this.payload;
  return fiber2.succeedWith(continuationMarksStack ? handlers.onFailure(cause) : internalCall(() => handlers.onFailure(cause)));
});
var matchCause = /* @__PURE__ */ dual(2, (self, options) => new MatchCauseImpl(self, options));
var matchEffect = /* @__PURE__ */ dual(2, (self, options) => matchCauseEffect(self, {
  onFailure: (cause) => {
    const error = findRecoverableError(cause);
    return isFailure2(error) ? failCause(error.failure) : options.onFailure(error.success);
  },
  onSuccess: options.onSuccess
}));
var match3 = /* @__PURE__ */ dual(2, (self, options) => new MatchImpl(self, options));
var matchEager = /* @__PURE__ */ dual(2, (self, options) => {
  if (effectIsExit(self)) {
    if (self._tag === "Success")
      return exitSucceed(options.onSuccess(self.value));
    const error = findRecoverableError(self.cause);
    if (isFailure2(error))
      return exitFailCause(error.failure);
    return exitSucceed(options.onFailure(error.success));
  }
  return match3(self, options);
});
var matchCauseEager = /* @__PURE__ */ dual(2, (self, options) => {
  if (effectIsExit(self)) {
    if (self._tag === "Success")
      return exitSucceed(options.onSuccess(self.value));
    return exitSucceed(options.onFailure(self.cause));
  }
  return matchCause(self, options);
});
var exit = (self) => effectIsExit(self) ? exitSucceed(self) : exitPrimitive(self);
var exitPrimitive = /* @__PURE__ */ makePrimitive({
  op: "Exit",
  [evaluate](fiber2) {
    fiber2._stack.push(this);
    return this[args];
  },
  [contA](value, fiber2, exit2) {
    return fiber2.succeedWith(exit2 ?? exitSucceed(value));
  },
  [contE](cause, fiber2, exit2) {
    return fiber2.succeedWith(exit2 ?? exitFailCause(cause));
  }
});
var isFailure3 = /* @__PURE__ */ matchEager({
  onFailure: () => true,
  onSuccess: () => false
});
var isSuccess3 = /* @__PURE__ */ matchEager({
  onFailure: () => false,
  onSuccess: () => true
});
var delay = /* @__PURE__ */ dual(2, (self, duration) => andThen(sleep(duration), self));
var timeoutOrElse = /* @__PURE__ */ dual(2, (self, options) => flatMap(timeoutOption(self, options.duration), (option2) => isNone2(option2) ? options.orElse() : succeed3(option2.value)));
var timeoutErrorFromDuration = (duration) => new TimeoutError(`Operation timed out after '${format2(duration)}'`);
var timeout = /* @__PURE__ */ dual(2, (self, duration) => {
  const decoded = fromInputUnsafe(duration);
  return timeoutOrElse(self, {
    duration: decoded,
    orElse: () => fail3(timeoutErrorFromDuration(decoded))
  });
});
var timeoutOption = /* @__PURE__ */ dual(2, (self, duration) => raceFirst(asSome(self), as(sleep(duration), none2())));
var timed = (self) => clockWith((clock) => {
  const start = clock.monotonicTimeNanosUnsafe();
  return map3(self, (a) => [nanos(clock.monotonicTimeNanosUnsafe() - start), a]);
});
var ScopeTypeId = "~effect/Scope";
var ScopeCloseableTypeId = "~effect/Scope/Closeable";
var scopeTag = /* @__PURE__ */ Service("effect/Scope");
var scopeClose = (self, exit_) => withFiber((fiber2) => {
  fiberEnterUninterruptibleUnsafe(fiber2);
  return scopeCloseUnsafe(self, exit_) ?? void_;
});
var scopeCloseUnsafe = (self, exit_) => {
  const state = self.state;
  if (state._tag === "Closed")
    return;
  self.state = {
    _tag: "Closed",
    exit: exit_
  };
  if (self.parent !== undefined) {
    scopeRemoveFinalizerUnsafe(self.parent, self);
  }
  if (state._tag === "Empty")
    return;
  if (state.finalizer !== undefined) {
    return runFinalizer(state.finalizer, exit_);
  }
  const finalizers = state.finalizers;
  if (finalizers.size === 1) {
    return runFinalizer(finalizers.values().next().value, exit_);
  }
  return scopeCloseFinalizers(self, finalizers, exit_);
};
var runFinalizer = (finalizer, exit_) => {
  try {
    return finalizer(exit_);
  } catch (defect) {
    return exitDie(defect);
  }
};
var combineFinalizerCause = (exit_, finalizer) => exitIsSuccess(exit_) ? finalizer : catchCauseUnary(finalizer, (cause) => failCause(causeElectDefects(causeCombine(exit_.cause, cause))));
var scopeCloseFinalizers = /* @__PURE__ */ fnUntraced(function* (self, finalizers, exit_) {
  let exits = [];
  const fibers = [];
  const arr = Array.from(finalizers);
  const parent = getCurrentFiber();
  for (let i = arr.length - 1;i >= 0; i--) {
    const [key, finalizer] = arr[i];
    if (self.strategy === "sequential") {
      exits.push(yield* exit(runFinalizer(finalizer, exit_)));
    } else if (key !== parent) {
      fibers.push(forkUnsafe(parent, runFinalizer(finalizer, exit_), true, true, "inherit"));
    }
  }
  if (fibers.length > 0) {
    exits = yield* fiberAwaitAll(fibers);
  }
  return yield* exitAsVoidAll(exits);
});
var scopeForkUnsafe = (scope, finalizerStrategy) => {
  const child = makeScope(finalizerStrategy, scope);
  if (scope.state._tag === "Closed") {
    child.state = scope.state;
    return child;
  }
  scopeAddFinalizerUnsafe(scope, child, (exit2) => scopeClose(child, exit2));
  return child;
};
var scopeAddFinalizerExit = (scope, finalizer) => {
  return suspend(() => {
    if (scope.state._tag === "Closed") {
      return finalizer(scope.state.exit);
    }
    scopeAddFinalizerUnsafe(scope, {}, finalizer);
    return void_;
  });
};
var scopeAddFinalizerUnsafe = (scope, key, finalizer) => {
  if (scope.state._tag === "Empty") {
    scope.state = {
      _tag: "Open",
      finalizerKey: key,
      finalizer,
      finalizers: undefined
    };
  } else if (scope.state._tag === "Open") {
    const state = scope.state;
    if (state.finalizer !== undefined) {
      state.finalizers = new Map([[state.finalizerKey, state.finalizer]]);
      state.finalizerKey = undefined;
      state.finalizer = undefined;
      state.finalizers.set(key, finalizer);
    } else {
      state.finalizers.set(key, finalizer);
    }
  }
};
var scopeRemoveFinalizerUnsafe = (scope, key) => {
  if (scope.state._tag !== "Open")
    return;
  const state = scope.state;
  if (state.finalizerKey === key) {
    scope.state = constScopeEmpty;
  } else if (state.finalizers !== undefined) {
    state.finalizers.delete(key);
    if (state.finalizers.size === 0) {
      scope.state = constScopeEmpty;
    }
  }
};
var scopeMakeUnsafe = (finalizerStrategy) => makeScope(finalizerStrategy, undefined);
var makeScope = (finalizerStrategy = "sequential", parent) => ({
  [ScopeCloseableTypeId]: ScopeCloseableTypeId,
  [ScopeTypeId]: ScopeTypeId,
  strategy: finalizerStrategy,
  parent,
  state: constScopeEmpty
});
var constScopeEmpty = {
  _tag: "Empty"
};
var scope = scopeTag;
var provideScope = /* @__PURE__ */ provideService(scopeTag);
var scoped = (self) => withFiber((fiber2) => {
  const prev = fiber2.context;
  const scope2 = scopeMakeUnsafe();
  fiber2.setContext(add(fiber2.context, scopeTag, scope2));
  onExitUnsafe(fiber2, (exit2) => {
    fiber2.setContext(prev);
    return scopeCloseUnsafe(scope2, exit2);
  });
  return self;
});
var scopedWith = (f) => suspend(() => {
  const scope2 = scopeMakeUnsafe();
  return onExit(f(scope2), (exit2) => suspend(() => scopeCloseUnsafe(scope2, exit2) ?? void_));
});
var acquireRelease = (acquire, release, options) => contextWith((context2) => uninterruptibleMask((restore) => flatMap(scope, (scope2) => tap(options?.interruptible ? restore(acquire) : acquire, (a) => scopeAddFinalizerExit(scope2, (exit2) => provideContext(release(a, exit2), context2))))));
var addFinalizer = (finalizer) => flatMap(scope, (scope2) => contextWith((context2) => scopeAddFinalizerExit(scope2, (exit2) => provideContext(finalizer(exit2), context2))));
var OnExitImpl = /* @__PURE__ */ function() {
  const Proto2 = /* @__PURE__ */ makePrimitiveProto({
    op: "OnExit",
    [evaluate](fiber2) {
      fiber2._stack.push(this);
      return this.effect;
    },
    [contAll](fiber2) {
      if (fiber2.interruptible && this.interruptible !== true) {
        fiber2._stack.push(setInterruptibleTrue);
        fiber2.interruptible = false;
      }
    },
    [contA](value, _, exit2) {
      exit2 ??= exitSucceed(value);
      let eff;
      try {
        eff = this.onExit(exit2);
      } catch (defect) {
        eff = exitDie(defect);
      }
      return eff ? new ContImpl(eff, returnPayload, exit2) : exit2;
    },
    [contE](cause, _, exit2) {
      exit2 ??= exitFailCause(cause);
      let eff;
      try {
        eff = this.onExit(exit2);
      } catch (defect) {
        eff = exitDie(defect);
      }
      return eff ? new ContImpl(combineFinalizerCause(exit2, eff), returnPayload, exit2) : exit2;
    }
  });
  const OnExitImpl2 = function(effect, onExit, interruptible) {
    this.effect = effect;
    this.onExit = onExit;
    this.interruptible = interruptible;
  };
  OnExitImpl2.prototype = Proto2;
  return OnExitImpl2;
}();
var onExitPrimitive = (effect, onExit, interruptible) => new OnExitImpl(effect, onExit, interruptible);
var onExitUnsafe = (fiber2, f) => {
  fiber2._stack.push(new OnExitImpl(undefined, f, undefined));
};
var onExit = /* @__PURE__ */ dual(2, onExitPrimitive);
var ensuring = /* @__PURE__ */ dual(2, (self, finalizer) => onExit(self, (_) => finalizer));
var onExitIf = /* @__PURE__ */ dual(3, (self, predicate, f) => onExit(self, (exit2) => {
  if (!predicate(exit2)) {
    return void_;
  }
  return f(exit2);
}));
var onExitFilter = /* @__PURE__ */ dual(3, (self, filter2, f) => onExit(self, (exit2) => {
  const b = filter2(exit2);
  return isFailure2(b) ? void_ : f(b.success, exit2);
}));
var onError = /* @__PURE__ */ dual(2, (self, f) => onExitFilter(self, exitFilterCause, f));
var onErrorIf = /* @__PURE__ */ dual(3, (self, predicate, f) => onExitIf(self, (exit2) => {
  if (exit2._tag !== "Failure") {
    return false;
  }
  return predicate(exit2.cause);
}, (exit2) => f(exit2.cause)));
var onErrorFilter = /* @__PURE__ */ dual(3, (self, filter2, f) => onExit(self, (exit2) => {
  if (exit2._tag !== "Failure") {
    return void_;
  }
  const result2 = filter2(exit2.cause);
  return isFailure2(result2) ? void_ : f(result2.success, exit2.cause);
}));
var onInterrupt = /* @__PURE__ */ dual(2, (self, finalizer) => onErrorFilter(causeFilterInterruptors, finalizer)(self));
var acquireUseRelease = (acquire, use, release) => uninterruptibleMask((restore) => flatMap(acquire, (a) => onExitPrimitive(suspend(() => restore(use(a))), (exit2) => release(a, exit2), true)));
var acquireDisposable = (acquire) => acquireRelease(acquire, (resource) => hasProperty(resource, Symbol.asyncDispose) ? promise(() => resource[Symbol.asyncDispose]()) : sync(() => resource[Symbol.dispose]()));
var cachedInvalidateWithTTL = /* @__PURE__ */ dual(2, (self, ttl) => sync(() => makeCachedUnsafe(self, typeof ttl === "function" ? (exit2) => toMillis(fromInputUnsafe(ttl(exit2))) : constant(toMillis(fromInputUnsafe(ttl))))));
var infiniteTTL = /* @__PURE__ */ constant(Infinity);
var makeCachedUnsafe = (self, ttlMillis) => {
  let expiresAt = 0;
  let exit2;
  let current;
  const join = (fiber2, run) => {
    run.awaiters++;
    onExitUnsafe(fiber2, () => {
      if (--run.awaiters > 0 || run.done)
        return;
      if (current === run)
        current = undefined;
      return fiberInterrupt(run.fiber);
    });
    return fiberJoin(run.fiber);
  };
  return [withFiber((fiber2) => {
    if (current !== undefined) {
      return fiber2 === current.fiber ? fiberJoin(current.fiber) : join(fiber2, current);
    }
    if (exit2 !== undefined && (expiresAt === Infinity || fiber2.getRef(ClockRef).currentTimeMillisUnsafe() < expiresAt)) {
      return exit2;
    }
    exit2 = undefined;
    const clock = fiber2.getRef(ClockRef);
    const run = {
      fiber: new FiberImpl(fiber2.context, true, fiber2),
      awaiters: 0,
      done: false
    };
    current = run;
    const joined = join(fiber2, run);
    run.fiber.evaluate(onExitPrimitive(self, (exit_) => {
      run.done = true;
      if (current !== run)
        return;
      current = undefined;
      if (exitHasInterrupts(exit_))
        return;
      const duration = ttlMillis(exit_);
      expiresAt = duration === Infinity ? Infinity : clock.currentTimeMillisUnsafe() + duration;
      exit2 = exit_;
    }));
    return run.fiber._exit ?? joined;
  }), sync(() => {
    current = undefined;
    exit2 = undefined;
  })];
};
var cachedWithTTL = /* @__PURE__ */ dual(2, (self, timeToLive) => map3(cachedInvalidateWithTTL(self, timeToLive), (tuple) => tuple[0]));
var cached = (self) => sync(() => makeCachedUnsafe(self, infiniteTTL)[0]);
var interrupt = /* @__PURE__ */ withFiber((fiber2) => failCause(causeInterrupt(fiber2.id)));
var uninterruptible = (self) => withFiber((fiber2) => {
  if (!fiber2.interruptible)
    return self;
  fiber2.interruptible = false;
  fiber2._stack.push(setInterruptibleTrue);
  return self;
});
var setInterruptible = /* @__PURE__ */ makePrimitive({
  op: "SetInterruptible",
  [contAll](fiber2) {
    fiber2.interruptible = this[args];
    if (fiber2._interruptedCause && fiber2.interruptible) {
      return () => failCause(fiber2._interruptedCause);
    }
  }
});
var setInterruptibleTrue = /* @__PURE__ */ setInterruptible(true);
var setInterruptibleFalse = /* @__PURE__ */ setInterruptible(false);
var setFiberInterruptible = (fiber2) => {
  fiber2.interruptible = true;
  fiber2._stack.push(setInterruptibleFalse);
  if (fiber2._interruptedCause)
    return failCause(fiber2._interruptedCause);
};
var fiberEnterUninterruptibleUnsafe = (fiber2) => {
  const impl = fiber2;
  if (!impl.interruptible)
    return;
  impl.interruptible = false;
  impl._stack.push(setInterruptibleTrue);
};
var interruptible = (self) => withFiber((fiber2) => {
  if (fiber2.interruptible)
    return self;
  return setFiberInterruptible(fiber2) ?? self;
});
var uninterruptibleMask = (f) => withFiber((fiber2) => {
  if (!fiber2.interruptible)
    return f(identity);
  fiber2.interruptible = false;
  fiber2._stack.push(setInterruptibleTrue);
  return f(interruptible);
});
var interruptibleMask = (f) => withFiber((fiber2) => {
  if (fiber2.interruptible)
    return f(identity);
  const interrupted = setFiberInterruptible(fiber2);
  const effect = f(uninterruptible);
  return interrupted ?? effect;
});
var abortSignal = /* @__PURE__ */ map3(/* @__PURE__ */ acquireRelease(/* @__PURE__ */ sync(() => new AbortController), (controller) => sync(() => controller.abort())), (_) => _.signal);
var all = (arg, options) => {
  if (isIterable(arg)) {
    return forEach(arg, options?.mode === "result" ? result : identity, options);
  }
  const fields = arg;
  if (options?.discard) {
    const effects = ownEnumerableKeys(fields).map((key) => fields[key]);
    return forEach(effects, options.mode === "result" ? result : identity, options);
  }
  const f = (effect) => options?.mode === "result" ? result(effect) : effect;
  return suspend(() => {
    const keys = ownEnumerableKeys(fields);
    return map3(forEach(keys.map((key) => fields[key]), f, {
      concurrency: options?.concurrency
    }), (values) => {
      const out = {};
      for (let i = 0;i < keys.length; i++) {
        const key = keys[i];
        if (key in out) {
          Object.defineProperty(out, key, {
            value: values[i],
            writable: true,
            enumerable: true,
            configurable: true
          });
        } else {
          out[key] = values[i];
        }
      }
      return out;
    });
  });
};
var partition2 = /* @__PURE__ */ dual((args2) => isIterable(args2[0]) && !isEffect(args2[0]), (elements, f, options) => map3(forEach(elements, (a, i) => result(f(a, i)), options), (results2) => partition(results2, identity)));
var reduce = /* @__PURE__ */ dual(3, (elements, zero2, f) => {
  const arr = fromIterable(elements);
  if (arr.length === 0)
    return sync(zero2);
  return suspend(() => {
    let index = 0;
    let state = zero2();
    return map3(whileLoop({
      while: () => index < arr.length,
      body: () => f(state, arr[index], index),
      step(next) {
        state = next;
        index++;
      }
    }), () => state);
  });
});
var validate = /* @__PURE__ */ dual((args2) => isIterable(args2[0]) && !isEffect(args2[0]), (elements, f, options) => flatMap(partition2(elements, f, {
  concurrency: options?.concurrency
}), ([passes, fails]) => {
  if (isArrayNonEmpty2(fails)) {
    return fail3(fails);
  }
  return options?.discard ? void_ : succeed3(passes);
}));
var findFirst = /* @__PURE__ */ dual((args2) => isIterable(args2[0]) && !isEffect(args2[0]), (elements, predicate) => suspend(() => {
  const iterator = elements[Symbol.iterator]();
  const next = iterator.next();
  if (!next.done) {
    return findFirstLoop(iterator, 0, predicate, next.value);
  }
  return succeed3(none2());
}));
var findFirstLoop = (iterator, index, predicate, value) => flatMap(predicate(value, index), (keep) => {
  if (keep) {
    return succeed3(some2(value));
  }
  const next = iterator.next();
  if (!next.done) {
    return findFirstLoop(iterator, index + 1, predicate, next.value);
  }
  return succeed3(none2());
});
var findFirstFilter = /* @__PURE__ */ dual((args2) => isIterable(args2[0]) && !isEffect(args2[0]), (elements, filter2) => suspend(() => {
  const iterator = elements[Symbol.iterator]();
  const next = iterator.next();
  if (!next.done) {
    return findFirstFilterLoop(iterator, 0, filter2, next.value);
  }
  return succeed3(none2());
}));
var findFirstFilterLoop = (iterator, index, filter2, value) => flatMap(filter2(value, index), (result2) => {
  if (isSuccess2(result2)) {
    return succeed3(some2(result2.success));
  }
  const next = iterator.next();
  if (!next.done) {
    return findFirstFilterLoop(iterator, index + 1, filter2, next.value);
  }
  return succeed3(none2());
});
var whileLoop = /* @__PURE__ */ makePrimitive({
  op: "While",
  [contA](value, fiber2) {
    this[args].step(value);
    if (this[args].while()) {
      fiber2._stack.push(this);
      return this[args].body();
    }
    return exitVoid;
  },
  [evaluate](fiber2) {
    if (this[args].while()) {
      fiber2._stack.push(this);
      return this[args].body();
    }
    return exitVoid;
  }
});
var forEach = /* @__PURE__ */ dual((args2) => typeof args2[1] === "function", (iterable, f, options) => suspend(() => {
  const concurrency = resolveConcurrency(options?.concurrency);
  if (concurrency === 1) {
    return forEachSequential(iterable, f, options);
  }
  const items = fromIterable(iterable);
  let length = items.length;
  if (length === 0) {
    return options?.discard ? void_ : succeed3([]);
  }
  const out = options?.discard ? undefined : new Array(length);
  const eff = forEachConcurrent({
    f,
    out
  }, items, {
    concurrency
  });
  return eff ? as(eff, out) : succeed3(out);
}));
var head = (self) => flatMap(self, (elements) => {
  const result2 = elements[Symbol.iterator]().next();
  return result2.done ? fail3(new NoSuchElementError) : succeed3(result2.value);
});
var arrayValues = Array.prototype[Symbol.iterator];
var noArgs = [];
var forEachSequential = (iterable, f, options) => {
  const out = options?.discard ? undefined : [];
  const iterate = iterable[Symbol.iterator];
  let index = 0;
  let loop;
  if (iterate === arrayValues && Array.isArray(iterable)) {
    const items = iterable;
    let length = Math.trunc(items.length);
    if (!(length > 0))
      return out ? succeed3(out) : void_;
    loop = whileLoop({
      while: () => index < length,
      body: () => f(items[index], index++),
      step: (b) => {
        if (out)
          out.push(b);
        length = Math.trunc(items.length);
      }
    });
  } else {
    const iterator = Reflect.apply(iterate, iterable, noArgs);
    let state = iterator.next();
    loop = whileLoop({
      while: () => !state.done,
      body: () => f(state.value, index++),
      step: (b) => {
        if (out)
          out.push(b);
        state = iterator.next();
      }
    });
  }
  return out ? as(loop, out) : loop;
};
var resolveConcurrency = (concurrency) => concurrency === "unbounded" ? Number.POSITIVE_INFINITY : Math.max(1, concurrency ?? 1);
var iterateConcurrentImpl = (options) => {
  const onItem = options.onItem;
  const step = options.step;
  return (state, items, opts) => {
    let index = 0;
    const end = opts.end ?? items.length;
    const concurrency = opts.concurrency;
    let done2 = false;
    let parentFiber;
    let fibers;
    let resume;
    let terminal;
    let effect;
    const failDefect = (error) => {
      const defect = exitDie(error);
      terminal = defect;
      done2 = true;
      return fibers && fibers.size > 0 ? flatMap(uninterruptible(fiberInterruptAll(Array.from(fibers))), () => terminal ?? defect) : defect;
    };
    const go = () => {
      let paused = false;
      for (;!terminal && index < end; index++) {
        const item = items[index];
        const eff = effect ?? onItem(state, item, index);
        if (effectIsExit(eff)) {
          terminal = step(state, item, eff, index);
          if (terminal)
            break;
        } else if (!parentFiber) {
          fibers = new Set;
          return callbackNoSignal((cb) => {
            parentFiber = getCurrentFiber();
            effect = eff;
            resume = cb;
            let result2;
            try {
              result2 = go();
            } catch (error) {
              return cb(failDefect(error));
            }
            if (result2)
              return cb(result2);
            return suspend(() => {
              terminal ??= exitVoid;
              return flatMap(fibers ? fiberInterruptAll(fibers) : void_, () => terminal?._tag === "Failure" ? terminal : void_);
            });
          }, fibers);
        } else {
          effect = undefined;
          const fiber2 = forkUnsafe(parentFiber, eff, true, true, "inherit");
          if (fiber2._exit) {
            terminal = step(state, item, fiber2._exit, index);
            if (terminal)
              break;
            continue;
          }
          fibers.add(fiber2);
          const currentIndex = index;
          fiber2.addObserver((exit2) => {
            fibers.delete(fiber2);
            try {
              if (terminal) {
                if (exit2._tag === "Failure") {
                  const reasons = exit2.cause.reasons.filter((reason) => reason._tag !== "Interrupt");
                  if (reasons.length > 0) {
                    const cause = causeFromReasons(reasons);
                    terminal = exitFailCause(terminal._tag === "Failure" ? causeElectDefects(causeCombine(terminal.cause, cause)) : cause);
                  }
                }
              } else {
                const result2 = step(state, item, exit2, currentIndex);
                if (result2) {
                  terminal = result2;
                  go();
                }
              }
              if (paused) {
                const eff2 = go();
                if (eff2)
                  resume(eff2);
              } else if (done2 && fibers.size === 0) {
                resume(terminal ?? void_);
              }
            } catch (error) {
              resume(failDefect(error));
            }
          });
          if (fibers.size < concurrency)
            continue;
          paused = true;
          index++;
          return;
        }
      }
      done2 = true;
      if (terminal) {
        if (fibers && fibers.size > 0) {
          const annotations = fiberStackAnnotations(parentFiber);
          fibers.forEach((f) => f.interruptUnsafe(parentFiber.id, annotations));
          return;
        }
        if (resume || terminal._tag === "Failure") {
          return terminal;
        }
      } else if (resume) {
        if (!fibers) {
          return exitVoid;
        } else if (fibers.size === 0) {
          resume(void_);
        }
      }
    };
    return go();
  };
};
var forEachConcurrent = /* @__PURE__ */ iterateConcurrentImpl({
  onItem(state, item, index) {
    return state.f(item, index);
  },
  step(state, _, exit2, index) {
    if (exit2._tag === "Failure")
      return exit2;
    else if (state.out) {
      state.out[index] = exit2.value;
    }
  }
});
var filterOrElse = /* @__PURE__ */ dual(3, (self, predicate, orElse) => flatMap(self, (a) => predicate(a) ? succeed3(a) : orElse(a)));
var filterMapOrElse = /* @__PURE__ */ dual(3, (self, filter2, orElse) => flatMap(self, (a) => {
  const result2 = filter2(a);
  return isFailure2(result2) ? orElse(result2.failure) : succeed3(result2.success);
}));
var filterMapOrFail = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, filter2, orFailWith) => filterMapOrElse(self, filter2, orFailWith ? (x) => fail3(orFailWith(x)) : () => fail3(new NoSuchElementError)));
var filter2 = /* @__PURE__ */ dual((args2) => isIterable(args2[0]) && !isEffect(args2[0]), (elements, predicate, options) => map3(forEach(elements, (a, i) => {
  const result2 = predicate(a, i);
  if (typeof result2 === "boolean") {
    return succeed3(result2 ? some2(a) : none2());
  }
  return map3(result2, (keep) => keep ? some2(a) : none2());
}, options), getSomes));
var filterMap = /* @__PURE__ */ dual((args2) => isIterable(args2[0]) && !isEffect(args2[0]), (elements, filter3) => suspend(() => {
  const out = [];
  for (const a of elements) {
    const result2 = filter3(a);
    if (isSuccess2(result2)) {
      out.push(result2.success);
    }
  }
  return succeed3(out);
}));
var filterMapEffect = /* @__PURE__ */ dual((args2) => isIterable(args2[0]) && !isEffect(args2[0]), (elements, filter3, options) => suspend(() => {
  const out = [];
  return as(forEach(elements, (a) => map3(filter3(a), (result2) => {
    if (isSuccess2(result2)) {
      out.push(result2.success);
    }
  }), {
    discard: true,
    concurrency: options?.concurrency
  }), out);
}));
var Do = /* @__PURE__ */ succeed3({});
var bindTo2 = /* @__PURE__ */ bindTo(map3);
var bind2 = /* @__PURE__ */ bind(map3, flatMap);
var let_2 = /* @__PURE__ */ let_(map3);
var forkChild = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, options) => withFiberSucceed((fiber2) => {
  interruptChildrenPatch();
  return forkUnsafe(fiber2, self, options?.startImmediately, false, options?.uninterruptible ?? false);
}));
var forkUnsafe = (parent, effect, immediate = false, daemon = false, uninterruptible2 = false) => {
  const parentRuntime = parent;
  const interruptible2 = uninterruptible2 === "inherit" ? parentRuntime.interruptible : !uninterruptible2;
  const child = new FiberImpl(parentRuntime.context, interruptible2, parentRuntime);
  if (!daemon) {
    parentRuntime.children().add(child);
    child._parent = parentRuntime;
  }
  if (immediate) {
    child.evaluate(effect);
  } else {
    child._asyncContext = captureAsyncContext();
    child.yieldNow(effect, 0, false, parentRuntime.currentDispatcher);
  }
  return child;
};
var forkDetach = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, options) => withFiberSucceed((fiber2) => forkUnsafe(fiber2, self, options?.startImmediately, true, options?.uninterruptible)));
var awaitAllChildren = (self) => withFiber((fiber2) => {
  const initialChildren = fiber2._children && new Set(fiber2._children);
  const isInterruptible = fiber2.interruptible;
  return onExitPrimitive(self, (_) => {
    let children = fiber2._children;
    if (children === undefined || children.size === 0) {
      return void_;
    } else if (initialChildren) {
      children = filter(children, (child) => !initialChildren.has(child));
    }
    const awaitChildren = asVoid(fiberAwaitAll(children));
    return isInterruptible ? interruptible(awaitChildren) : awaitChildren;
  });
});
var fiberScopeFinalizer = (fiber2) => () => withFiber((current) => current === fiber2 ? void_ : fiberInterrupt(fiber2));
var forkIn = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, scope2, options) => withFiber((parent) => {
  const fiber2 = scope2.state._tag === "Closed" ? new FiberImpl(parent.context, true, parent) : forkUnsafe(parent, self, options?.startImmediately, true, options?.uninterruptible);
  if (!fiber2._exit) {
    if (scope2.state._tag !== "Closed") {
      scopeAddFinalizerUnsafe(scope2, fiber2, fiberScopeFinalizer(fiber2));
      fiber2.addObserver(() => scopeRemoveFinalizerUnsafe(scope2, fiber2));
    } else {
      fiber2.interruptUnsafe(parent.id, fiberStackAnnotations(parent));
    }
  }
  return succeed3(fiber2);
}));
var forkScoped = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, options) => flatMap(scope, (scope2) => forkIn(self, scope2, options)));
var runFiber = (context2, effect, options) => {
  const fiber2 = new FiberImpl(context2, options?.uninterruptible !== true);
  fiber2.evaluate(effect);
  if (!fiber2._exit) {
    const signal = options?.signal;
    if (signal) {
      if (signal.aborted) {
        fiber2.interruptUnsafe();
      } else {
        const abort = () => fiber2.interruptUnsafe();
        signal.addEventListener("abort", abort, {
          once: true
        });
        fiber2.addObserver(() => signal.removeEventListener("abort", abort));
      }
    }
    options?.onFiberStart?.(fiber2);
  }
  return fiber2;
};
var runForkWith = (context2) => (effect, options) => runFiber(options?.scheduler ? addUnsafe(context2, SchedulerKey, options.scheduler) : context2, effect, options);
var runFork = (effect, options) => runFiber(options?.scheduler ? makeUnsafe(new Map([[SchedulerKey, options.scheduler]])) : empty(), effect, options);
var runCallbackWith = (context2) => {
  const runFork2 = runForkWith(context2);
  return (effect, options) => {
    const fiber2 = runFork2(effect, options);
    if (options?.onExit) {
      fiber2.addObserver(options.onExit);
    }
    return (interruptor) => {
      return fiber2.interruptUnsafe(interruptor);
    };
  };
};
var runCallback = /* @__PURE__ */ runCallbackWith(/* @__PURE__ */ empty());
var runPromiseExitWith = (context2) => {
  const runFork2 = runForkWith(context2);
  return (effect, options) => {
    const fiber2 = runFork2(effect, options);
    return new Promise((resolve) => {
      fiber2.addObserver((exit2) => resolve(exit2));
    });
  };
};
var runPromiseExit = /* @__PURE__ */ runPromiseExitWith(/* @__PURE__ */ empty());
var runPromiseWith = (context2) => {
  const runPromiseExit2 = runPromiseExitWith(context2);
  return (effect, options) => runPromiseExit2(effect, options).then((exit2) => {
    if (exit2._tag === "Failure") {
      throw causeSquash(exit2.cause);
    }
    return exit2.value;
  });
};
var runPromise = /* @__PURE__ */ runPromiseWith(/* @__PURE__ */ empty());
var runSyncExitWith = (context2) => {
  const runFork2 = runForkWith(context2);
  return (effect) => {
    if (effectIsExit(effect))
      return effect;
    const scheduler = new MixedScheduler("sync");
    const fiber2 = runFork2(effect, {
      scheduler
    });
    fiber2._dispatcher?.flush();
    return fiber2._exit ?? exitDie(new AsyncFiberError(fiber2));
  };
};
var runSyncExit = /* @__PURE__ */ runSyncExitWith(/* @__PURE__ */ empty());
var runSyncWith = (context2) => {
  const runSyncExit2 = runSyncExitWith(context2);
  return (effect) => {
    const exit2 = runSyncExit2(effect);
    if (exit2._tag === "Failure")
      throw causeSquash(exit2.cause);
    return exit2.value;
  };
};
var runSync = /* @__PURE__ */ runSyncWith(/* @__PURE__ */ empty());
var tracer = /* @__PURE__ */ withFiber((fiber2) => succeed3(fiber2.getRef(Tracer)));
var withTracer = /* @__PURE__ */ dual(2, (effect, tracer2) => provideService(effect, Tracer, tracer2));
var withTracerEnabled = /* @__PURE__ */ provideService(TracerEnabled);
var withTracerTiming = /* @__PURE__ */ provideService(TracerTimingEnabled);
var bigint02 = /* @__PURE__ */ BigInt(0);
var NoopSpanProto = {
  _tag: "Span",
  spanId: "noop",
  traceId: "noop",
  sampled: false,
  status: {
    _tag: "Ended",
    startTime: bigint02,
    endTime: bigint02,
    exit: exitVoid
  },
  attributes: /* @__PURE__ */ new Map,
  links: [],
  kind: "internal",
  attribute() {},
  event() {},
  end() {},
  addLinks() {}
};
var noopSpan = (options) => Object.assign(Object.create(NoopSpanProto), options);
var filterDisablePropagation = (span) => {
  if (!span)
    return none2();
  return get(span.annotations, DisablePropagation) ? span._tag === "Span" ? filterDisablePropagation(getOrUndefined(span.parent)) : none2() : some2(span);
};
var makeSpanUnsafe = (fiber2, name, options) => {
  const disablePropagation = !fiber2.cache.tracerEnabled || options?.annotations && get(options.annotations, DisablePropagation);
  const parent = options?.parent !== undefined ? some2(options.parent) : options?.root ? none2() : filterDisablePropagation(fiber2.cache.span);
  let span;
  if (disablePropagation) {
    span = noopSpan({
      name,
      parent,
      annotations: add(options?.annotations ?? empty(), DisablePropagation, true)
    });
  } else {
    const tracer2 = fiber2.cache.tracer ?? nativeTracer;
    const clock = fiber2.getRef(ClockRef);
    const timingEnabled = fiber2.getRef(TracerTimingEnabled);
    const annotationsFromEnv = fiber2.getRef(TracerSpanAnnotations);
    const linksFromEnv = fiber2.getRef(TracerSpanLinks);
    const level = options?.level ?? fiber2.getRef(CurrentTraceLevel);
    const links = options?.links !== undefined ? [...linksFromEnv, ...options.links] : linksFromEnv.length === 0 ? [] : linksFromEnv.slice();
    span = tracer2.span({
      name,
      parent,
      annotations: options?.annotations ?? empty(),
      links,
      startTime: timingEnabled ? clock.currentTimeNanosUnsafe() : bigint02,
      kind: options?.kind ?? "internal",
      root: options?.root ?? false,
      sampled: options?.sampled ?? (isSome2(parent) && parent.value.sampled === false ? false : !isLogLevelGreaterThan(fiber2.getRef(MinimumTraceLevel), level))
    });
    for (const key in annotationsFromEnv) {
      span.attribute(key, annotationsFromEnv[key]);
    }
    if (options?.attributes !== undefined) {
      for (const key in options.attributes) {
        span.attribute(key, options.attributes[key]);
      }
    }
  }
  return span;
};
var makeSpan = (name, options) => withFiber((fiber2) => succeed3(makeSpanUnsafe(fiber2, name, options)));
var makeSpanScoped = (name, options) => uninterruptible(withFiber((fiber2) => {
  const scope2 = getUnsafe(fiber2.context, scopeTag);
  const span = makeSpanUnsafe(fiber2, name, options ?? {});
  const clock = fiber2.getRef(ClockRef);
  const timingEnabled = fiber2.getRef(TracerTimingEnabled);
  return as(scopeAddFinalizerExit(scope2, (exit2) => endSpan(span, exit2, clock, timingEnabled)), span);
}));
var withSpanScoped = function() {
  const dataFirst = typeof arguments[0] !== "string";
  const name = dataFirst ? arguments[1] : arguments[0];
  const options = addSpanStackTrace(dataFirst ? arguments[2] : arguments[1]);
  if (dataFirst) {
    const self = arguments[0];
    return flatMap(makeSpanScoped(name, options), (span) => withParentSpan(self, span, options));
  }
  return (self) => flatMap(makeSpanScoped(name, options), (span) => withParentSpan(self, span, options));
};
var provideSpanStackFrame = (name, stack) => {
  stack = typeof stack === "function" ? stack : constUndefined;
  return updateService(CurrentStackFrame, (parent) => ({
    name,
    stack,
    parent
  }));
};
var spanAnnotations = TracerSpanAnnotations;
var spanLinks = TracerSpanLinks;
var linkSpans = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, span, attributes = {}) => {
  const spans = Array.isArray(span) ? span : [span];
  const links = spans.map((span2) => ({
    span: span2,
    attributes
  }));
  return updateService(self, TracerSpanLinks, (current) => [...current, ...links]);
});
var endSpanUnsafe = (span, exit2, clock, timingEnabled) => {
  if (span.status._tag === "Ended")
    return;
  span.end(timingEnabled ? clock.currentTimeNanosUnsafe() : bigint02, exit2);
};
var endSpan = (span, exit2, clock, timingEnabled) => sync(() => endSpanUnsafe(span, exit2, clock, timingEnabled));
var useSpan = (name, ...args2) => {
  const options = args2.length === 1 ? undefined : args2[0];
  const evaluate2 = args2[args2.length - 1];
  return withFiber((fiber2) => {
    const span = makeSpanUnsafe(fiber2, name, options);
    const clock = fiber2.getRef(ClockRef);
    const timingEnabled = fiber2.getRef(TracerTimingEnabled);
    onExitUnsafe(fiber2, (exit2) => endSpan(span, exit2, clock, timingEnabled));
    return evaluate2(span);
  });
};
var provideParentSpan = /* @__PURE__ */ provideService(ParentSpan);
var withParentSpan = function() {
  const dataFirst = isEffect(arguments[0]);
  const span = dataFirst ? arguments[1] : arguments[0];
  let options = dataFirst ? arguments[2] : arguments[1];
  let provideStackFrame = identity;
  if (span._tag === "Span") {
    options = addSpanStackTrace(options);
    provideStackFrame = provideSpanStackFrame(span.name, options?.captureStackTrace);
  }
  if (dataFirst) {
    return provideParentSpan(provideStackFrame(arguments[0]), span);
  }
  return (self) => provideParentSpan(provideStackFrame(self), span);
};
var withSpan = function() {
  const dataFirst = typeof arguments[0] !== "string";
  const name = dataFirst ? arguments[1] : arguments[0];
  const captured = addSpanStackTrace(arguments[2]).captureStackTrace;
  const stack = typeof captured === "function" ? captured : constUndefined;
  const frame = (parent, span) => ({
    name: span.name,
    stack,
    parent
  });
  if (dataFirst) {
    return withSpanAndFrame(arguments[0], name, arguments[2], frame);
  }
  const fnArg = typeof arguments[1] === "function" ? arguments[1] : undefined;
  const options = fnArg ? undefined : arguments[1];
  return (self, ...args2) => withSpanAndFrame(self, name, fnArg ? fnArg(...args2) : options, frame);
};
var withSpanAndFrame = (self, name, options, frame) => withFiber((fiber2) => {
  const span = makeSpanUnsafe(fiber2, name, options);
  const clock = fiber2.getRef(ClockRef);
  const timingEnabled = fiber2.getRef(TracerTimingEnabled);
  const context2 = fiber2.context;
  onExitUnsafe(fiber2, (exit2) => {
    fiber2.setContext(context2);
    if (fiber2.cache.tracerContext)
      return endSpan(span, exit2, clock, timingEnabled);
    endSpanUnsafe(span, exit2, clock, timingEnabled);
  });
  fiber2.setContext(add(add(context2, ParentSpan, span), CurrentStackFrame, frame(fiber2.cache.stackFrame, span)));
  return self;
});
var annotateSpans = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (effect, ...args2) => updateService(effect, TracerSpanAnnotations, (annotations) => {
  const newAnnotations = args2.length === 1 ? {
    ...annotations,
    ...args2[0]
  } : {
    ...annotations
  };
  if (args2.length === 1) {
    return newAnnotations;
  } else {
    assignProperty(newAnnotations, args2[0], args2[1]);
  }
  return newAnnotations;
}));
var annotateCurrentSpan = (...args2) => withFiber((fiber2) => {
  const span = fiber2.currentSpanLocal;
  if (span && span.status._tag !== "Ended") {
    if (args2.length === 1) {
      for (const [key, value] of Object.entries(args2[0])) {
        span.attribute(key, value);
      }
    } else {
      span.attribute(args2[0], args2[1]);
    }
  }
  return void_;
});
var currentSpan = /* @__PURE__ */ withFiber((fiber2) => {
  const span = fiber2.currentSpanLocal;
  return span ? succeed3(span) : fail3(new NoSuchElementError);
});
var currentParentSpan = /* @__PURE__ */ serviceOptional(ParentSpan);
var ClockRef = /* @__PURE__ */ Reference("effect/Clock", {
  defaultValue: () => new ClockImpl
});
var MAX_TIMER_MILLIS = 2 ** 31 - 1;

class ClockImpl {
  currentTimeMillisUnsafe() {
    return Date.now();
  }
  currentTimeMillis = /* @__PURE__ */ sync(() => this.currentTimeMillisUnsafe());
  currentTimeNanosUnsafe() {
    return wallTimeNanos();
  }
  currentTimeNanos = /* @__PURE__ */ sync(() => this.currentTimeNanosUnsafe());
  monotonicTimeNanosUnsafe() {
    return monotonicNowNanos();
  }
  monotonicTimeNanos = /* @__PURE__ */ sync(() => this.monotonicTimeNanosUnsafe());
  sleep(duration) {
    return this.sleepMillis(toMillis(duration));
  }
  sleepMillis(millis2) {
    if (millis2 <= 0)
      return yieldNow;
    else if (!Number.isFinite(millis2))
      return never;
    return callbackNoSignal((resume) => {
      const continuation = millis2 > MAX_TIMER_MILLIS ? this.sleepMillis(millis2 - MAX_TIMER_MILLIS) : void_;
      const handle = setTimeout(() => resume(continuation), Math.min(millis2, MAX_TIMER_MILLIS));
      return sync(() => clearTimeout(handle));
    });
  }
}
var nanosPerMilli = /* @__PURE__ */ BigInt(1e6);
var monotonicNowNanos = /* @__PURE__ */ function() {
  const processHrtime = globalThis.process?.hrtime;
  if (typeof processHrtime?.bigint === "function") {
    return () => processHrtime.bigint();
  }
  if (typeof performance !== "undefined" && typeof performance.now === "function") {
    return () => BigInt(Math.round(performance.now() * 1e6));
  }
  let previous = /* @__PURE__ */ BigInt(0);
  return () => {
    const current = BigInt(Date.now()) * nanosPerMilli;
    if (current > previous) {
      previous = current;
    }
    return previous;
  };
}();
var wallTimeNanos = /* @__PURE__ */ function() {
  const reanchorThresholdNanos = /* @__PURE__ */ BigInt(1e9);
  let origin;
  return () => {
    const monotonic = monotonicNowNanos();
    const wall = BigInt(Date.now()) * nanosPerMilli;
    if (origin === undefined) {
      origin = wall - monotonic;
    } else {
      const projected = origin + monotonic;
      const skew = wall > projected ? wall - projected : projected - wall;
      if (skew > reanchorThresholdNanos) {
        origin = wall - monotonic;
      }
    }
    return origin + monotonic;
  };
}();
var clockWith = (f) => withFiber((fiber2) => f(fiber2.getRef(ClockRef)));
var sleep = (duration) => clockWith((clock) => clock.sleep(fromInputUnsafe(duration)));
var currentTimeMillis = /* @__PURE__ */ clockWith((clock) => clock.currentTimeMillis);
var TimeoutErrorTypeId = "~effect/Cause/TimeoutError";
var isTimeoutError = (u) => hasProperty(u, TimeoutErrorTypeId);

class TimeoutError extends (/* @__PURE__ */ TaggedError("TimeoutError")) {
  [TimeoutErrorTypeId] = TimeoutErrorTypeId;
  constructor(message) {
    super({
      message
    });
  }
}
var IllegalArgumentErrorTypeId = "~effect/Cause/IllegalArgumentError";
var isIllegalArgumentError = (u) => hasProperty(u, IllegalArgumentErrorTypeId);

class IllegalArgumentError extends (/* @__PURE__ */ TaggedError("IllegalArgumentError")) {
  [IllegalArgumentErrorTypeId] = IllegalArgumentErrorTypeId;
  constructor(message) {
    super({
      message
    });
  }
}
var ExceededCapacityErrorTypeId = "~effect/Cause/ExceededCapacityError";
var isExceededCapacityError = (u) => hasProperty(u, ExceededCapacityErrorTypeId);

class ExceededCapacityError extends (/* @__PURE__ */ TaggedError("ExceededCapacityError")) {
  [ExceededCapacityErrorTypeId] = ExceededCapacityErrorTypeId;
  constructor(message) {
    super({
      message
    });
  }
}
var AsyncFiberErrorTypeId = "~effect/Cause/AsyncFiberError";
var isAsyncFiberError = (u) => hasProperty(u, AsyncFiberErrorTypeId);

class AsyncFiberError extends (/* @__PURE__ */ TaggedError("AsyncFiberError")) {
  [AsyncFiberErrorTypeId] = AsyncFiberErrorTypeId;
  constructor(fiber2) {
    super({
      message: "An asynchronous Effect was executed with Effect.runSync",
      fiber: fiber2
    });
  }
}
var UnknownErrorTypeId = "~effect/Cause/UnknownError";
var isUnknownError = (u) => hasProperty(u, UnknownErrorTypeId);

class UnknownError extends (/* @__PURE__ */ TaggedError("UnknownError")) {
  [UnknownErrorTypeId] = UnknownErrorTypeId;
  constructor(cause, message) {
    super({
      message,
      cause
    });
  }
}
var ConsoleRef = /* @__PURE__ */ Reference("effect/Console", {
  defaultValue: () => globalThis.console
});
var logLevelToOrder = (level) => {
  switch (level) {
    case "All":
      return Number.MIN_SAFE_INTEGER;
    case "Fatal":
      return 50000;
    case "Error":
      return 40000;
    case "Warn":
      return 30000;
    case "Info":
      return 20000;
    case "Debug":
      return 1e4;
    case "Trace":
      return 0;
    case "None":
      return Number.MAX_SAFE_INTEGER;
  }
};
var LogLevelOrder = /* @__PURE__ */ mapInput(Number2, logLevelToOrder);
var isLogLevelGreaterThan = /* @__PURE__ */ isGreaterThan(LogLevelOrder);
var CurrentLoggers = /* @__PURE__ */ Reference("effect/Logger/CurrentLoggers", {
  defaultValue: () => new Set([defaultLogger, tracerLogger])
});
var LogToStderr = /* @__PURE__ */ Reference("effect/Logger/LogToStderr", {
  defaultValue: constFalse
});
var annotateLogsScoped = function() {
  const entries = typeof arguments[0] === "string" ? [[arguments[0], arguments[1]]] : Object.entries(arguments[0]);
  return uninterruptible(withFiber((fiber2) => {
    const prev = fiber2.getRef(CurrentLogAnnotations);
    const next = {
      ...prev
    };
    for (let i = 0;i < entries.length; i++) {
      const [key, value] = entries[i];
      assignProperty(next, key, value);
    }
    fiber2.setContext(add(fiber2.context, CurrentLogAnnotations, next));
    return scopeAddFinalizerExit(getUnsafe(fiber2.context, scopeTag), (_) => {
      const current = fiber2.getRef(CurrentLogAnnotations);
      const next2 = {
        ...current
      };
      for (let i = 0;i < entries.length; i++) {
        const [key, value] = entries[i];
        if (current[key] !== value && !Object.is(current[key], value))
          continue;
        if (Object.hasOwn(prev, key)) {
          assignProperty(next2, key, prev[key]);
        } else {
          delete next2[key];
        }
      }
      fiber2.setContext(add(fiber2.context, CurrentLogAnnotations, next2));
      return void_;
    });
  }));
};
var LoggerTypeId = "~effect/Logger";
var LoggerProto = {
  [LoggerTypeId]: {
    _Message: identity,
    _Output: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var loggerMake = (log) => {
  const self = Object.create(LoggerProto);
  self.log = log;
  return self;
};
var formatLabel = (key) => key.replace(/[\s="]/g, "_");
var formatLogSpan = (self, now) => {
  const label = formatLabel(self[0]);
  return `${label}=${now - self[1]}ms`;
};
var logWithLevel = (level) => (...message) => {
  let cause = undefined;
  for (let i = 0, len = message.length;i < len; i++) {
    const msg = message[i];
    if (isCause(msg)) {
      if (cause) {
        message.splice(i, 1);
      } else {
        message = message.slice(0, i).concat(message.slice(i + 1));
      }
      cause = cause ? causeFromReasons(cause.reasons.concat(msg.reasons)) : msg;
      i--;
    }
  }
  if (cause === undefined) {
    cause = causeEmpty;
  }
  return withFiber((fiber2) => {
    const logLevel = level ?? fiber2.cache.logLevel;
    if (isLogLevelGreaterThan(fiber2.cache.minimumLogLevel, logLevel)) {
      return void_;
    }
    const clock = fiber2.getRef(ClockRef);
    const loggers = fiber2.getRef(CurrentLoggers);
    if (loggers.size > 0) {
      const date = new Date(clock.currentTimeMillisUnsafe());
      for (const logger of loggers) {
        logger.log({
          cause,
          fiber: fiber2,
          date,
          logLevel,
          message
        });
      }
    }
    return void_;
  });
};
var colors = {
  bold: "1",
  red: "31",
  green: "32",
  yellow: "33",
  blue: "34",
  cyan: "36",
  white: "37",
  gray: "90",
  black: "30",
  bgBrightRed: "101"
};
var logLevelColors = {
  None: [],
  All: [],
  Trace: [colors.gray],
  Debug: [colors.blue],
  Info: [colors.green],
  Warn: [colors.yellow],
  Error: [colors.red],
  Fatal: [colors.bgBrightRed, colors.black]
};
var defaultDateFormat = (date) => `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}:${date.getSeconds().toString().padStart(2, "0")}.${date.getMilliseconds().toString().padStart(3, "0")}`;
var defaultLogger = /* @__PURE__ */ loggerMake(({
  cause,
  date,
  fiber: fiber2,
  logLevel,
  message
}) => {
  const message_ = Array.isArray(message) ? message.slice() : [message];
  if (cause.reasons.length > 0) {
    message_.push(causePretty(cause));
  }
  const now = date.getTime();
  const spans = fiber2.getRef(CurrentLogSpans);
  let spanString = "";
  for (const span of spans) {
    spanString += ` ${formatLogSpan(span, now)}`;
  }
  const annotations = fiber2.getRef(CurrentLogAnnotations);
  if (Object.keys(annotations).length > 0) {
    message_.push(annotations);
  }
  const console = fiber2.getRef(ConsoleRef);
  const log = fiber2.getRef(LogToStderr) ? console.error : console.log;
  log(`[${defaultDateFormat(date)}] ${logLevel.toUpperCase()} (#${fiber2.id})${spanString}:`, ...message_);
});
var tracerLogger = /* @__PURE__ */ loggerMake(({
  cause,
  fiber: fiber2,
  logLevel,
  message
}) => {
  const clock = fiber2.getRef(ClockRef);
  const annotations = fiber2.getRef(CurrentLogAnnotations);
  const span = fiber2.cache.span;
  if (span === undefined || span._tag === "ExternalSpan" || span.status._tag === "Ended")
    return;
  const attributes = {};
  for (const [key, value] of Object.entries(annotations)) {
    assignProperty(attributes, key, value);
  }
  attributes["effect.fiberId"] = fiber2.id;
  attributes["effect.logLevel"] = logLevel.toUpperCase();
  if (cause.reasons.length > 0) {
    attributes["effect.cause"] = causePretty(cause);
  }
  span.event(toStringUnknown(Array.isArray(message) && message.length === 1 ? message[0] : message), clock.currentTimeNanosUnsafe(), attributes);
});
function interruptChildrenPatch() {
  fiberMiddleware.interruptChildren ??= fiberInterruptChildren;
}
var undefined_ = /* @__PURE__ */ succeed3(undefined);
var withErrorReporting = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, options) => onError(self, (cause) => withFiber((fiber2) => {
  reportCauseUnsafe(fiber2, cause, options?.defectsOnly);
  return void_;
})));
var reportCauseUnsafe = (fiber2, cause, defectsOnly) => {
  const reporters = fiber2.getRef(CurrentErrorReporters);
  if (reporters.size === 0)
    return;
  if (defectsOnly && !hasDies(cause))
    return;
  const opts = {
    cause,
    fiber: fiber2,
    timestamp: fiber2.getRef(ClockRef).currentTimeNanosUnsafe()
  };
  reporters.forEach((reporter) => reporter.report(opts));
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Cause.js
var TypeId5 = CauseTypeId;
var ReasonTypeId = CauseReasonTypeId;
var isCause2 = isCause;
var isReason = isCauseReason;
var isFailReason2 = isFailReason;
var isDieReason2 = isDieReason;
var isInterruptReason2 = isInterruptReason;
var fromReasons = causeFromReasons;
var empty3 = causeEmpty;
var fail4 = causeFail;
var die2 = causeDie;
var interrupt2 = causeInterrupt;
var makeFailReason = (error) => new Fail(error);
var makeDieReason = (defect) => new Die(defect);
var makeInterruptReason2 = makeInterruptReason;
var hasInterruptsOnly2 = hasInterruptsOnly;
var map4 = causeMap;
var combine3 = causeCombine;
var squash = causeSquash;
var hasFails2 = hasFails;
var findFail2 = findFail;
var findError2 = findError;
var findErrorOption2 = findErrorOption;
var hasDies2 = hasDies;
var findDie2 = findDie;
var findDefect2 = findDefect;
var hasInterrupts2 = hasInterrupts;
var findInterrupt2 = findInterrupt;
var interruptors = causeInterruptors;
var filterInterruptors = causeFilterInterruptors;
var prettyErrors = causePrettyErrors;
var pretty = causePretty;
var isNoSuchElementError2 = isNoSuchElementError;
var NoSuchElementErrorTypeId2 = NoSuchElementErrorTypeId;
var NoSuchElementError2 = NoSuchElementError;
var isDone2 = isDone;
var DoneTypeId2 = DoneTypeId;
var Done2 = Done;
var done2 = done;
var TimeoutErrorTypeId2 = TimeoutErrorTypeId;
var isTimeoutError2 = isTimeoutError;
var TimeoutError2 = TimeoutError;
var IllegalArgumentErrorTypeId2 = IllegalArgumentErrorTypeId;
var isIllegalArgumentError2 = isIllegalArgumentError;
var IllegalArgumentError2 = IllegalArgumentError;
var isExceededCapacityError2 = isExceededCapacityError;
var ExceededCapacityErrorTypeId2 = ExceededCapacityErrorTypeId;
var ExceededCapacityError2 = ExceededCapacityError;
var AsyncFiberErrorTypeId2 = AsyncFiberErrorTypeId;
var isAsyncFiberError2 = isAsyncFiberError;
var AsyncFiberError2 = AsyncFiberError;
var UnknownErrorTypeId2 = UnknownErrorTypeId;
var isUnknownError2 = isUnknownError;
var UnknownError2 = UnknownError;
var annotate = causeAnnotate;
var reasonAnnotations2 = reasonAnnotations;
var annotations = causeAnnotations;

class StackTrace extends (/* @__PURE__ */ Service()("effect/Cause/StackTrace")) {
}

class InterruptorStackTrace2 extends (/* @__PURE__ */ Service()("effect/Cause/InterruptorStackTrace")) {
}
// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Effect.js
var exports_Effect = {};
__export(exports_Effect, {
  zipWith: () => zipWith2,
  zip: () => zip2,
  yieldNowWith: () => yieldNowWith2,
  yieldNow: () => yieldNow2,
  withTracerTiming: () => withTracerTiming2,
  withTracerEnabled: () => withTracerEnabled2,
  withTracer: () => withTracer2,
  withSupervisor: () => withSupervisor,
  withSpanScoped: () => withSpanScoped2,
  withSpan: () => withSpan3,
  withParentSpan: () => withParentSpan3,
  withLogger: () => withLogger,
  withLogSpan: () => withLogSpan,
  withFiberSucceed: () => withFiberSucceed2,
  withFiber: () => withFiber2,
  withExecutionPlan: () => withExecutionPlan2,
  withErrorReporting: () => withErrorReporting2,
  whileLoop: () => whileLoop2,
  when: () => when2,
  void: () => void_3,
  validate: () => validate2,
  useSpan: () => useSpan2,
  updateServiceScoped: () => updateServiceScoped2,
  updateService: () => updateService3,
  updateContext: () => updateContext2,
  unwrapReason: () => unwrapReason2,
  uninterruptibleMask: () => uninterruptibleMask2,
  uninterruptible: () => uninterruptible2,
  undefined: () => undefined_2,
  txRetry: () => txRetry,
  tx: () => tx,
  tryPromise: () => tryPromise2,
  try: () => try_2,
  transposeOption: () => transposeOption2,
  trackSuccesses: () => trackSuccesses,
  trackErrors: () => trackErrors,
  trackDuration: () => trackDuration,
  trackDefects: () => trackDefects,
  track: () => track,
  tracer: () => tracer2,
  timeoutOrElse: () => timeoutOrElse2,
  timeoutOption: () => timeoutOption2,
  timeout: () => timeout2,
  timed: () => timed2,
  tapErrorTag: () => tapErrorTag2,
  tapError: () => tapError3,
  tapDefect: () => tapDefect2,
  tapCauseIf: () => tapCauseIf2,
  tapCauseFilter: () => tapCauseFilter2,
  tapCause: () => tapCause3,
  tap: () => tap3,
  sync: () => sync3,
  suspend: () => suspend3,
  succeedSome: () => succeedSome2,
  succeedNone: () => succeedNone2,
  succeed: () => succeed6,
  spanLinks: () => spanLinks2,
  spanAnnotations: () => spanAnnotations2,
  sleep: () => sleep2,
  setContext: () => setContext2,
  serviceOption: () => serviceOption2,
  service: () => service2,
  scopedWith: () => scopedWith2,
  scoped: () => scoped2,
  scope: () => scope2,
  scheduleFrom: () => scheduleFrom2,
  schedule: () => schedule,
  satisfiesSuccessType: () => satisfiesSuccessType2,
  satisfiesServicesType: () => satisfiesServicesType2,
  satisfiesErrorType: () => satisfiesErrorType2,
  sandbox: () => sandbox2,
  runSyncWith: () => runSyncWith2,
  runSyncExitWith: () => runSyncExitWith2,
  runSyncExit: () => runSyncExit2,
  runSync: () => runSync2,
  runPromiseWith: () => runPromiseWith2,
  runPromiseExitWith: () => runPromiseExitWith2,
  runPromiseExit: () => runPromiseExit2,
  runPromise: () => runPromise2,
  runForkWith: () => runForkWith2,
  runFork: () => runFork2,
  runCallbackWith: () => runCallbackWith2,
  runCallback: () => runCallback2,
  retryOrElse: () => retryOrElse2,
  retry: () => retry2,
  result: () => result2,
  requestUnsafe: () => requestUnsafe2,
  request: () => request2,
  replicateEffect: () => replicateEffect2,
  replicate: () => replicate2,
  repeatOrElse: () => repeatOrElse2,
  repeat: () => repeat2,
  reduce: () => reduce2,
  raceFirst: () => raceFirst2,
  raceAllFirst: () => raceAllFirst2,
  raceAll: () => raceAll2,
  race: () => race2,
  provideServiceEffect: () => provideServiceEffect2,
  provideService: () => provideService2,
  provideContext: () => provideContext2,
  provide: () => provide4,
  promise: () => promise2,
  partition: () => partition3,
  orElseSucceed: () => orElseSucceed2,
  orDie: () => orDie3,
  option: () => option2,
  onInterrupt: () => onInterrupt2,
  onExitPrimitive: () => onExitPrimitive2,
  onExitIf: () => onExitIf2,
  onExitFilter: () => onExitFilter2,
  onExit: () => onExit2,
  onErrorIf: () => onErrorIf2,
  onErrorFilter: () => onErrorFilter2,
  onError: () => onError2,
  never: () => never2,
  matchEffect: () => matchEffect3,
  matchEager: () => matchEager2,
  matchCauseEffectEager: () => matchCauseEffectEager2,
  matchCauseEffect: () => matchCauseEffect2,
  matchCauseEager: () => matchCauseEager2,
  matchCause: () => matchCause2,
  match: () => match5,
  mapErrorEager: () => mapErrorEager2,
  mapError: () => mapError4,
  mapEager: () => mapEager2,
  mapBothEager: () => mapBothEager2,
  mapBoth: () => mapBoth3,
  map: () => map6,
  makeSpanScoped: () => makeSpanScoped2,
  makeSpan: () => makeSpan2,
  logWithLevel: () => logWithLevel2,
  logWarning: () => logWarning,
  logTrace: () => logTrace,
  logInfo: () => logInfo,
  logFatal: () => logFatal,
  logError: () => logError,
  logDebug: () => logDebug,
  log: () => log,
  linkSpans: () => linkSpans2,
  let: () => let_3,
  isSuccess: () => isSuccess5,
  isFailure: () => isFailure5,
  isEffect: () => isEffect2,
  interruptibleMask: () => interruptibleMask2,
  interruptible: () => interruptible2,
  interrupt: () => interrupt4,
  ignoreCause: () => ignoreCause2,
  ignore: () => ignore2,
  head: () => head2,
  gen: () => gen2,
  fromResult: () => fromResult2,
  fromOption: () => fromOption3,
  fromNullishOr: () => fromNullishOr2,
  forkScoped: () => forkScoped2,
  forkIn: () => forkIn2,
  forkDetach: () => forkDetach2,
  forkChild: () => forkChild2,
  forever: () => forever3,
  forEach: () => forEach2,
  fnUntracedEager: () => fnUntracedEager2,
  fnUntraced: () => fnUntraced2,
  fn: () => fn2,
  flip: () => flip2,
  flatten: () => flatten3,
  flatMapEager: () => flatMapEager2,
  flatMap: () => flatMap3,
  firstSuccessOf: () => firstSuccessOf2,
  findFirstFilter: () => findFirstFilter2,
  findFirst: () => findFirst2,
  filterOrFail: () => filterOrFail2,
  filterOrElse: () => filterOrElse2,
  filterMapOrFail: () => filterMapOrFail2,
  filterMapOrElse: () => filterMapOrElse2,
  filterMapEffect: () => filterMapEffect2,
  filterMap: () => filterMap2,
  filter: () => filter4,
  fiberId: () => fiberId2,
  fiber: () => fiber2,
  failSync: () => failSync2,
  failCauseSync: () => failCauseSync2,
  failCause: () => failCause3,
  fail: () => fail6,
  exit: () => exit2,
  eventually: () => eventually2,
  ensuring: () => ensuring2,
  effectify: () => effectify,
  die: () => die4,
  delay: () => delay2,
  currentSpan: () => currentSpan2,
  currentParentSpan: () => currentParentSpan2,
  contextWith: () => contextWith2,
  context: () => context2,
  clockWith: () => clockWith2,
  catchTags: () => catchTags2,
  catchTag: () => catchTag3,
  catchReasons: () => catchReasons2,
  catchReason: () => catchReason2,
  catchNoSuchElement: () => catchNoSuchElement2,
  catchIf: () => catchIf2,
  catchFilter: () => catchFilter2,
  catchEager: () => catchEager2,
  catchDefect: () => catchDefect2,
  catchCauseIf: () => catchCauseIf2,
  catchCauseFilter: () => catchCauseFilter2,
  catchCause: () => catchCause3,
  catch: () => catch_3,
  callback: () => callback2,
  cachedWithTTL: () => cachedWithTTL2,
  cachedInvalidateWithTTL: () => cachedInvalidateWithTTL2,
  cached: () => cached2,
  bindTo: () => bindTo3,
  bind: () => bind3,
  awaitAllChildren: () => awaitAllChildren2,
  asVoid: () => asVoid3,
  asSome: () => asSome2,
  as: () => as2,
  annotateSpans: () => annotateSpans2,
  annotateLogsScoped: () => annotateLogsScoped2,
  annotateLogs: () => annotateLogs,
  annotateCurrentSpan: () => annotateCurrentSpan2,
  andThen: () => andThen2,
  all: () => all2,
  addFinalizer: () => addFinalizer2,
  acquireUseRelease: () => acquireUseRelease2,
  acquireRelease: () => acquireRelease2,
  acquireDisposable: () => acquireDisposable2,
  abortSignal: () => abortSignal2,
  TypeId: () => TypeId13,
  Transaction: () => Transaction,
  Do: () => Do2
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Exit.js
var exports_Exit = {};
__export(exports_Exit, {
  void: () => void_2,
  succeed: () => succeed4,
  match: () => match4,
  mapError: () => mapError3,
  mapBoth: () => mapBoth2,
  map: () => map5,
  isSuccess: () => isSuccess4,
  isFailure: () => isFailure4,
  isExit: () => isExit2,
  interrupt: () => interrupt3,
  hasInterrupts: () => hasInterrupts3,
  hasFails: () => hasFails3,
  hasDies: () => hasDies3,
  getSuccess: () => getSuccess2,
  getCause: () => getCause,
  findErrorOption: () => findErrorOption3,
  findError: () => findError3,
  findDefect: () => findDefect3,
  filterValue: () => filterValue,
  filterSuccess: () => filterSuccess,
  filterFailure: () => filterFailure,
  filterCause: () => filterCause,
  failCause: () => failCause2,
  fail: () => fail5,
  die: () => die3,
  asVoidAll: () => asVoidAll,
  asVoid: () => asVoid2
});
var isExit2 = isExit;
var succeed4 = exitSucceed;
var failCause2 = exitFailCause;
var fail5 = exitFail;
var die3 = exitDie;
var interrupt3 = exitInterrupt;
var void_2 = exitVoid;
var isSuccess4 = exitIsSuccess;
var isFailure4 = exitIsFailure;
var hasFails3 = exitHasFails;
var hasDies3 = exitHasDies;
var hasInterrupts3 = exitHasInterrupts;
var filterSuccess = exitFilterSuccess;
var filterValue = exitFilterValue;
var filterFailure = exitFilterFailure;
var filterCause = exitFilterCause;
var findError3 = exitFindError;
var findDefect3 = exitFindDefect;
var match4 = exitMatch;
var map5 = exitMap;
var mapError3 = exitMapError;
var mapBoth2 = exitMapBoth;
var asVoid2 = exitAsVoid;
var asVoidAll = exitAsVoidAll;
var getSuccess2 = exitGetSuccess;
var getCause = exitGetCause;
var findErrorOption3 = exitFindErrorOption;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Layer.js
var exports_Layer = {};
__export(exports_Layer, {
  withSpan: () => withSpan2,
  withParentSpan: () => withParentSpan2,
  updateService: () => updateService2,
  unwrap: () => unwrap,
  tapError: () => tapError2,
  tapCause: () => tapCause2,
  tap: () => tap2,
  syncContext: () => syncContext,
  sync: () => sync2,
  suspend: () => suspend2,
  succeedContext: () => succeedContext,
  succeed: () => succeed5,
  span: () => span,
  satisfiesSuccessType: () => satisfiesSuccessType,
  satisfiesServicesType: () => satisfiesServicesType,
  satisfiesErrorType: () => satisfiesErrorType,
  provideMerge: () => provideMerge,
  provide: () => provide2,
  parentSpan: () => parentSpan,
  orDie: () => orDie2,
  mock: () => mock,
  mergeAll: () => mergeAll2,
  merge: () => merge2,
  makeMemoMapUnsafe: () => makeMemoMapUnsafe,
  makeMemoMap: () => makeMemoMap,
  launch: () => launch,
  isLayer: () => isLayer,
  fromBuildMemo: () => fromBuildMemo,
  fromBuild: () => fromBuild,
  fresh: () => fresh,
  forkMemoMapUnsafe: () => forkMemoMapUnsafe,
  forkMemoMap: () => forkMemoMap,
  flatMap: () => flatMap2,
  empty: () => empty4,
  effectDiscard: () => effectDiscard,
  effectContext: () => effectContext,
  effect: () => effect,
  catchTag: () => catchTag2,
  catchCause: () => catchCause2,
  catch: () => catch_2,
  buildWithScope: () => buildWithScope,
  buildWithMemoMap: () => buildWithMemoMap,
  build: () => build,
  CurrentMemoMap: () => CurrentMemoMap
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Deferred.js
var TypeId6 = "~effect/Deferred";
var DeferredProto = {
  [TypeId6]: {
    _A: identity,
    _E: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var DeferredImpl = function() {
  this.resumes = undefined;
  this.effect = undefined;
};
DeferredImpl.prototype = DeferredProto;
var makeUnsafe2 = () => new DeferredImpl;
var _await = (self) => callbackNoSignal((resume) => {
  if (self.effect)
    return resume(self.effect);
  self.resumes ??= [];
  self.resumes.push(resume);
  return sync(() => {
    const resumes = self.resumes;
    if (resumes === undefined)
      return;
    const index = resumes.indexOf(resume);
    if (index >= 0)
      resumes.splice(index, 1);
  });
}, self);
var doneUnsafe = (self, effect) => {
  if (self.effect)
    return false;
  self.effect = effect;
  if (self.resumes) {
    const resumes = self.resumes;
    self.resumes = undefined;
    for (let i = 0;i < resumes.length; i++) {
      resumes[i](effect);
    }
  }
  return true;
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/References.js
var CurrentLogAnnotations2 = CurrentLogAnnotations;
var CurrentLogSpans2 = CurrentLogSpans;
var CurrentStackFrame2 = CurrentStackFrame;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Scope.js
var Scope = scopeTag;
var makeUnsafe3 = scopeMakeUnsafe;
var provide = provideScope;
var forkUnsafe2 = scopeForkUnsafe;
var close = scopeClose;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Layer.js
var TypeId7 = "~effect/Layer";
var MemoMapTypeId = "~effect/Layer/MemoMap";
var makeMemoMapEntry = (memoMap, layer) => {
  const entry = {
    observers: 0,
    deferred: makeUnsafe2(),
    scope: makeUnsafe3(),
    finalizer: (exit2) => suspend(() => {
      if (--entry.observers > 0)
        return void_;
      memoMap.map.delete(layer);
      return close(entry.scope, exit2);
    })
  };
  return entry;
};
var memoMapObserve = (entry, scope2) => {
  if (scope2.state._tag === "Closed")
    return false;
  entry.observers++;
  scopeAddFinalizerUnsafe(scope2, {}, entry.finalizer);
  return true;
};
var isLayer = (u) => hasProperty2(u, TypeId7);
var LayerProto = {
  [TypeId7]: {
    _ROut: identity,
    _E: identity,
    _RIn: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var fromBuildUnsafe = (build) => {
  const self = Object.create(LayerProto);
  self.build = build;
  return self;
};
var fromBuild = (build) => fromBuildUnsafe((memoMap, scope2) => {
  const layerScope = forkUnsafe2(scope2);
  return onExit(build(memoMap, layerScope), (exit2) => exit2._tag === "Failure" ? close(layerScope, exit2) : void_);
});
var fromBuildMemo = (build) => {
  const self = fromBuild((memoMap, scope2) => memoMap.getOrElseMemoize(self, scope2, build));
  return self;
};

class MemoMapImpl {
  get [MemoMapTypeId]() {
    return MemoMapTypeId;
  }
  parent;
  fresh;
  constructor(parent, fresh) {
    this.parent = parent;
    this.fresh = fresh;
  }
  map = /* @__PURE__ */ new Map;
  get(layer, scope2) {
    const local = this.map.get(layer);
    if (local) {
      memoMapObserve(local, scope2);
      return local.deferred.effect ?? _await(local.deferred);
    }
    if (this.fresh?.has(layer))
      return;
    return this.parent?.get(layer, scope2);
  }
  getOrElseMemoize(layer, scope2, build) {
    return suspend(() => {
      let deferred;
      return onExitPrimitive(suspend(() => {
        const existing = this.get(layer, scope2);
        if (existing)
          return existing;
        const entry = makeMemoMapEntry(this, layer);
        if (!memoMapObserve(entry, scope2))
          return build(this, scope2);
        deferred = entry.deferred;
        this.map.set(layer, entry);
        return build(this, entry.scope);
      }), (exit2) => {
        if (deferred)
          doneUnsafe(deferred, exit2);
      });
    });
  }
}
var makeMemoMapUnsafe = () => new MemoMapImpl;
var forkMemoMapUnsafe = (parent, options) => new MemoMapImpl(parent, options?.fresh ? new Set(options.fresh) : undefined);
var makeMemoMap = /* @__PURE__ */ sync(makeMemoMapUnsafe);
var forkMemoMap = (parent, options) => sync(() => forkMemoMapUnsafe(parent, options));

class CurrentMemoMap extends (/* @__PURE__ */ Service()("effect/Layer/CurrentMemoMap")) {
  static forkOrCreate(self, options) {
    const current = getOrUndefined2(self, CurrentMemoMap);
    return current ? forkMemoMapUnsafe(current, options) : makeMemoMapUnsafe();
  }
}
var buildWithMemoMap = /* @__PURE__ */ dual(3, (self, memoMap, scope2) => provideService(map3(suspend(() => self.build(memoMap, scope2)), add(CurrentMemoMap, memoMap)), CurrentMemoMap, memoMap));
var build = (self) => withFiber((fiber2) => buildWithMemoMap(self, CurrentMemoMap.forkOrCreate(fiber2.context), getUnsafe(fiber2.context, Scope)));
var buildWithScope = /* @__PURE__ */ dual(2, (self, scope2) => withFiber((fiber2) => buildWithMemoMap(self, CurrentMemoMap.forkOrCreate(fiber2.context), scope2)));
var succeed5 = function() {
  if (arguments.length === 1) {
    return (resource) => succeedContext(make2(arguments[0], resource));
  }
  return succeedContext(make2(arguments[0], arguments[1]));
};
var succeedContext = (context2) => fromBuildUnsafe(constant(succeed3(context2)));
var empty4 = /* @__PURE__ */ succeedContext(/* @__PURE__ */ empty());
var sync2 = function() {
  if (arguments.length === 1) {
    return (evaluate2) => syncContext(() => make2(arguments[0], evaluate2()));
  }
  return syncContext(() => make2(arguments[0], arguments[1]()));
};
var syncContext = (evaluate2) => fromBuildMemo(constant(sync(evaluate2)));
var effect = function() {
  if (arguments.length === 1) {
    return (effect2) => effectImpl(arguments[0], effect2);
  }
  return effectImpl(arguments[0], arguments[1]);
};
var effectImpl = (service2, effect2) => effectContext(map3(effect2, (value) => make2(service2, value)));
var effectContext = (effect2) => fromBuildMemo((_, scope2) => provide(effect2, scope2));
var effectDiscard = (effect2) => effectContext(as(effect2, empty()));
var suspend2 = (evaluate2) => fromBuildMemo((memoMap, scope2) => suspend(() => evaluate2().build(memoMap, scope2)));
var unwrapKey = /* @__PURE__ */ Service("effect/Layer/unwrap");
var unwrap = (self) => flatMap2(effect(unwrapKey)(self), get(unwrapKey));
var mergeAllEffect = (layers, memoMap, scope2) => {
  const parentScope = forkUnsafe2(scope2, "parallel");
  return forEach(layers, (layer) => layer.build(memoMap, forkUnsafe2(parentScope, "sequential")), {
    concurrency: layers.length
  }).pipe(map3((context2) => mergeAll(...context2)));
};
var mergeAll2 = (...layers) => fromBuildMemo((memoMap, scope2) => mergeAllEffect(layers, memoMap, scope2));
var merge2 = /* @__PURE__ */ dual(2, (self, that) => mergeAll2(self, ...Array.isArray(that) ? that : [that]));
var provideWith = (self, that, f) => fromBuildMemo((memoMap, scope2) => flatMap(Array.isArray(that) ? mergeAllEffect(that, memoMap, scope2) : that.build(memoMap, scope2), (context2) => self.build(memoMap, scope2).pipe(provideContext(context2), map3((merged) => f(merged, context2)))));
var provide2 = /* @__PURE__ */ dual(2, (self, that) => provideWith(self, that, identity));
var provideMerge = /* @__PURE__ */ dual(2, (self, that) => provideWith(self, that, (self2, that2) => merge(that2, self2)));
var flatMap2 = /* @__PURE__ */ dual(2, (self, f) => fromBuild((memoMap, scope2) => flatMap(self.build(memoMap, scope2), (context2) => f(context2).build(memoMap, scope2))));
var tap2 = /* @__PURE__ */ dual(2, (self, f) => fromBuild((memoMap, scope2) => flatMap(self.build(memoMap, scope2), (context2) => provide(as(f(context2), context2), scope2))));
var tapError2 = /* @__PURE__ */ dual(2, (self, f) => fromBuild((memoMap, scope2) => catch_(self.build(memoMap, scope2), (error) => provide(andThen(f(error), fail3(error)), scope2))));
var tapCause2 = /* @__PURE__ */ dual(2, (self, f) => fromBuild((memoMap, scope2) => catchCause(self.build(memoMap, scope2), (cause) => provide(andThen(f(cause), failCause(cause)), scope2))));
var orDie2 = (self) => fromBuildUnsafe((memoMap, scope2) => orDie(self.build(memoMap, scope2)));
var catch_2 = /* @__PURE__ */ dual(2, (self, onError2) => fromBuildUnsafe((memoMap, scope2) => catch_(self.build(memoMap, scope2), (e) => onError2(e).build(memoMap, scope2))));
var catchTag2 = /* @__PURE__ */ dual(3, (self, k, f) => fromBuildUnsafe((memoMap, scope2) => catchTag(self.build(memoMap, scope2), k, (error) => f(error).build(memoMap, scope2))));
var catchCause2 = /* @__PURE__ */ dual(2, (self, onError2) => fromBuildUnsafe((memoMap, scope2) => catchCause(self.build(memoMap, scope2), (cause) => onError2(cause).build(memoMap, scope2))));
var updateService2 = /* @__PURE__ */ dual(3, (layer, service2, f) => provide2(layer, effect(service2, map3(service2, f))));
var fresh = (self) => fromBuildUnsafe((_, scope2) => self.build(makeMemoMapUnsafe(), scope2));
var launch = (self) => scoped(andThen(build(self), never));
var mock = function() {
  if (arguments.length === 1) {
    return (implementation) => mockImpl(arguments[0], implementation);
  }
  return mockImpl(arguments[0], arguments[1]);
};
var mockImpl = (service2, implementation) => succeed5(service2)(new Proxy({
  ...implementation
}, {
  get(target, prop, _receiver) {
    if (prop in target) {
      return target[prop];
    }
    const prevLimit = getStackTraceLimit();
    setStackTraceLimit(2);
    const error = new Error(`${service2.key}: Unimplemented method "${prop.toString()}"`);
    setStackTraceLimit(prevLimit);
    error.name = "UnimplementedError";
    return makeUnimplemented(error);
  },
  has: constTrue
}));
var makeUnimplemented = (error) => {
  const dead = Object.assign(die(error), {
    [StreamTypeId]: StreamTypeId,
    channel: {
      [ChannelTypeId]: ChannelTypeId,
      transform: () => succeed3(dead),
      pipe() {
        return pipeArguments(this, arguments);
      }
    },
    [ChannelTypeId]: ChannelTypeId,
    transform: () => succeed3(dead)
  });
  function unimplemented() {
    return dead;
  }
  Object.assign(unimplemented, dead);
  Object.setPrototypeOf(unimplemented, Object.getPrototypeOf(dead));
  return unimplemented;
};
var StreamTypeId = "~effect/Stream";
var ChannelTypeId = "~effect/Channel";
var satisfiesSuccessType = () => (layer) => layer;
var satisfiesErrorType = () => (layer) => layer;
var satisfiesServicesType = () => (layer) => layer;
var span = (name, options) => {
  options = addSpanStackTrace(options);
  return effect(ParentSpan, options?.onEnd ? tap(makeSpanScoped(name, options), (span2) => addFinalizer((exit2) => options.onEnd(span2, exit2))) : makeSpanScoped(name, options));
};
var parentSpan = (span2) => succeedContext(ParentSpan.context(span2));
var withSpan2 = function() {
  const dataFirst = typeof arguments[0] !== "string";
  const name = dataFirst ? arguments[1] : arguments[0];
  const options = addSpanStackTrace(dataFirst ? arguments[2] : arguments[1]);
  if (dataFirst) {
    const self = arguments[0];
    return unwrap(map3(options?.onEnd !== undefined ? tap(makeSpanScoped(name, options), (span2) => addFinalizer((exit2) => options.onEnd(span2, exit2))) : makeSpanScoped(name, options), (span2) => withParentSpan2(self, span2, options)));
  }
  return (self) => unwrap(map3(options?.onEnd !== undefined ? tap(makeSpanScoped(name, options), (span2) => addFinalizer((exit2) => options.onEnd(span2, exit2))) : makeSpanScoped(name, options), (span2) => withParentSpan2(self, span2, options)));
};
var withParentSpan2 = function() {
  const dataFirst = isLayer(arguments[0]);
  const span2 = dataFirst ? arguments[1] : arguments[0];
  let options = dataFirst ? arguments[2] : arguments[1];
  let provideStackFrame = identity;
  if (span2._tag === "Span") {
    options = addSpanStackTrace(options);
    provideStackFrame = provideSpanStackFrame2(span2.name, options?.captureStackTrace);
  }
  const parentSpanLayer = parentSpan(span2);
  if (dataFirst) {
    return provide2(provideStackFrame(arguments[0]), parentSpanLayer);
  }
  return (self) => provide2(provideStackFrame(self), parentSpanLayer);
};
var provideSpanStackFrame2 = (name, stack) => {
  stack = typeof stack === "function" ? stack : constUndefined;
  return updateService2(CurrentStackFrame2, (parent) => ({
    name,
    stack,
    parent
  }));
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Pull.js
var catchDone = /* @__PURE__ */ dual(2, (effect2, f) => catchCauseFilter(effect2, filterDoneLeftover, (l) => f(l)));
var isDoneFailure = (failure) => failure._tag === "Fail" && isDone2(failure.error);
var filterDone = (cause) => {
  let done3;
  let hasFailure = false;
  for (const reason of cause.reasons) {
    if (isDoneFailure(reason)) {
      done3 ??= reason.error;
    } else if (reason._tag !== "Interrupt") {
      hasFailure = true;
    }
  }
  if (done3 === undefined)
    return fail2(cause);
  return hasFailure ? fail2(fromReasons(cause.reasons.filter((reason) => !isDoneFailure(reason)))) : succeed2(done3);
};
var filterDoneLeftover = (cause) => {
  const done3 = filterDone(cause);
  return isFailure2(done3) ? done3 : succeed2(done3.success.value);
};
var matchEffect2 = /* @__PURE__ */ dual(2, (self, options) => matchCauseEffect(self, {
  onSuccess: options.onSuccess,
  onFailure: (cause) => {
    const halt = filterDone(cause);
    return !isFailure2(halt) ? options.onDone(halt.success.value) : options.onFailure(halt.failure);
  }
}));

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Schedule.js
var TypeId8 = "~effect/Schedule";
var CurrentMetadata = /* @__PURE__ */ Reference("effect/Schedule/CurrentMetadata", {
  defaultValue: /* @__PURE__ */ constant({
    input: undefined,
    output: undefined,
    duration: zero,
    attempt: 0,
    start: 0,
    now: 0,
    elapsed: 0,
    elapsedSincePrevious: 0
  })
});
var ScheduleProto = {
  [TypeId8]: {
    _Out: identity,
    _In: identity,
    _Env: identity
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var isSchedule = (u) => hasProperty2(u, TypeId8);
var fromStep = (step) => {
  const self = Object.create(ScheduleProto);
  self.step = step;
  return self;
};
var metadataFn = () => {
  let n = 0;
  let previous;
  let start;
  return (now, input) => {
    if (start === undefined)
      start = now;
    const elapsed = now - start;
    const elapsedSincePrevious = previous === undefined ? 0 : now - previous;
    previous = now;
    return {
      input,
      attempt: ++n,
      start,
      now,
      elapsed,
      elapsedSincePrevious
    };
  };
};
var fromStepWithMetadata = (step) => fromStep(map3(step, (f) => {
  const meta = metadataFn();
  return (now, input) => f(meta(now, input));
}));
var toStep = (schedule) => catchCause(schedule.step, (cause) => succeed3(() => failCause(cause)));
var toStepWithMetadata = (schedule) => clockWith((clock) => map3(toStep(schedule), (step) => {
  const metaFn = metadataFn();
  return (input) => suspend(() => {
    const now = clock.currentTimeMillisUnsafe();
    return flatMap(step(now, input), ([output, duration]) => {
      const meta = metaFn(now, input);
      meta.output = output;
      meta.duration = duration;
      return as(sleep(duration), meta);
    });
  });
}));
var passthrough = (self) => fromStep(map3(toStep(self), (step) => (now, input) => matchEffect2(step(now, input), {
  onSuccess: (result2) => succeed3([input, result2[1]]),
  onFailure: failCause,
  onDone: () => done2(input)
})));
var recurs = (times) => while_(forever2, ({
  attempt
}) => succeed3(attempt <= times));
var spaced = (duration) => {
  const decoded = fromInputUnsafe(duration);
  return fromStepWithMetadata(succeed3((meta) => succeed3([meta.attempt - 1, decoded])));
};
var while_ = /* @__PURE__ */ dual(2, (self, predicate) => fromStep(map3(toStep(self), (step) => {
  const meta = metadataFn();
  return (now, input) => flatMap(step(now, input), (result2) => {
    const [output, duration] = result2;
    const eff = predicate({
      ...meta(now, input),
      output,
      duration
    });
    return flatMap(isEffect(eff) ? eff : succeed3(eff), (check) => check ? succeed3(result2) : done2(output));
  });
})));
var forever2 = /* @__PURE__ */ spaced(zero);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/ExecutionPlan.js
var TypeId9 = "~effect/ExecutionPlan";
var Proto2 = {
  [TypeId9]: TypeId9,
  get captureRequirements() {
    const self = this;
    return contextWith((context2) => succeed3(makeProto(self.steps.map((step) => ({
      ...step,
      while: step.while ? (input) => provideContext(step.while(input), context2) : undefined,
      schedule: step.schedule ? fromStep(provideContext(map3(toStep(step.schedule), (next) => (now, input) => provideContext(next(now, input), context2)), context2)) : undefined,
      provide: isLayer(step.provide) ? provide2(step.provide, succeedContext(context2)) : step.provide
    })))));
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var makeProto = (steps) => {
  const self = Object.create(Proto2);
  self.steps = steps;
  return self;
};
var CurrentMetadata2 = /* @__PURE__ */ Reference("effect/ExecutionPlan/CurrentMetadata", {
  defaultValue: /* @__PURE__ */ constant({
    attempt: 0,
    stepIndex: 0
  })
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/layer.js
var provideLayer = (self, layer, options) => scopedWith((scope2) => flatMap(options?.local ? buildWithMemoMap(layer, makeMemoMapUnsafe(), scope2) : buildWithScope(layer, scope2), (context2) => provideContext(self, context2)));
var provide3 = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, source, options) => isContext(source) ? provideContext(self, source) : provideLayer(self, Array.isArray(source) ? mergeAll2(...source) : source, options));

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/schedule.js
var repeatOrElse = /* @__PURE__ */ dual(3, (self, schedule, orElse) => flatMap(toStepWithMetadata(schedule), (step) => {
  let meta = CurrentMetadata.defaultValue();
  const loop = (input) => matchEffect2(step(input), {
    onSuccess(meta_) {
      meta = meta_;
      return flatMap(provideService(self, CurrentMetadata, meta), loop);
    },
    onFailure: failCause,
    onDone: succeed3
  });
  return catchCauseFilter(flatMap(provideService(self, CurrentMetadata, meta), loop), findRecoverableError, (error) => orElse(error, meta.attempt === 0 ? none2() : some2(meta)));
}));
var retryOrElse = /* @__PURE__ */ dual(3, (self, policy, orElse) => flatMap(toStepWithMetadata(policy), (step) => {
  let meta = CurrentMetadata.defaultValue();
  let lastError;
  const loop = catchCauseFilter(suspend(() => provideService(self, CurrentMetadata, meta)), findRecoverableError, (error) => {
    lastError = error;
    return flatMap(step(error), (meta_) => {
      meta = meta_;
      return loop;
    });
  });
  return catchDone(loop, (out) => internalCall(() => orElse(lastError, out)));
}));
var repeat = /* @__PURE__ */ dual(2, (self, options) => {
  const schedule = typeof options === "function" ? options(identity) : isSchedule(options) ? options : buildFromOptions(options);
  return repeatOrElse(self, schedule, fail3);
});
var retry = /* @__PURE__ */ dual(2, (self, options) => {
  const schedule = typeof options === "function" ? options(identity) : isSchedule(options) ? options : buildFromOptions(options);
  return retryOrElse(self, schedule, fail3);
});
var scheduleFrom = /* @__PURE__ */ dual(3, (self, initial, schedule) => flatMap(toStepWithMetadata(schedule), (step) => {
  const loop = (input) => matchEffect2(step(input), {
    onSuccess: (meta) => flatMap(provideService(self, CurrentMetadata, meta), loop),
    onFailure: failCause,
    onDone: succeed3
  });
  return loop(initial);
}));
var passthroughForever = /* @__PURE__ */ passthrough(forever2);
var buildFromOptions = (options) => {
  let schedule = options.schedule ? passthrough(options.schedule) : passthroughForever;
  if (options.while) {
    schedule = while_(schedule, ({
      input
    }) => {
      const applied = options.while(input);
      return isEffect(applied) ? applied : succeed3(applied);
    });
  }
  if (options.until) {
    schedule = while_(schedule, ({
      input
    }) => {
      const applied = options.until(input);
      return isEffect(applied) ? map3(applied, (b) => !b) : succeed3(!applied);
    });
  }
  if (options.times !== undefined) {
    schedule = while_(schedule, ({
      attempt
    }) => succeed3(attempt <= options.times));
  }
  return schedule;
};

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/executionPlan.js
var makeEventEmitter = (onEvent, currentMetadata) => {
  let lastStepIndex = -1;
  let stepAttempt = 0;
  const emit = (event) => ignoreCause(onEvent(event));
  return {
    begin: clockWith((clock) => suspend(() => {
      const meta = currentMetadata();
      if (meta.stepIndex !== lastStepIndex) {
        lastStepIndex = meta.stepIndex;
        stepAttempt = 0;
      }
      stepAttempt++;
      const state = {
        attempt: meta.attempt,
        stepAttempt,
        stepIndex: meta.stepIndex,
        startNanos: clock.monotonicTimeNanosUnsafe()
      };
      return as(emit({
        _tag: "AttemptStart",
        attempt: state.attempt,
        stepAttempt: state.stepAttempt,
        stepIndex: state.stepIndex
      }), state);
    })),
    end: (state, exit2) => clockWith((clock) => {
      const duration = nanos(clock.monotonicTimeNanosUnsafe() - state.startNanos);
      return emit(exit2._tag === "Success" ? {
        _tag: "AttemptSuccess",
        attempt: state.attempt,
        stepAttempt: state.stepAttempt,
        stepIndex: state.stepIndex,
        duration
      } : {
        _tag: "AttemptFailure",
        attempt: state.attempt,
        stepAttempt: state.stepAttempt,
        stepIndex: state.stepIndex,
        duration,
        cause: exit2.cause
      });
    })
  };
};
var withExecutionPlan = /* @__PURE__ */ dual((args2) => isEffect(args2[0]), (self, plan, options) => suspend(() => {
  let i = 0;
  let meta = {
    attempt: 0,
    stepIndex: 0
  };
  const provideMeta = provideServiceEffect(CurrentMetadata2, sync(() => {
    meta = {
      attempt: meta.attempt + 1,
      stepIndex: i
    };
    return meta;
  }));
  const emitter = options?.onEvent === undefined ? undefined : makeEventEmitter(options.onEvent, () => meta);
  const instrument = emitter === undefined ? identity : (attempt) => uninterruptibleMask((restore) => flatMap(emitter.begin, (state) => onExit(restore(attempt), (exit2) => emitter.end(state, exit2))));
  let result2;
  return flatMap(whileLoop({
    while: () => i < plan.steps.length && (result2 === undefined || isFailure2(result2)),
    body() {
      const step = plan.steps[i];
      let nextEffect = provideMeta(instrument(provide3(self, step.provide)));
      if (result2) {
        let attempted = false;
        const wrapped = nextEffect;
        nextEffect = suspend(() => {
          if (attempted)
            return wrapped;
          attempted = true;
          return fromResult(result2);
        });
        nextEffect = retry(nextEffect, scheduleFromStep(step, false));
      } else {
        const schedule = scheduleFromStep(step, true);
        nextEffect = schedule ? retry(nextEffect, schedule) : nextEffect;
      }
      return result(nextEffect);
    },
    step(result_) {
      result2 = result_;
      i++;
    }
  }), () => fromResult(result2));
}));
var scheduleFromStep = (step, first) => {
  if (!first) {
    return buildFromOptions({
      schedule: step.schedule ? step.schedule : step.attempts ? undefined : scheduleOnce,
      times: step.attempts,
      while: step.while
    });
  } else if (step.attempts === 1 || !(step.schedule || step.attempts)) {
    return;
  }
  return buildFromOptions({
    schedule: step.schedule,
    while: step.while,
    times: step.attempts ? step.attempts - 1 : undefined
  });
};
var scheduleOnce = /* @__PURE__ */ recurs(1);

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/MutableHashMap.js
var TypeId10 = "~effect/MutableHashMap";
var MutableHashMapProto = {
  [TypeId10]: TypeId10,
  [Symbol.iterator]() {
    return this.backing[Symbol.iterator]();
  },
  toString() {
    return `MutableHashMap(${format(Array.from(this))})`;
  },
  toJSON() {
    return {
      _id: "MutableHashMap",
      values: toJson(Array.from(this))
    };
  },
  [NodeInspectSymbol]() {
    return this.toJSON();
  },
  pipe() {
    return pipeArguments(this, arguments);
  }
};
var empty5 = () => {
  const self = Object.create(MutableHashMapProto);
  self.backing = new Map;
  self.buckets = new Map;
  return self;
};
var get2 = /* @__PURE__ */ dual(2, (self, key) => {
  if (self.backing.has(key)) {
    return some2(self.backing.get(key));
  } else if (isSimpleKey(key)) {
    return none2();
  }
  const hash2 = hash(key);
  const bucket = self.buckets.get(hash2);
  if (bucket === undefined) {
    return none2();
  }
  return getFromBucket(self, bucket, key);
});
var isSimpleKey = (u) => typeof u !== "object" && typeof u !== "function";
var getFromBucket = (self, bucket, key) => {
  for (let i = 0, len = bucket.length;i < len; i++) {
    if (equals(key, bucket[i])) {
      const refKey = bucket[i];
      return some2(self.backing.get(refKey));
    }
  }
  return none2();
};
var has = /* @__PURE__ */ dual(2, (self, key) => isSome2(get2(self, key)));
var set = /* @__PURE__ */ dual(3, (self, key, value) => {
  if (self.backing.has(key) || isSimpleKey(key)) {
    self.backing.set(key, value);
    return self;
  }
  const hash2 = hash(key);
  const bucket = self.buckets.get(hash2);
  if (bucket === undefined) {
    self.buckets.set(hash2, [key]);
    self.backing.set(key, value);
    return self;
  }
  let refKey = getRefKey(bucket, key);
  if (refKey === undefined) {
    bucket.push(key);
    refKey = key;
  }
  self.backing.set(refKey, value);
  return self;
});
var getRefKey = (bucket, key) => {
  for (let i = 0, len = bucket.length;i < len; i++) {
    if (equals(key, bucket[i])) {
      return bucket[i];
    }
  }
};
var remove = /* @__PURE__ */ dual(2, (self, key_) => {
  if (isSimpleKey(key_)) {
    self.backing.delete(key_);
    return self;
  }
  const hash2 = hash(key_);
  const bucket = self.buckets.get(hash2);
  if (bucket === undefined) {
    return self;
  }
  for (let i = 0, len = bucket.length;i < len; i++) {
    const bkey = bucket[i];
    if (bkey === key_ || equals(key_, bkey)) {
      self.backing.delete(bkey);
      bucket.splice(i, 1);
      break;
    }
  }
  if (bucket.length === 0) {
    self.buckets.delete(hash2);
  }
  return self;
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Request.js
var TypeId11 = "~effect/Request";
var requestVariance = /* @__PURE__ */ byReferenceUnsafe({
  _E: (_) => _,
  _A: (_) => _,
  _R: (_) => _
});
var RequestPrototype = {
  ...StructuralProto,
  [TypeId11]: requestVariance
};
var makeEntry = (options) => options;

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/internal/request.js
var request = /* @__PURE__ */ dual(2, (self, resolver) => {
  const withResolver = (resolver2) => callback((resume) => {
    const entry = addEntry(resolver2, self, resume, getCurrentFiber());
    return maybeRemoveEntry(resolver2, entry);
  });
  return isEffect(resolver) ? flatMap(resolver, withResolver) : withResolver(resolver);
});
var requestUnsafe = (self, options) => {
  const entry = addEntry(options.resolver, self, options.onExit, {
    context: options.context,
    cache: {
      scheduler: get(options.context, Scheduler)
    }
  });
  return () => removeEntryUnsafe(options.resolver, entry);
};
var equalBatchKeys = /* @__PURE__ */ new WeakSet;
var makeBatchMap = (resolver) => {
  if (!equalBatchKeys.has(resolver.batchKey))
    return new Map;
  const map6 = empty5();
  return {
    get: (key) => getOrUndefined(get2(map6, key)),
    has: (key) => has(map6, key),
    set: (key, batch) => set(map6, key, batch),
    delete: (key) => remove(map6, key)
  };
};
var pendingBatches = /* @__PURE__ */ new WeakMap;
var makeBatch = (key, context2, resolver, map6) => {
  const batch = {
    key,
    context: context2,
    resolver,
    map: map6,
    entrySet: new Set,
    entries: new Set,
    delayEffect: flatMap(withFiber((delayFiber) => {
      batch.fiber = delayFiber;
      return batch.resolver.delay;
    }), (_) => runBatch(batch)),
    run: onExit(suspend(() => batch.resolver.runAll(Array.from(batch.entries), batch.key)), (exit2) => {
      for (const entry of batch.entrySet) {
        entry.completeUnsafe(exit2._tag === "Success" ? exitDie(new Error("Effect.request: RequestResolver did not complete request", {
          cause: entry.request
        })) : exit2);
      }
      batch.entries.clear();
      return void_;
    })
  };
  return batch;
};
var addEntry = (resolver, request2, resume, fiber2) => {
  let batchMap = pendingBatches.get(resolver);
  if (!batchMap) {
    batchMap = makeBatchMap(resolver);
    pendingBatches.set(resolver, batchMap);
  }
  let batch;
  let completed = false;
  const entry = makeEntry({
    request: request2,
    context: fiber2.context,
    uninterruptible: false,
    completeUnsafe(effect2) {
      if (completed)
        return;
      completed = true;
      if (batch && !batch.entrySet.delete(entry))
        return;
      resume(effect2);
    }
  });
  if (resolver.preCheck !== undefined && !resolver.preCheck(entry)) {
    return entry;
  }
  const key = resolver.batchKey(entry);
  batch = batchMap.get(key);
  const isNewBatch = batch === undefined;
  if (!batch) {
    batch = makeBatch(key, fiber2.context, resolver, batchMap);
    batchMap.set(key, batch);
  }
  batch.entrySet.add(entry);
  batch.entries.add(entry);
  if (isNewBatch) {
    const delayFiber = runForkWith(fiber2.context)(batch.delayEffect, {
      scheduler: fiber2.cache.scheduler
    });
    if (completed || batchMap.get(key) !== batch)
      return entry;
    batch.fiber = delayFiber;
  }
  if (batch.resolver.collectWhile(batch.entries))
    return entry;
  batch.fiber.interruptUnsafe(fiber2.id);
  runForkWith(batch.context)(runBatch(batch), {
    scheduler: get(batch.context, Scheduler)
  });
  return entry;
};
var removeEntryUnsafe = (resolver, entry) => {
  if (entry.uninterruptible)
    return;
  const batchMap = pendingBatches.get(resolver);
  if (!batchMap)
    return;
  const key = resolver.batchKey(entry);
  const batch = batchMap.get(key);
  if (!batch)
    return;
  if (!batch.entries.delete(entry))
    return;
  batch.entrySet.delete(entry);
  let fiber2;
  if (batch.entries.size === 0) {
    batchMap.delete(key);
    fiber2 = batch.fiber;
  }
  entry.completeUnsafe(exitInterrupt());
  fiber2?.interruptUnsafe();
};
var maybeRemoveEntry = (resolver, entry) => sync(() => removeEntryUnsafe(resolver, entry));
function runBatch(batch) {
  if (!batch.map.has(batch.key))
    return void_;
  batch.map.delete(batch.key);
  return batch.run;
}

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Metric.js
var CurrentMetricAttributesKey = "effect/Metric/CurrentMetricAttributes";
var CurrentMetricAttributes = /* @__PURE__ */ Reference(CurrentMetricAttributesKey, {
  defaultValue: () => ({})
});
var MetricRegistryKey = "effect/Metric/MetricRegistry";
var MetricRegistry = /* @__PURE__ */ Reference(MetricRegistryKey, {
  defaultValue: () => new Map
});
var TypeId12 = "~effect/Metric";

class Metric$ {
  [TypeId12] = TypeId12;
  #extraAttributes;
  #series;
  #cache;
  id;
  description;
  attributes;
  constructor(id, description, attributes) {
    this.id = id;
    this.description = description;
    this.attributes = attributes;
  }
  valueUnsafe(context2) {
    return this.run("get", undefined, context2, this);
  }
  modifyUnsafe(input, context2) {
    return this.run("modify", input, context2, this);
  }
  updateUnsafe(input, context2) {
    return this.run("update", input, context2, this);
  }
  run(op, input, context2, slot) {
    const hooks = this.hook(context2, slot);
    return op === "get" ? hooks.get(context2) : hooks[op](input, context2);
  }
  hook(context2, slot) {
    const series = this.series(context2, slot);
    const registry = get(context2, MetricRegistry);
    let metadata = registry.get(series.key);
    if (isUndefined(metadata)) {
      metadata = this.metadata(series, this.createHooks());
      registry.set(series.key, metadata);
    }
    return metadata.hooks;
  }
  removeUnsafe(context2) {
    get(context2, MetricRegistry).delete(this.series(context2).key);
  }
  registerUnsafe(context2, hooks) {
    const series = this.series(context2);
    const key = series.key;
    const registry = get(context2, MetricRegistry);
    const metadata = this.metadata(series, {
      get: hooks.get,
      update: constVoid,
      modify: constVoid
    });
    registry.set(key, metadata);
    return {
      remove() {
        if (registry.get(key) === metadata) {
          registry.delete(key);
        }
      }
    };
  }
  series(context2, slot = this) {
    const extraAttributes = get(context2, CurrentMetricAttributes);
    if (extraAttributes !== slot.#extraAttributes) {
      slot.#extraAttributes = extraAttributes;
      const extra = {
        ...extraAttributes
      };
      const seen2 = JSON.stringify(extra);
      const cache = this.#cache ??= new Map;
      let series = cache.get(seen2);
      if (series === undefined) {
        const merged = mergeAttributes(this.attributes, extra);
        series = {
          key: makeKey(this, merged),
          attributes: seen2 === "{}" ? this.attributes : merged
        };
        if (cache.size >= 1024)
          cache.clear();
        cache.set(seen2, series);
      }
      slot.#series = series;
    }
    return slot.#series;
  }
  metadata(series, hooks) {
    return {
      id: this.id,
      type: this.type,
      description: this.description,
      attributes: series.attributes,
      hooks
    };
  }
  pipe() {
    return pipeArguments(this, arguments);
  }
}
var bigint03 = /* @__PURE__ */ BigInt(0);

class CounterMetric extends Metric$ {
  type = "Counter";
  #bigint;
  #incremental;
  constructor(id, options) {
    super(id, options?.description, attributesToRecord(options?.attributes));
    this.#bigint = options?.bigint ?? false;
    this.#incremental = options?.incremental ?? false;
  }
  createHooks() {
    let count = this.#bigint ? bigint03 : 0;
    const canUpdate = this.#incremental ? this.#bigint ? (value) => value >= bigint03 : (value) => value >= 0 : (_value) => true;
    const update = (value) => {
      if (canUpdate(value)) {
        count = count + value;
      }
    };
    return makeHooks(() => ({
      count,
      incremental: this.#incremental
    }), update);
  }
}

class GaugeMetric extends Metric$ {
  type = "Gauge";
  #bigint;
  constructor(id, options) {
    super(id, options?.description, attributesToRecord(options?.attributes));
    this.#bigint = options?.bigint ?? false;
  }
  createHooks() {
    let value = this.#bigint ? BigInt(0) : 0;
    const update = (input) => {
      value = input;
    };
    const modify = (input) => {
      value = value + input;
    };
    return makeHooks(() => ({
      value
    }), update, modify);
  }
}

class FrequencyMetric extends Metric$ {
  type = "Frequency";
  #preregisteredWords;
  constructor(id, options) {
    super(id, options?.description, attributesToRecord(options?.attributes));
    this.#preregisteredWords = options?.preregisteredWords;
  }
  createHooks() {
    const occurrences = new Map;
    if (isNotUndefined(this.#preregisteredWords)) {
      for (const word of this.#preregisteredWords) {
        occurrences.set(word, 0);
      }
    }
    const update = (word) => {
      const count = occurrences.get(word) ?? 0;
      occurrences.set(word, count + 1);
    };
    return makeHooks(() => ({
      occurrences: new Map(occurrences)
    }), update);
  }
}

class HistogramMetric extends Metric$ {
  type = "Histogram";
  #boundaries;
  constructor(id, options) {
    super(id, options?.description, attributesToRecord(options?.attributes));
    this.#boundaries = options.boundaries;
  }
  createHooks() {
    const bounds = this.#boundaries;
    const size = bounds.length;
    const values = new Uint32Array(size + 1);
    const boundaries = new Float64Array(size);
    let count = 0;
    let sum2 = 0;
    let min2 = Number.MAX_VALUE;
    let max2 = -Number.MAX_VALUE;
    map(sort(bounds, Number2), (n, i) => {
      boundaries[i] = n;
    });
    const update = (value) => {
      let from = 0;
      let to = size;
      while (from !== to) {
        const mid = Math.floor(from + (to - from) / 2);
        const boundary = boundaries[mid];
        if (value <= boundary) {
          to = mid;
        } else {
          from = mid;
        }
        if (to === from + 1) {
          if (value <= boundaries[from]) {
            to = from;
          } else {
            from = to;
          }
        }
      }
      values[from] = values[from] + 1;
      count = count + 1;
      sum2 = sum2 + value;
      if (value < min2) {
        min2 = value;
      }
      if (value > max2) {
        max2 = value;
      }
    };
    const getBuckets = () => {
      const builder = allocate(size);
      let cumulated = 0;
      for (let i = 0;i < size; i++) {
        const boundary = boundaries[i];
        const value = values[i];
        cumulated = cumulated + value;
        builder[i] = [boundary, cumulated];
      }
      return builder;
    };
    return makeHooks(() => ({
      buckets: getBuckets(),
      count,
      min: min2,
      max: max2,
      sum: sum2
    }), update);
  }
}

class SummaryMetric extends Metric$ {
  type = "Summary";
  #maxAge;
  #maxSize;
  #quantiles;
  constructor(id, options) {
    super(id, options?.description, attributesToRecord(options?.attributes));
    this.#maxAge = Math.max(toMillis(fromInputUnsafe(options.maxAge)), 0);
    this.#maxSize = options.maxSize;
    this.#quantiles = options.quantiles;
  }
  createHooks() {
    const sortedQuantiles = sort(this.#quantiles, Number2);
    const observations = allocate(this.#maxSize);
    for (const quantile of this.#quantiles) {
      if (!(quantile >= 0 && quantile <= 1)) {
        throw new Error(`Quantile must be between 0 and 1, found: ${quantile}`);
      }
    }
    let head2 = 0;
    let count = 0;
    let sum2 = 0;
    let min2 = Number.MAX_VALUE;
    let max2 = -Number.MAX_VALUE;
    const snapshot = (now) => {
      const builder = [];
      let i = 0;
      while (i < this.#maxSize) {
        const observation = observations[i];
        if (isNotUndefined(observation)) {
          const [timestamp, value] = observation;
          const age = now - timestamp;
          if (age >= 0 && age <= this.#maxAge) {
            builder.push(value);
          }
        }
        i = i + 1;
      }
      const samples = sort(builder, Number2);
      const sampleSize = samples.length;
      if (sampleSize === 0) {
        return sortedQuantiles.map((q) => [q, undefined]);
      }
      return sortedQuantiles.map((q) => {
        if (q <= 0)
          return [q, samples[0]];
        if (q >= 1)
          return [q, samples[sampleSize - 1]];
        const index = Math.ceil(q * sampleSize) - 1;
        return [q, samples[index]];
      });
    };
    const observe = (value, timestamp) => {
      if (this.#maxSize > 0) {
        const target = head2 % this.#maxSize;
        observations[target] = [timestamp, value];
        head2 = head2 + 1;
      }
      count = count + 1;
      sum2 = sum2 + value;
      if (value < min2) {
        min2 = value;
      }
      if (value > max2) {
        max2 = value;
      }
    };
    const get3 = (context2) => {
      const clock = get(context2, ClockRef);
      const quantiles = snapshot(clock.currentTimeMillisUnsafe());
      return {
        quantiles,
        count,
        min: min2,
        max: max2,
        sum: sum2
      };
    };
    const update = ([value, timestamp]) => observe(value, timestamp);
    return makeHooks(get3, update);
  }
}
var update = /* @__PURE__ */ dual(2, (self, input) => withFiberSucceed((fiber2) => self.updateUnsafe(input, fiber2.context)));
function makeKey(metric, attributes) {
  const entries = Object.entries(attributes).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  return JSON.stringify([metric.type, metric.id, metric.description, entries]);
}
function makeHooks(get3, update2, modify) {
  return {
    get: get3,
    update: update2,
    modify: modify ?? update2
  };
}
function mergeAttributes(self, other) {
  return {
    ...attributesToRecord(self),
    ...attributesToRecord(other)
  };
}
function attributesToRecord(attributes) {
  if (isNotUndefined(attributes) && Array.isArray(attributes)) {
    return attributes.reduce((acc, [key, value]) => {
      assignProperty(acc, key, value);
      return acc;
    }, {});
  }
  return attributes;
}

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Supervisor.js
var Supervisor = /* @__PURE__ */ Reference(SupervisorKey, {
  defaultValue: constUndefined
});
var CombinedTypeId = "~effect/Supervisor/Combined";

class Combined {
  [CombinedTypeId] = CombinedTypeId;
  members;
  constructor(members) {
    this.members = members;
  }
  onStart(fiber2, parent) {
    for (const member of this.members)
      member.onStart(fiber2, parent);
  }
  onEnd(fiber2, exit2) {
    for (const member of this.members)
      member.onEnd(fiber2, exit2);
  }
  onBlock(fiber2, blockedOn) {
    for (const member of this.members)
      member.onBlock(fiber2, blockedOn);
  }
  onUnblock(fiber2) {
    for (const member of this.members)
      member.onUnblock(fiber2);
  }
}
var membersOf = (supervisor) => hasProperty2(supervisor, CombinedTypeId) ? supervisor.members : [supervisor];
var combine4 = /* @__PURE__ */ dual(2, (outer, inner) => {
  const members = membersOf(outer);
  const added = membersOf(inner).filter((member) => !members.includes(member));
  return added.length === 0 ? outer : new Combined([...members, ...added]);
});

// node_modules/.bun/effect@4.2.1/node_modules/effect/dist/Effect.js
var TypeId13 = EffectTypeId;
var isEffect2 = isEffect;
var all2 = all;
var partition3 = partition2;
var reduce2 = reduce;
var validate2 = validate;
var findFirst2 = findFirst;
var findFirstFilter2 = findFirstFilter;
var forEach2 = forEach;
var head2 = head;
var whileLoop2 = whileLoop;
var promise2 = promise;
var tryPromise2 = tryPromise;
var succeed6 = succeed3;
var succeedNone2 = succeedNone;
var succeedSome2 = succeedSome;
var suspend3 = suspend;
var sync3 = sync;
var void_3 = void_;
var undefined_2 = undefined_;
var callback2 = callback;
var never2 = never;
var Do2 = Do;
var bindTo3 = bindTo2;
var let_3 = let_2;
var bind3 = bind2;
var gen2 = gen;
var fail6 = fail3;
var failSync2 = failSync;
var failCause3 = failCause;
var failCauseSync2 = failCauseSync;
var die4 = die;
var try_2 = try_;
var yieldNow2 = yieldNow;
var yieldNowWith2 = yieldNowWith;
var withFiber2 = withFiber;
var withFiberSucceed2 = withFiberSucceed;
var fromResult2 = fromResult;
var fromOption3 = fromOption2;
var transposeOption2 = transposeOption;
var fromNullishOr2 = fromNullishOr;
var flatMap3 = flatMap;
var flatten3 = flatten2;
var andThen2 = andThen;
var tap3 = tap;
var result2 = result;
var option2 = option;
var exit2 = exit;
var map6 = map3;
var as2 = as;
var asSome2 = asSome;
var asVoid3 = asVoid;
var flip2 = flip;
var zip2 = zip;
var zipWith2 = zipWith;
var catch_3 = catch_;
var catchTag3 = catchTag;
var catchTags2 = catchTags;
var catchReason2 = catchReason;
var catchReasons2 = catchReasons;
var unwrapReason2 = unwrapReason;
var catchCause3 = catchCause;
var catchDefect2 = catchDefect;
var catchIf2 = catchIf;
var catchFilter2 = catchFilter;
var catchNoSuchElement2 = catchNoSuchElement;
var catchCauseIf2 = catchCauseIf;
var catchCauseFilter2 = catchCauseFilter;
var mapError4 = mapError2;
var mapBoth3 = mapBoth;
var orDie3 = orDie;
var tapError3 = tapError;
var tapErrorTag2 = tapErrorTag;
var tapCause3 = tapCause;
var tapCauseIf2 = tapCauseIf;
var tapCauseFilter2 = tapCauseFilter;
var tapDefect2 = tapDefect;
var eventually2 = eventually;
var retry2 = retry;
var retryOrElse2 = retryOrElse;
var sandbox2 = sandbox;
var ignore2 = ignore;
var ignoreCause2 = ignoreCause;
var withExecutionPlan2 = withExecutionPlan;
var withErrorReporting2 = withErrorReporting;
var orElseSucceed2 = orElseSucceed;
var firstSuccessOf2 = firstSuccessOf;
var timeout2 = timeout;
var timeoutOption2 = timeoutOption;
var timeoutOrElse2 = timeoutOrElse;
var delay2 = delay;
var sleep2 = sleep;
var timed2 = timed;
var raceAll2 = raceAll;
var raceAllFirst2 = raceAllFirst;
var race2 = race;
var raceFirst2 = raceFirst;
var filter4 = filter2;
var filterMap2 = filterMap;
var filterMapEffect2 = filterMapEffect;
var filterOrElse2 = filterOrElse;
var filterMapOrElse2 = filterMapOrElse;
var filterOrFail2 = filterOrFail;
var filterMapOrFail2 = filterMapOrFail;
var when2 = when;
var match5 = match3;
var matchEager2 = matchEager;
var matchCause2 = matchCause;
var matchCauseEager2 = matchCauseEager;
var matchCauseEffectEager2 = matchCauseEffectEager;
var matchCauseEffect2 = matchCauseEffect;
var matchEffect3 = matchEffect;
var isFailure5 = isFailure3;
var isSuccess5 = isSuccess3;
var context2 = context;
var contextWith2 = contextWith;
var provide4 = provide3;
var provideContext2 = provideContext;
var setContext2 = setContext;
var service2 = service;
var serviceOption2 = serviceOption;
var updateContext2 = updateContext;
var updateService3 = updateService;
var updateServiceScoped2 = updateServiceScoped;
var provideService2 = provideService;
var provideServiceEffect2 = provideServiceEffect;
var scope2 = scope;
var scoped2 = scoped;
var scopedWith2 = scopedWith;
var acquireRelease2 = acquireRelease;
var acquireDisposable2 = acquireDisposable;
var acquireUseRelease2 = acquireUseRelease;
var addFinalizer2 = addFinalizer;
var ensuring2 = ensuring;
var onError2 = onError;
var onErrorIf2 = onErrorIf;
var onErrorFilter2 = onErrorFilter;
var onExitPrimitive2 = onExitPrimitive;
var onExit2 = onExit;
var onExitIf2 = onExitIf;
var onExitFilter2 = onExitFilter;
var cached2 = cached;
var cachedWithTTL2 = cachedWithTTL;
var cachedInvalidateWithTTL2 = cachedInvalidateWithTTL;
var interrupt4 = interrupt;
var interruptible2 = interruptible;
var onInterrupt2 = onInterrupt;
var uninterruptible2 = uninterruptible;
var uninterruptibleMask2 = uninterruptibleMask;
var interruptibleMask2 = interruptibleMask;
var abortSignal2 = abortSignal;
var forever3 = forever;
var repeat2 = repeat;
var repeatOrElse2 = repeatOrElse;
var replicate2 = replicate;
var replicateEffect2 = replicateEffect;
var schedule = /* @__PURE__ */ dual(2, (self, schedule2) => scheduleFrom2(self, undefined, schedule2));
var scheduleFrom2 = scheduleFrom;
var tracer2 = tracer;
var withTracer2 = withTracer;
var withTracerEnabled2 = withTracerEnabled;
var withTracerTiming2 = withTracerTiming;
var annotateSpans2 = annotateSpans;
var annotateCurrentSpan2 = annotateCurrentSpan;
var currentSpan2 = currentSpan;
var currentParentSpan2 = currentParentSpan;
var spanAnnotations2 = spanAnnotations;
var spanLinks2 = spanLinks;
var linkSpans2 = linkSpans;
var makeSpan2 = makeSpan;
var makeSpanScoped2 = makeSpanScoped;
var useSpan2 = useSpan;
var withSpan3 = withSpan;
var withSpanScoped2 = withSpanScoped;
var withParentSpan3 = withParentSpan;
var request2 = request;
var requestUnsafe2 = requestUnsafe;
var forkChild2 = forkChild;
var forkIn2 = forkIn;
var forkScoped2 = forkScoped;
var forkDetach2 = forkDetach;
var awaitAllChildren2 = awaitAllChildren;
var fiber2 = fiber;
var fiberId2 = fiberId;
var runFork2 = runFork;
var runForkWith2 = runForkWith;
var runCallbackWith2 = runCallbackWith;
var runCallback2 = runCallback;
var runPromise2 = runPromise;
var runPromiseWith2 = runPromiseWith;
var runPromiseExit2 = runPromiseExit;
var runPromiseExitWith2 = runPromiseExitWith;
var runSync2 = runSync;
var runSyncWith2 = runSyncWith;
var runSyncExit2 = runSyncExit;
var runSyncExitWith2 = runSyncExitWith;
var fnUntraced2 = fnUntraced;
var fn2 = fn;
var clockWith2 = clockWith;
var logWithLevel2 = logWithLevel;
var log = /* @__PURE__ */ logWithLevel();
var logFatal = /* @__PURE__ */ logWithLevel("Fatal");
var logWarning = /* @__PURE__ */ logWithLevel("Warn");
var logError = /* @__PURE__ */ logWithLevel("Error");
var logInfo = /* @__PURE__ */ logWithLevel("Info");
var logDebug = /* @__PURE__ */ logWithLevel("Debug");
var logTrace = /* @__PURE__ */ logWithLevel("Trace");
var withLogger = /* @__PURE__ */ dual(2, (effect2, logger) => updateService(effect2, CurrentLoggers, (loggers) => new Set([...loggers, logger])));
var withSupervisor = /* @__PURE__ */ dual(2, (self, supervisor) => withFiber((fiber3) => {
  const current = fiber3.getRef(Supervisor);
  return flatMap(provideService(forkChild(self, {
    startImmediately: true,
    uninterruptible: "inherit"
  }), Supervisor, current === undefined ? supervisor : combine4(current, supervisor)), (child) => onInterrupt(fiberJoin(child), () => fiberInterrupt(child)));
}));
var annotateLogs = /* @__PURE__ */ dual((args2) => isEffect2(args2[0]), (effect2, ...args2) => updateService(effect2, CurrentLogAnnotations2, (annotations2) => {
  const newAnnotations = args2.length === 1 ? {
    ...annotations2,
    ...args2[0]
  } : {
    ...annotations2
  };
  if (args2.length === 1) {
    return newAnnotations;
  } else {
    assignProperty(newAnnotations, args2[0], args2[1]);
  }
  return newAnnotations;
}));
var annotateLogsScoped2 = annotateLogsScoped;
var withLogSpan = /* @__PURE__ */ dual(2, (effect2, label) => flatMap(currentTimeMillis, (now) => updateService(effect2, CurrentLogSpans2, (spans) => {
  const span2 = [label, now];
  return [span2, ...spans];
})));
var track = /* @__PURE__ */ dual((args2) => isEffect2(args2[0]), (self, metric, f) => onExit2(self, (exit3) => {
  const input = f === undefined ? exit3 : f(exit3);
  return update(metric, input);
}));
var trackSuccesses = /* @__PURE__ */ dual((args2) => isEffect2(args2[0]), (self, metric, f) => tap3(self, (value) => {
  const input = f === undefined ? value : f(value);
  return update(metric, input);
}));
var trackErrors = /* @__PURE__ */ dual((args2) => isEffect2(args2[0]), (self, metric, f) => tapError3(self, (error) => {
  const input = f === undefined ? error : f(error);
  return update(metric, input);
}));
var trackDefects = /* @__PURE__ */ dual((args2) => isEffect2(args2[0]), (self, metric, f) => tapDefect2(self, (defect) => {
  const input = f === undefined ? defect : f(defect);
  return update(metric, input);
}));
var trackDuration = /* @__PURE__ */ dual((args2) => isEffect2(args2[0]), (self, metric, f) => clockWith2((clock) => {
  const startTime = clock.monotonicTimeNanosUnsafe();
  return onExit2(self, () => {
    const endTime = clock.monotonicTimeNanosUnsafe();
    const duration = subtract(fromInputUnsafe(endTime), fromInputUnsafe(startTime));
    const input = f === undefined ? duration : f(duration);
    return update(metric, input);
  });
}));

class Transaction extends (/* @__PURE__ */ Service()("effect/Effect/Transaction")) {
}
var tx = (effect2) => withFiber2((fiber3) => {
  const state = getOrUndefined2(fiber3.context, Transaction);
  if (state && !completedTransactions.has(state)) {
    return effect2;
  }
  const clock = fiber3.getRef(ClockRef);
  const now = clock.currentTimeMillisUnsafe();
  const mutable = {
    journal: new Map,
    retry: false,
    attempt: 1,
    retryReason: undefined,
    start: now,
    now,
    elapsed: 0,
    elapsedSincePrevious: 0
  };
  let result3;
  return uninterruptibleMask2((restore) => {
    const run = restore(effect2).pipe(provideService2(Transaction, mutable), tapCause3((cause) => {
      if (!mutable.retry)
        return void_3;
      if (!hasInterruptsOnly(cause))
        return sync3(() => clearTransaction(mutable));
      return restore(awaitPendingTransaction(mutable));
    }), tap3(() => mutable.retry ? restore(awaitPendingTransaction(mutable)) : void_3), exit2);
    return flatMap3(whileLoop2({
      while: () => !result3,
      body: () => {
        if (mutable.attempt > 1) {
          stampTransaction(mutable, clock.currentTimeMillisUnsafe());
        }
        return run;
      },
      step(exit3) {
        if (mutable.retry || !isTransactionConsistent(mutable)) {
          mutable.attempt++;
          mutable.retryReason = mutable.retry ? "retry" : "conflict";
          return clearTransaction(mutable);
        }
        if (isSuccess4(exit3)) {
          commitTransaction(fiber3, mutable);
        }
        clearTransaction(mutable);
        completedTransactions.add(mutable);
        result3 = exit3;
      }
    }), () => result3);
  });
});
var completedTransactions = /* @__PURE__ */ new WeakSet;
var stampTransaction = (state, now) => {
  state.elapsedSincePrevious = now - state.now;
  state.now = now;
  state.elapsed = now - state.start;
};
var isTransactionConsistent = (state) => {
  for (const [ref, {
    version
  }] of state.journal) {
    if (ref.version !== version) {
      return false;
    }
  }
  return true;
};
var awaitPendingTransaction = (state) => {
  const refs = Array.from(state.journal.keys());
  return callbackNoSignal((resume) => {
    if (!isTransactionConsistent(state)) {
      return resume(void_3);
    }
    const key = {};
    const clearPending = () => {
      for (const clear of refs) {
        clear.pending.delete(key);
      }
    };
    const onCall = () => {
      clearPending();
      resume(void_3);
    };
    for (const ref of refs) {
      ref.pending.set(key, onCall);
    }
    return sync3(clearPending);
  }, refs);
};
function commitTransaction(fiber3, state) {
  for (const [ref, {
    value,
    written
  }] of state.journal) {
    if (!written)
      continue;
    if (!Object.is(value, ref.value)) {
      ref.version = ref.version + 1;
      ref.value = value;
    }
    for (const pending of ref.pending.values()) {
      fiber3.currentDispatcher.scheduleTask(pending, 0);
    }
    ref.pending.clear();
  }
}
function clearTransaction(state) {
  state.retry = false;
  state.journal.clear();
}
var txRetry = /* @__PURE__ */ flatMap3(Transaction, (state) => {
  const mutable = state;
  mutable.retry = true;
  return interrupt4;
});
var effectify = (fn3, onError3, onSyncError) => (...args2) => callback2((resume) => {
  let synchronous = true;
  let pending;
  try {
    fn3(...args2, (err, result3) => {
      const effect2 = err ? onError3 ? suspend3(() => fail6(onError3(err, args2))) : fail6(err) : succeed6(result3);
      if (synchronous) {
        pending ??= effect2;
      } else {
        resume(effect2);
      }
    });
  } catch (err) {
    pending = onSyncError ? fail6(onSyncError(err, args2)) : die4(err);
  }
  synchronous = false;
  if (pending) {
    resume(pending);
  }
});
var satisfiesSuccessType2 = () => (effect2) => effect2;
var satisfiesErrorType2 = () => (effect2) => effect2;
var satisfiesServicesType2 = () => (effect2) => effect2;
var mapEager2 = mapEager;
var mapErrorEager2 = mapErrorEager;
var mapBothEager2 = mapBothEager;
var flatMapEager2 = flatMapEager;
var catchEager2 = catchEager;
var fnUntracedEager2 = fnUntracedEager;
// packages/ops/src/op_error.ts
class OpError extends exports_Data.TaggedError("OpError") {
}
function causeText(value) {
  if (value === undefined)
    return;
  if (value instanceof OpError)
    return value.message;
  if (typeof value === "object" && value !== null) {
    if ("message" in value)
      return String(value.message);
    if ("stage" in value && "detail" in value && typeof value.detail === "string") {
      return value.detail;
    }
  }
  return String(value);
}
function opError(op, stage, cause) {
  const text = causeText(cause);
  return new OpError({ op, stage, cause, message: text !== undefined ? `${stage}: ${text}` : stage });
}
var failFor = (op) => (stage, cause) => opError(op, stage, cause);
function describeError(err) {
  if (err instanceof OpError)
    return err.message;
  if (typeof err === "object" && err !== null && "stage" in err && "detail" in err) {
    const o = err;
    if (typeof o.detail === "string")
      return `${String(o.stage)}: ${o.detail}`;
  }
  return err instanceof Error ? err.message : String(err);
}

// packages/ops/src/op.ts
function effectOp(spec) {
  return { ...spec, execute: (params, ctx) => exports_Effect.runPromise(spec.run(params, ctx)) };
}
var consoleLogger = {
  info: (m) => process.stderr.write(`${m}
`),
  warn: (m) => process.stderr.write(`warning: ${m}
`),
  error: (m) => process.stderr.write(`error: ${m}
`)
};
function createOpContext(projectRoot) {
  return {
    projectRoot: projectRoot ?? process.cwd(),
    logger: consoleLogger
  };
}
async function dispatchCli(op, params, ctx) {
  const exit3 = await exports_Effect.runPromiseExit(exports_Effect.suspend(() => op.run(params, ctx)));
  if (exports_Exit.isFailure(exit3)) {
    ctx.logger.error(describeError(exports_Cause.squash(exit3.cause)));
    return 1;
  }
  try {
    const text = op.format(exit3.value);
    if (text.length > 0)
      process.stdout.write(text + `
`);
    return op.exitCode?.(exit3.value) ?? 0;
  } catch (err) {
    ctx.logger.error(describeError(err));
    return 1;
  }
}
// packages/ops/src/op_effect.ts
import { access, readFile, writeFile } from "node:fs/promises";
var readText = (fail7, stage, path) => exports_Effect.tryPromise({ try: () => readFile(path, "utf8"), catch: (e) => fail7(stage, e) });
var writeText = (fail7, stage, path, data) => exports_Effect.tryPromise({ try: () => writeFile(path, data, "utf8"), catch: (e) => fail7(stage, e) });
var pathExists = (path) => exports_Effect.promise(() => access(path).then(() => true, () => false));
var stageOf = (stage, error) => typeof stage === "string" ? stage : stage(error);
var fromResult3 = (fail7, stage, result3) => result3.kind === "ok" ? exports_Effect.succeed(result3.value) : exports_Effect.fail(fail7(stageOf(stage, result3.error), result3.error));
// packages/ops/src/render/op.ts
import { resolve as resolve2 } from "node:path";

// packages/proto/src/util/result.ts
function Ok(value) {
  return { kind: "ok", value };
}
function Err(error) {
  return { kind: "err", error };
}

// packages/core/src/effect_compat.ts
var toPromiseResult = (effect2, options) => exports_Effect.runPromise(exports_Effect.match(effect2, { onSuccess: (value) => Ok(value), onFailure: (error) => Err(error) }), options);
var fromCoreResult = (result3) => result3.kind === "ok" ? exports_Effect.succeed(result3.value) : exports_Effect.fail(result3.error);

// packages/core/src/loaders/load_error.ts
class LoadError extends exports_Data.TaggedError("LoadError") {
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/names.js
function protoCamelCase(snakeCase) {
  let capNext = false;
  const b = [];
  for (let i = 0;i < snakeCase.length; i++) {
    let c = snakeCase.charAt(i);
    switch (c) {
      case "_":
        capNext = true;
        break;
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        b.push(c);
        capNext = false;
        break;
      default:
        if (capNext) {
          capNext = false;
          c = c.toUpperCase();
        }
        b.push(c);
        break;
    }
  }
  return b.join("");
}
function protoSnakeCase(lowerCamelCase) {
  return lowerCamelCase.replace(/[A-Z]/g, (letter) => "_" + letter.toLowerCase());
}
var reservedObjectProperties = new Set([
  "constructor",
  "toString",
  "toJSON",
  "valueOf"
]);
function safeObjectProperty(name) {
  return reservedObjectProperties.has(name) ? name + "$" : name;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wire/varint.js
function varint64read() {
  let lowBits = 0;
  let highBits = 0;
  for (let shift = 0;shift < 28; shift += 7) {
    let b = this.buf[this.pos++];
    lowBits |= (b & 127) << shift;
    if ((b & 128) == 0) {
      this.assertBounds();
      return [lowBits, highBits];
    }
  }
  let middleByte = this.buf[this.pos++];
  lowBits |= (middleByte & 15) << 28;
  highBits = (middleByte & 112) >> 4;
  if ((middleByte & 128) == 0) {
    this.assertBounds();
    return [lowBits, highBits];
  }
  for (let shift = 3;shift <= 31; shift += 7) {
    let b = this.buf[this.pos++];
    highBits |= (b & 127) << shift;
    if ((b & 128) == 0) {
      this.assertBounds();
      return [lowBits, highBits];
    }
  }
  throw new Error("invalid varint");
}
function varint64write(lo, hi, bytes) {
  for (let i = 0;i < 28; i = i + 7) {
    const shift = lo >>> i;
    const hasNext = !(shift >>> 7 == 0 && hi == 0);
    const byte = (hasNext ? shift | 128 : shift) & 255;
    bytes.push(byte);
    if (!hasNext) {
      return;
    }
  }
  const splitBits = lo >>> 28 & 15 | (hi & 7) << 4;
  const hasMoreBits = !(hi >> 3 == 0);
  bytes.push((hasMoreBits ? splitBits | 128 : splitBits) & 255);
  if (!hasMoreBits) {
    return;
  }
  for (let i = 3;i < 31; i = i + 7) {
    const shift = hi >>> i;
    const hasNext = !(shift >>> 7 == 0);
    const byte = (hasNext ? shift | 128 : shift) & 255;
    bytes.push(byte);
    if (!hasNext) {
      return;
    }
  }
  bytes.push(hi >>> 31 & 1);
}
var TWO_PWR_32_DBL = 4294967296;
function int64FromString(dec) {
  const minus = dec[0] === "-";
  if (minus) {
    dec = dec.slice(1);
  }
  const base = 1e6;
  let lowBits = 0;
  let highBits = 0;
  function add1e6digit(begin, end) {
    const digit1e6 = Number(dec.slice(begin, end));
    highBits *= base;
    lowBits = lowBits * base + digit1e6;
    if (lowBits >= TWO_PWR_32_DBL) {
      highBits = highBits + (lowBits / TWO_PWR_32_DBL | 0);
      lowBits = lowBits % TWO_PWR_32_DBL;
    }
  }
  add1e6digit(-24, -18);
  add1e6digit(-18, -12);
  add1e6digit(-12, -6);
  add1e6digit(-6);
  return minus ? negate(lowBits, highBits) : newBits(lowBits, highBits);
}
function int64ToString(lo, hi) {
  let bits = newBits(lo, hi);
  const negative = bits.hi & 2147483648;
  if (negative) {
    bits = negate(bits.lo, bits.hi);
  }
  const result3 = uInt64ToString(bits.lo, bits.hi);
  return negative ? "-" + result3 : result3;
}
function uInt64ToString(lo, hi) {
  ({ lo, hi } = toUnsigned(lo, hi));
  if (hi <= 2097151) {
    return String(TWO_PWR_32_DBL * hi + lo);
  }
  const low = lo & 16777215;
  const mid = (lo >>> 24 | hi << 8) & 16777215;
  const high = hi >> 16 & 65535;
  let digitA = low + mid * 6777216 + high * 6710656;
  let digitB = mid + high * 8147497;
  let digitC = high * 2;
  const base = 1e7;
  if (digitA >= base) {
    digitB += Math.floor(digitA / base);
    digitA %= base;
  }
  if (digitB >= base) {
    digitC += Math.floor(digitB / base);
    digitB %= base;
  }
  return digitC.toString() + decimalFrom1e7WithLeadingZeros(digitB) + decimalFrom1e7WithLeadingZeros(digitA);
}
function toUnsigned(lo, hi) {
  return { lo: lo >>> 0, hi: hi >>> 0 };
}
function newBits(lo, hi) {
  return { lo: lo | 0, hi: hi | 0 };
}
function negate(lowBits, highBits) {
  highBits = ~highBits;
  if (lowBits) {
    lowBits = ~lowBits + 1;
  } else {
    highBits += 1;
  }
  return newBits(lowBits, highBits);
}
var decimalFrom1e7WithLeadingZeros = (digit1e7) => {
  const partial = String(digit1e7);
  return "0000000".slice(partial.length) + partial;
};
function varint32write(value, bytes) {
  if (value >= 0) {
    while (value > 127) {
      bytes.push(value & 127 | 128);
      value = value >>> 7;
    }
    bytes.push(value);
  } else {
    for (let i = 0;i < 9; i++) {
      bytes.push(value & 127 | 128);
      value = value >> 7;
    }
    bytes.push(1);
  }
}
function varint32read() {
  let b = this.buf[this.pos++];
  let result3 = b & 127;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result3;
  }
  b = this.buf[this.pos++];
  result3 |= (b & 127) << 7;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result3;
  }
  b = this.buf[this.pos++];
  result3 |= (b & 127) << 14;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result3;
  }
  b = this.buf[this.pos++];
  result3 |= (b & 127) << 21;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result3;
  }
  b = this.buf[this.pos++];
  result3 |= (b & 15) << 28;
  for (let readBytes = 5;(b & 128) !== 0 && readBytes < 10; readBytes++)
    b = this.buf[this.pos++];
  if ((b & 128) != 0)
    throw new Error("invalid varint");
  this.assertBounds();
  return result3 >>> 0;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/proto-int64.js
var protoInt64 = /* @__PURE__ */ makeInt64Support();
function makeInt64Support() {
  const dv = new DataView(new ArrayBuffer(8));
  const ok = typeof BigInt === "function" && typeof dv.getBigInt64 === "function" && typeof dv.getBigUint64 === "function" && typeof dv.setBigInt64 === "function" && typeof dv.setBigUint64 === "function" && (!!globalThis.Deno || typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1");
  if (ok) {
    const MIN = BigInt("-9223372036854775808");
    const MAX = BigInt("9223372036854775807");
    const UMIN = BigInt("0");
    const UMAX = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: true,
      parse(value) {
        const bi = typeof value == "bigint" ? value : BigInt(value);
        if (bi > MAX || bi < MIN) {
          throw new Error(`invalid int64: ${value}`);
        }
        return bi;
      },
      uParse(value) {
        const bi = typeof value == "bigint" ? value : BigInt(value);
        if (bi > UMAX || bi < UMIN) {
          throw new Error(`invalid uint64: ${value}`);
        }
        return bi;
      },
      enc(value) {
        dv.setBigInt64(0, this.parse(value), true);
        return {
          lo: dv.getInt32(0, true),
          hi: dv.getInt32(4, true)
        };
      },
      uEnc(value) {
        dv.setBigInt64(0, this.uParse(value), true);
        return {
          lo: dv.getInt32(0, true),
          hi: dv.getInt32(4, true)
        };
      },
      dec(lo, hi) {
        dv.setInt32(0, lo, true);
        dv.setInt32(4, hi, true);
        return dv.getBigInt64(0, true);
      },
      uDec(lo, hi) {
        dv.setInt32(0, lo, true);
        dv.setInt32(4, hi, true);
        return dv.getBigUint64(0, true);
      }
    };
  }
  return {
    zero: "0",
    supported: false,
    parse(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertInt64String(value);
      return value;
    },
    uParse(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertUInt64String(value);
      return value;
    },
    enc(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertInt64String(value);
      return int64FromString(value);
    },
    uEnc(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertUInt64String(value);
      return int64FromString(value);
    },
    dec(lo, hi) {
      return int64ToString(lo, hi);
    },
    uDec(lo, hi) {
      return uInt64ToString(lo, hi);
    }
  };
}
function assertInt64String(value) {
  if (!/^-?[0-9]+$/.test(value)) {
    throw new Error("invalid int64: " + value);
  }
}
function assertUInt64String(value) {
  if (!/^[0-9]+$/.test(value)) {
    throw new Error("invalid uint64: " + value);
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/descriptors.js
var ScalarType;
(function(ScalarType2) {
  ScalarType2[ScalarType2["DOUBLE"] = 1] = "DOUBLE";
  ScalarType2[ScalarType2["FLOAT"] = 2] = "FLOAT";
  ScalarType2[ScalarType2["INT64"] = 3] = "INT64";
  ScalarType2[ScalarType2["UINT64"] = 4] = "UINT64";
  ScalarType2[ScalarType2["INT32"] = 5] = "INT32";
  ScalarType2[ScalarType2["FIXED64"] = 6] = "FIXED64";
  ScalarType2[ScalarType2["FIXED32"] = 7] = "FIXED32";
  ScalarType2[ScalarType2["BOOL"] = 8] = "BOOL";
  ScalarType2[ScalarType2["STRING"] = 9] = "STRING";
  ScalarType2[ScalarType2["BYTES"] = 12] = "BYTES";
  ScalarType2[ScalarType2["UINT32"] = 13] = "UINT32";
  ScalarType2[ScalarType2["SFIXED32"] = 15] = "SFIXED32";
  ScalarType2[ScalarType2["SFIXED64"] = 16] = "SFIXED64";
  ScalarType2[ScalarType2["SINT32"] = 17] = "SINT32";
  ScalarType2[ScalarType2["SINT64"] = 18] = "SINT64";
})(ScalarType || (ScalarType = {}));

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/scalar.js
function scalarEquals(type, a, b) {
  if (a === b) {
    return true;
  }
  if (type == ScalarType.BYTES) {
    if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) {
      return false;
    }
    if (a.length !== b.length) {
      return false;
    }
    for (let i = 0;i < a.length; i++) {
      if (a[i] !== b[i]) {
        return false;
      }
    }
    return true;
  }
  switch (type) {
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return a == b;
  }
  return false;
}
function scalarZeroValue(type, longAsString) {
  switch (type) {
    case ScalarType.STRING:
      return "";
    case ScalarType.BOOL:
      return false;
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return 0;
    case ScalarType.INT64:
    case ScalarType.UINT64:
    case ScalarType.SFIXED64:
    case ScalarType.FIXED64:
    case ScalarType.SINT64:
      return longAsString ? "0" : protoInt64.zero;
    case ScalarType.BYTES:
      return new Uint8Array(0);
    default:
      return 0;
  }
}
function isScalarZeroValue(type, value) {
  switch (type) {
    case ScalarType.BOOL:
      return value === false;
    case ScalarType.STRING:
      return value === "";
    case ScalarType.BYTES:
      return value instanceof Uint8Array && !value.byteLength;
    default:
      return value == 0;
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/unsafe.js
var IMPLICIT = 2;
var unsafeLocal = Symbol.for("reflect unsafe local");
function unsafeOneofCase(target, oneof) {
  const c = target[oneof.localName].case;
  if (c === undefined) {
    return c;
  }
  return oneof.fields.find((f) => f.localName === c);
}
function unsafeIsSet(target, field) {
  const name = field.localName;
  if (field.oneof) {
    return target[field.oneof.localName].case === name;
  }
  if (field.presence != IMPLICIT) {
    return target[name] !== undefined && Object.prototype.hasOwnProperty.call(target, name);
  }
  switch (field.fieldKind) {
    case "list":
      return target[name].length > 0;
    case "map":
      return Object.keys(target[name]).length > 0;
    case "scalar":
      return !isScalarZeroValue(field.scalar, target[name]);
    case "enum":
      return target[name] !== field.enum.values[0].number;
  }
  throw new Error("message field with implicit presence");
}
function unsafeIsSetExplicit(target, localName) {
  return Object.prototype.hasOwnProperty.call(target, localName) && target[localName] !== undefined;
}
function unsafeGet(target, field) {
  if (field.oneof) {
    const oneof = target[field.oneof.localName];
    if (oneof.case === field.localName) {
      return oneof.value;
    }
    return;
  }
  return target[field.localName];
}
function unsafeSet(target, field, value) {
  if (field.oneof) {
    target[field.oneof.localName] = {
      case: field.localName,
      value
    };
  } else {
    target[field.localName] = value;
  }
}
function unsafeClear(target, field) {
  const name = field.localName;
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    if (target[oneofLocalName].case === name) {
      target[oneofLocalName] = { case: undefined };
    }
  } else if (field.presence != IMPLICIT) {
    delete target[name];
  } else {
    switch (field.fieldKind) {
      case "map":
        target[name] = {};
        break;
      case "list":
        target[name] = [];
        break;
      case "enum":
        target[name] = field.enum.values[0].number;
        break;
      case "scalar":
        target[name] = scalarZeroValue(field.scalar, field.longAsString);
        break;
    }
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/restore-json-names.js
function restoreJsonNames(message) {
  for (const f of message.field) {
    if (!unsafeIsSetExplicit(f, "jsonName")) {
      f.jsonName = protoCamelCase(f.name);
    }
  }
  message.nestedType.forEach(restoreJsonNames);
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wire/text-format.js
function parseTextFormatEnumValue(descEnum, value) {
  const enumValue = descEnum.values.find((v) => v.name === value);
  if (!enumValue) {
    throw new Error(`cannot parse ${descEnum} default value: ${value}`);
  }
  return enumValue.number;
}
function parseTextFormatScalarValue(type, value) {
  switch (type) {
    case ScalarType.STRING:
      return value;
    case ScalarType.BYTES: {
      const u = unescapeBytesDefaultValue(value);
      if (u === false) {
        throw new Error(`cannot parse ${ScalarType[type]} default value: ${value}`);
      }
      return u;
    }
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return protoInt64.parse(value);
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      return protoInt64.uParse(value);
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      switch (value) {
        case "inf":
          return Number.POSITIVE_INFINITY;
        case "-inf":
          return Number.NEGATIVE_INFINITY;
        case "nan":
          return Number.NaN;
        default:
          return parseFloat(value);
      }
    case ScalarType.BOOL:
      return value === "true";
    case ScalarType.INT32:
    case ScalarType.UINT32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
      return parseInt(value, 10);
  }
}
function unescapeBytesDefaultValue(str) {
  const b = [];
  const input = {
    tail: str,
    c: "",
    next() {
      if (this.tail.length == 0) {
        return false;
      }
      this.c = this.tail[0];
      this.tail = this.tail.substring(1);
      return true;
    },
    take(n) {
      if (this.tail.length >= n) {
        const r = this.tail.substring(0, n);
        this.tail = this.tail.substring(n);
        return r;
      }
      return false;
    }
  };
  while (input.next()) {
    switch (input.c) {
      case "\\":
        if (input.next()) {
          switch (input.c) {
            case "\\":
              b.push(input.c.charCodeAt(0));
              break;
            case "b":
              b.push(8);
              break;
            case "f":
              b.push(12);
              break;
            case "n":
              b.push(10);
              break;
            case "r":
              b.push(13);
              break;
            case "t":
              b.push(9);
              break;
            case "v":
              b.push(11);
              break;
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7": {
              const s = input.c;
              const t = input.take(2);
              if (t === false) {
                return false;
              }
              const n = parseInt(s + t, 8);
              if (Number.isNaN(n)) {
                return false;
              }
              b.push(n);
              break;
            }
            case "x": {
              const s = input.c;
              const t = input.take(2);
              if (t === false) {
                return false;
              }
              const n = parseInt(s + t, 16);
              if (Number.isNaN(n)) {
                return false;
              }
              b.push(n);
              break;
            }
            case "u": {
              const s = input.c;
              const t = input.take(4);
              if (t === false) {
                return false;
              }
              const n = parseInt(s + t, 16);
              if (Number.isNaN(n)) {
                return false;
              }
              const chunk = new Uint8Array(4);
              const view = new DataView(chunk.buffer);
              view.setInt32(0, n, true);
              b.push(chunk[0], chunk[1], chunk[2], chunk[3]);
              break;
            }
            case "U": {
              const s = input.c;
              const t = input.take(8);
              if (t === false) {
                return false;
              }
              const tc = protoInt64.uEnc(s + t);
              const chunk = new Uint8Array(8);
              const view = new DataView(chunk.buffer);
              view.setInt32(0, tc.lo, true);
              view.setInt32(4, tc.hi, true);
              b.push(chunk[0], chunk[1], chunk[2], chunk[3], chunk[4], chunk[5], chunk[6], chunk[7]);
              break;
            }
          }
        }
        break;
      default:
        b.push(input.c.charCodeAt(0));
    }
  }
  return new Uint8Array(b);
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/nested-types.js
function* nestedTypes(desc) {
  switch (desc.kind) {
    case "file":
      for (const message of desc.messages) {
        yield message;
        yield* nestedTypes(message);
      }
      yield* desc.enums;
      yield* desc.services;
      yield* desc.extensions;
      break;
    case "message":
      for (const message of desc.nestedMessages) {
        yield message;
        yield* nestedTypes(message);
      }
      yield* desc.nestedEnums;
      yield* desc.nestedExtensions;
      break;
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/registry.js
function createFileRegistry(...args2) {
  const registry = createBaseRegistry();
  if (!args2.length) {
    return registry;
  }
  if ("$typeName" in args2[0] && args2[0].$typeName == "google.protobuf.FileDescriptorSet") {
    for (const file of args2[0].file) {
      addFile(file, registry);
    }
    return registry;
  }
  if ("$typeName" in args2[0]) {
    let recurseDeps = function(file) {
      const deps = [];
      for (const protoFileName of file.dependency) {
        if (registry.getFile(protoFileName) != null) {
          continue;
        }
        if (seen2.has(protoFileName)) {
          continue;
        }
        const dep = resolve(protoFileName);
        if (!dep) {
          throw new Error(`Unable to resolve ${protoFileName}, imported by ${file.name}`);
        }
        if ("kind" in dep) {
          registry.addFile(dep, false, true);
        } else {
          seen2.add(dep.name);
          deps.push(dep);
        }
      }
      return deps.concat(...deps.map(recurseDeps));
    };
    const input = args2[0];
    const resolve = args2[1];
    const seen2 = new Set;
    for (const file of [input, ...recurseDeps(input)].reverse()) {
      addFile(file, registry);
    }
  } else {
    for (const fileReg of args2) {
      for (const file of fileReg.files) {
        registry.addFile(file);
      }
    }
  }
  return registry;
}
function createBaseRegistry() {
  const types2 = new Map;
  const extendees = new Map;
  const files = new Map;
  return {
    kind: "registry",
    types: types2,
    extendees,
    [Symbol.iterator]() {
      return types2.values();
    },
    get files() {
      return files.values();
    },
    addFile(file, skipTypes, withDeps) {
      files.set(file.proto.name, file);
      if (!skipTypes) {
        for (const type of nestedTypes(file)) {
          this.add(type);
        }
      }
      if (withDeps) {
        for (const f of file.dependencies) {
          this.addFile(f, skipTypes, withDeps);
        }
      }
    },
    add(desc) {
      if (desc.kind == "extension") {
        let numberToExt = extendees.get(desc.extendee.typeName);
        if (!numberToExt) {
          extendees.set(desc.extendee.typeName, numberToExt = new Map);
        }
        numberToExt.set(desc.number, desc);
      }
      types2.set(desc.typeName, desc);
    },
    get(typeName) {
      return types2.get(typeName);
    },
    getFile(fileName) {
      return files.get(fileName);
    },
    getMessage(typeName) {
      const t = types2.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "message" ? t : undefined;
    },
    getEnum(typeName) {
      const t = types2.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "enum" ? t : undefined;
    },
    getExtension(typeName) {
      const t = types2.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "extension" ? t : undefined;
    },
    getExtensionFor(extendee, no) {
      var _a;
      return (_a = extendees.get(extendee.typeName)) === null || _a === undefined ? undefined : _a.get(no);
    },
    getService(typeName) {
      const t = types2.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "service" ? t : undefined;
    }
  };
}
var EDITION_PROTO2 = 998;
var EDITION_PROTO3 = 999;
var EDITION_UNSTABLE = 9999;
var TYPE_STRING = 9;
var TYPE_GROUP = 10;
var TYPE_MESSAGE = 11;
var TYPE_BYTES = 12;
var TYPE_ENUM = 14;
var LABEL_REPEATED = 3;
var LABEL_REQUIRED = 2;
var JS_STRING = 1;
var IDEMPOTENCY_UNKNOWN = 0;
var EXPLICIT = 1;
var IMPLICIT2 = 2;
var LEGACY_REQUIRED = 3;
var PACKED = 1;
var DELIMITED = 2;
var OPEN = 1;
var VERIFY = 2;
var maximumEdition = 1001;
var featureDefaults = {
  998: {
    fieldPresence: 1,
    enumType: 2,
    repeatedFieldEncoding: 2,
    utf8Validation: 3,
    messageEncoding: 1,
    jsonFormat: 2,
    enforceNamingStyle: 2,
    defaultSymbolVisibility: 1
  },
  999: {
    fieldPresence: 2,
    enumType: 1,
    repeatedFieldEncoding: 1,
    utf8Validation: 2,
    messageEncoding: 1,
    jsonFormat: 1,
    enforceNamingStyle: 2,
    defaultSymbolVisibility: 1
  },
  1000: {
    fieldPresence: 1,
    enumType: 1,
    repeatedFieldEncoding: 1,
    utf8Validation: 2,
    messageEncoding: 1,
    jsonFormat: 1,
    enforceNamingStyle: 2,
    defaultSymbolVisibility: 1
  },
  1001: {
    fieldPresence: 1,
    enumType: 1,
    repeatedFieldEncoding: 1,
    utf8Validation: 2,
    messageEncoding: 1,
    jsonFormat: 1,
    enforceNamingStyle: 1,
    defaultSymbolVisibility: 2
  }
};
function addFile(proto, reg) {
  var _a, _b;
  const file = {
    kind: "file",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    edition: getFileEdition(proto),
    name: proto.name.replace(/\.proto$/, ""),
    dependencies: findFileDependencies(proto, reg),
    enums: [],
    messages: [],
    extensions: [],
    services: [],
    toString() {
      return `file ${proto.name}`;
    }
  };
  const mapEntriesStore = new Map;
  const mapEntries = {
    get(typeName) {
      return mapEntriesStore.get(typeName);
    },
    add(desc) {
      var _a2;
      assert(((_a2 = desc.proto.options) === null || _a2 === undefined ? undefined : _a2.mapEntry) === true);
      mapEntriesStore.set(desc.typeName, desc);
    }
  };
  for (const enumProto of proto.enumType) {
    addEnum(enumProto, file, undefined, reg);
  }
  for (const messageProto of proto.messageType) {
    addMessage(messageProto, file, undefined, reg, mapEntries);
  }
  for (const serviceProto of proto.service) {
    addService(serviceProto, file, reg);
  }
  addExtensions(file, reg);
  for (const mapEntry of mapEntriesStore.values()) {
    addFields(mapEntry, reg, mapEntries);
  }
  for (const message of file.messages) {
    addFields(message, reg, mapEntries);
    addExtensions(message, reg);
  }
  reg.addFile(file, true);
}
function addExtensions(desc, reg) {
  switch (desc.kind) {
    case "file":
      for (const proto of desc.proto.extension) {
        const ext = newField(proto, desc, reg);
        desc.extensions.push(ext);
        reg.add(ext);
      }
      break;
    case "message":
      for (const proto of desc.proto.extension) {
        const ext = newField(proto, desc, reg);
        desc.nestedExtensions.push(ext);
        reg.add(ext);
      }
      for (const message of desc.nestedMessages) {
        addExtensions(message, reg);
      }
      break;
  }
}
function addFields(message, reg, mapEntries) {
  const allOneofs = message.proto.oneofDecl.map((proto) => newOneof(proto, message));
  const oneofsSeen = new Set;
  for (const proto of message.proto.field) {
    const oneof = findOneof(proto, allOneofs);
    const field = newField(proto, message, reg, oneof, mapEntries);
    message.fields.push(field);
    message.field[field.localName] = field;
    if (oneof === undefined) {
      message.members.push(field);
    } else {
      oneof.fields.push(field);
      if (!oneofsSeen.has(oneof)) {
        oneofsSeen.add(oneof);
        message.members.push(oneof);
      }
    }
  }
  for (const oneof of allOneofs.filter((o) => oneofsSeen.has(o))) {
    message.oneofs.push(oneof);
  }
  for (const child of message.nestedMessages) {
    addFields(child, reg, mapEntries);
  }
}
function addEnum(proto, file, parent, reg) {
  var _a, _b, _c, _d, _e;
  const sharedPrefix = findEnumSharedPrefix(proto.name, proto.value);
  const desc = {
    kind: "enum",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    file,
    parent,
    open: true,
    name: proto.name,
    typeName: makeTypeName(proto, parent, file),
    value: {},
    values: [],
    sharedPrefix,
    toString() {
      return `enum ${this.typeName}`;
    }
  };
  desc.open = isEnumOpen(desc);
  reg.add(desc);
  for (const p of proto.value) {
    const name = p.name;
    desc.values.push(desc.value[p.number] = {
      kind: "enum_value",
      proto: p,
      deprecated: (_d = (_c = p.options) === null || _c === undefined ? undefined : _c.deprecated) !== null && _d !== undefined ? _d : false,
      parent: desc,
      name,
      localName: safeObjectProperty(sharedPrefix == undefined ? name : name.substring(sharedPrefix.length)),
      number: p.number,
      toString() {
        return `enum value ${desc.typeName}.${name}`;
      }
    });
  }
  ((_e = parent === null || parent === undefined ? undefined : parent.nestedEnums) !== null && _e !== undefined ? _e : file.enums).push(desc);
}
function addMessage(proto, file, parent, reg, mapEntries) {
  var _a, _b, _c, _d;
  const desc = {
    kind: "message",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    file,
    parent,
    name: proto.name,
    typeName: makeTypeName(proto, parent, file),
    fields: [],
    field: {},
    oneofs: [],
    members: [],
    nestedEnums: [],
    nestedMessages: [],
    nestedExtensions: [],
    toString() {
      return `message ${this.typeName}`;
    }
  };
  if (((_c = proto.options) === null || _c === undefined ? undefined : _c.mapEntry) === true) {
    mapEntries.add(desc);
  } else {
    ((_d = parent === null || parent === undefined ? undefined : parent.nestedMessages) !== null && _d !== undefined ? _d : file.messages).push(desc);
    reg.add(desc);
  }
  for (const enumProto of proto.enumType) {
    addEnum(enumProto, file, desc, reg);
  }
  for (const messageProto of proto.nestedType) {
    addMessage(messageProto, file, desc, reg, mapEntries);
  }
}
function addService(proto, file, reg) {
  var _a, _b;
  const desc = {
    kind: "service",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    file,
    name: proto.name,
    typeName: makeTypeName(proto, undefined, file),
    methods: [],
    method: {},
    toString() {
      return `service ${this.typeName}`;
    }
  };
  file.services.push(desc);
  reg.add(desc);
  for (const methodProto of proto.method) {
    const method = newMethod(methodProto, desc, reg);
    desc.methods.push(method);
    desc.method[method.localName] = method;
  }
}
function newMethod(proto, parent, reg) {
  var _a, _b, _c, _d;
  let methodKind;
  if (proto.clientStreaming && proto.serverStreaming) {
    methodKind = "bidi_streaming";
  } else if (proto.clientStreaming) {
    methodKind = "client_streaming";
  } else if (proto.serverStreaming) {
    methodKind = "server_streaming";
  } else {
    methodKind = "unary";
  }
  const input = reg.getMessage(trimLeadingDot(proto.inputType));
  const output = reg.getMessage(trimLeadingDot(proto.outputType));
  assert(input, `invalid MethodDescriptorProto: input_type ${proto.inputType} not found`);
  assert(output, `invalid MethodDescriptorProto: output_type ${proto.inputType} not found`);
  const name = proto.name;
  return {
    kind: "rpc",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    parent,
    name,
    localName: safeObjectProperty(name.length ? safeObjectProperty(name[0].toLowerCase() + name.substring(1)) : name),
    methodKind,
    input,
    output,
    idempotency: (_d = (_c = proto.options) === null || _c === undefined ? undefined : _c.idempotencyLevel) !== null && _d !== undefined ? _d : IDEMPOTENCY_UNKNOWN,
    toString() {
      return `rpc ${parent.typeName}.${name}`;
    }
  };
}
function newOneof(proto, parent) {
  return {
    kind: "oneof",
    proto,
    deprecated: false,
    parent,
    fields: [],
    name: proto.name,
    localName: safeObjectProperty(protoCamelCase(proto.name)),
    toString() {
      return `oneof ${parent.typeName}.${this.name}`;
    }
  };
}
function newField(proto, parentOrFile, reg, oneof, mapEntries) {
  var _a, _b, _c;
  const isExtension = mapEntries === undefined;
  const field = {
    kind: "field",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    name: proto.name,
    number: proto.number,
    scalar: undefined,
    message: undefined,
    enum: undefined,
    presence: getFieldPresence(proto, oneof, isExtension, parentOrFile),
    utf8Validation: isUtf8Validated(proto, parentOrFile),
    listKind: undefined,
    mapKind: undefined,
    mapKey: undefined,
    delimitedEncoding: undefined,
    packed: undefined,
    longAsString: false,
    getDefaultValue: undefined
  };
  if (isExtension) {
    const file = parentOrFile.kind == "file" ? parentOrFile : parentOrFile.file;
    const parent = parentOrFile.kind == "file" ? undefined : parentOrFile;
    const typeName = makeTypeName(proto, parent, file);
    field.kind = "extension";
    field.file = file;
    field.parent = parent;
    field.oneof = undefined;
    field.typeName = typeName;
    field.jsonName = `[${typeName}]`;
    field.toString = () => `extension ${typeName}`;
    const extendee = reg.getMessage(trimLeadingDot(proto.extendee));
    assert(extendee, `invalid FieldDescriptorProto: extendee ${proto.extendee} not found`);
    field.extendee = extendee;
  } else {
    const parent = parentOrFile;
    assert(parent.kind == "message");
    field.parent = parent;
    field.oneof = oneof;
    field.localName = oneof ? protoCamelCase(proto.name) : safeObjectProperty(protoCamelCase(proto.name));
    field.jsonName = proto.jsonName;
    field.toString = () => `field ${parent.typeName}.${proto.name}`;
  }
  const label = proto.label;
  const type = proto.type;
  const jstype = (_c = proto.options) === null || _c === undefined ? undefined : _c.jstype;
  if (label === LABEL_REPEATED) {
    const mapEntry = type == TYPE_MESSAGE ? mapEntries === null || mapEntries === undefined ? undefined : mapEntries.get(trimLeadingDot(proto.typeName)) : undefined;
    if (mapEntry) {
      field.fieldKind = "map";
      const { key, value } = findMapEntryFields(mapEntry);
      field.mapKey = key.scalar;
      field.mapKind = value.fieldKind;
      field.message = value.message;
      field.delimitedEncoding = false;
      field.enum = value.enum;
      field.scalar = value.scalar;
      return field;
    }
    field.fieldKind = "list";
    switch (type) {
      case TYPE_MESSAGE:
      case TYPE_GROUP:
        field.listKind = "message";
        field.message = reg.getMessage(trimLeadingDot(proto.typeName));
        assert(field.message);
        field.delimitedEncoding = isDelimitedEncoding(proto, parentOrFile);
        break;
      case TYPE_ENUM:
        field.listKind = "enum";
        field.enum = reg.getEnum(trimLeadingDot(proto.typeName));
        assert(field.enum);
        break;
      default:
        field.listKind = "scalar";
        field.scalar = type;
        field.longAsString = jstype == JS_STRING;
        break;
    }
    field.packed = isPackedField(proto, parentOrFile);
    return field;
  }
  switch (type) {
    case TYPE_MESSAGE:
    case TYPE_GROUP:
      field.fieldKind = "message";
      field.message = reg.getMessage(trimLeadingDot(proto.typeName));
      assert(field.message, `invalid FieldDescriptorProto: type_name ${proto.typeName} not found`);
      field.delimitedEncoding = isDelimitedEncoding(proto, parentOrFile);
      field.getDefaultValue = () => {
        return;
      };
      break;
    case TYPE_ENUM: {
      const enumeration = reg.getEnum(trimLeadingDot(proto.typeName));
      assert(enumeration !== undefined, `invalid FieldDescriptorProto: type_name ${proto.typeName} not found`);
      field.fieldKind = "enum";
      field.enum = reg.getEnum(trimLeadingDot(proto.typeName));
      field.getDefaultValue = () => {
        return unsafeIsSetExplicit(proto, "defaultValue") ? parseTextFormatEnumValue(enumeration, proto.defaultValue) : undefined;
      };
      break;
    }
    default: {
      field.fieldKind = "scalar";
      field.scalar = type;
      field.longAsString = jstype == JS_STRING;
      field.getDefaultValue = () => {
        return unsafeIsSetExplicit(proto, "defaultValue") ? parseTextFormatScalarValue(type, proto.defaultValue) : undefined;
      };
      break;
    }
  }
  return field;
}
function getFileEdition(proto) {
  switch (proto.syntax) {
    case "":
    case "proto2":
      return EDITION_PROTO2;
    case "proto3":
      return EDITION_PROTO3;
    case "editions":
      if (proto.edition === EDITION_UNSTABLE) {
        return maximumEdition;
      }
      if (proto.edition in featureDefaults) {
        return proto.edition;
      }
      throw new Error(`${proto.name}: unsupported edition`);
    default:
      throw new Error(`${proto.name}: unsupported syntax "${proto.syntax}"`);
  }
}
function findFileDependencies(proto, reg) {
  return proto.dependency.map((wantName) => {
    const dep = reg.getFile(wantName);
    if (!dep) {
      throw new Error(`Cannot find ${wantName}, imported by ${proto.name}`);
    }
    return dep;
  });
}
function findEnumSharedPrefix(enumName, values) {
  const prefix = camelToSnakeCase(enumName) + "_";
  for (const value of values) {
    if (!value.name.toLowerCase().startsWith(prefix)) {
      return;
    }
    const shortName = value.name.substring(prefix.length);
    if (shortName.length == 0) {
      return;
    }
    if (/^\d/.test(shortName)) {
      return;
    }
  }
  return prefix;
}
function camelToSnakeCase(camel) {
  return (camel.substring(0, 1) + camel.substring(1).replace(/[A-Z]/g, (c) => "_" + c)).toLowerCase();
}
function makeTypeName(proto, parent, file) {
  let typeName;
  if (parent) {
    typeName = `${parent.typeName}.${proto.name}`;
  } else if (file.proto.package.length > 0) {
    typeName = `${file.proto.package}.${proto.name}`;
  } else {
    typeName = `${proto.name}`;
  }
  return typeName;
}
function trimLeadingDot(typeName) {
  return typeName.startsWith(".") ? typeName.substring(1) : typeName;
}
function findOneof(proto, allOneofs) {
  if (!unsafeIsSetExplicit(proto, "oneofIndex")) {
    return;
  }
  if (proto.proto3Optional) {
    return;
  }
  const oneof = allOneofs[proto.oneofIndex];
  assert(oneof, `invalid FieldDescriptorProto: oneof #${proto.oneofIndex} for field #${proto.number} not found`);
  return oneof;
}
function getFieldPresence(proto, oneof, isExtension, parent) {
  if (proto.label == LABEL_REQUIRED) {
    return LEGACY_REQUIRED;
  }
  if (proto.label == LABEL_REPEATED) {
    return IMPLICIT2;
  }
  if (!!oneof || proto.proto3Optional) {
    return EXPLICIT;
  }
  if (isExtension) {
    return EXPLICIT;
  }
  const resolved = resolveFeature("fieldPresence", { proto, parent });
  if (resolved == IMPLICIT2 && (proto.type == TYPE_MESSAGE || proto.type == TYPE_GROUP)) {
    return EXPLICIT;
  }
  return resolved;
}
function isPackedField(proto, parent) {
  if (proto.label != LABEL_REPEATED) {
    return false;
  }
  switch (proto.type) {
    case TYPE_STRING:
    case TYPE_BYTES:
    case TYPE_GROUP:
    case TYPE_MESSAGE:
      return false;
  }
  const o = proto.options;
  if (o && unsafeIsSetExplicit(o, "packed")) {
    return o.packed;
  }
  return PACKED == resolveFeature("repeatedFieldEncoding", {
    proto,
    parent
  });
}
function findMapEntryFields(mapEntry) {
  const key = mapEntry.fields.find((f) => f.number === 1);
  const value = mapEntry.fields.find((f) => f.number === 2);
  assert(key && key.fieldKind == "scalar" && key.scalar != ScalarType.BYTES && key.scalar != ScalarType.FLOAT && key.scalar != ScalarType.DOUBLE && value && value.fieldKind != "list" && value.fieldKind != "map");
  return { key, value };
}
function isEnumOpen(desc) {
  var _a;
  return OPEN == resolveFeature("enumType", {
    proto: desc.proto,
    parent: (_a = desc.parent) !== null && _a !== undefined ? _a : desc.file
  });
}
function isDelimitedEncoding(proto, parent) {
  if (proto.type == TYPE_GROUP) {
    return true;
  }
  return DELIMITED == resolveFeature("messageEncoding", {
    proto,
    parent
  });
}
function isUtf8Validated(proto, parent) {
  return VERIFY == resolveFeature("utf8Validation", {
    proto,
    parent
  });
}
function resolveFeature(name, ref) {
  var _a, _b;
  const featureSet = (_a = ref.proto.options) === null || _a === undefined ? undefined : _a.features;
  if (featureSet) {
    const val = featureSet[name];
    if (val != 0) {
      return val;
    }
  }
  if ("kind" in ref) {
    if (ref.kind == "message") {
      return resolveFeature(name, (_b = ref.parent) !== null && _b !== undefined ? _b : ref.file);
    }
    const editionDefaults = featureDefaults[ref.edition];
    if (!editionDefaults) {
      throw new Error(`feature default for edition ${ref.edition} not found`);
    }
    return editionDefaults[name];
  }
  return resolveFeature(name, ref.parent);
}
function assert(condition, msg) {
  if (!condition) {
    throw new Error(msg);
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/boot.js
function boot(boot2) {
  const root = bootFileDescriptorProto(boot2);
  root.messageType.forEach(restoreJsonNames);
  const reg = createFileRegistry(root, () => {
    return;
  });
  return reg.getFile(root.name);
}
function bootFileDescriptorProto(init) {
  const proto = Object.create({
    syntax: "",
    edition: 0
  });
  return Object.assign(proto, Object.assign(Object.assign({ $typeName: "google.protobuf.FileDescriptorProto", dependency: [], publicDependency: [], weakDependency: [], optionDependency: [], service: [], extension: [] }, init), { messageType: init.messageType.map(bootDescriptorProto), enumType: init.enumType.map(bootEnumDescriptorProto) }));
}
function bootDescriptorProto(init) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const proto = Object.create({
    visibility: 0
  });
  return Object.assign(proto, {
    $typeName: "google.protobuf.DescriptorProto",
    name: init.name,
    field: (_b = (_a = init.field) === null || _a === undefined ? undefined : _a.map(bootFieldDescriptorProto)) !== null && _b !== undefined ? _b : [],
    extension: [],
    nestedType: (_d = (_c = init.nestedType) === null || _c === undefined ? undefined : _c.map(bootDescriptorProto)) !== null && _d !== undefined ? _d : [],
    enumType: (_f = (_e = init.enumType) === null || _e === undefined ? undefined : _e.map(bootEnumDescriptorProto)) !== null && _f !== undefined ? _f : [],
    extensionRange: (_h = (_g = init.extensionRange) === null || _g === undefined ? undefined : _g.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e))) !== null && _h !== undefined ? _h : [],
    oneofDecl: [],
    reservedRange: [],
    reservedName: []
  });
}
function bootFieldDescriptorProto(init) {
  const proto = Object.create({
    label: 1,
    typeName: "",
    extendee: "",
    defaultValue: "",
    oneofIndex: 0,
    jsonName: "",
    proto3Optional: false
  });
  return Object.assign(proto, Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, init), { options: init.options ? bootFieldOptions(init.options) : undefined }));
}
function bootFieldOptions(init) {
  var _a, _b, _c;
  const proto = Object.create({
    ctype: 0,
    packed: false,
    jstype: 0,
    lazy: false,
    unverifiedLazy: false,
    deprecated: false,
    weak: false,
    debugRedact: false,
    retention: 0
  });
  return Object.assign(proto, Object.assign(Object.assign({ $typeName: "google.protobuf.FieldOptions" }, init), { targets: (_a = init.targets) !== null && _a !== undefined ? _a : [], editionDefaults: (_c = (_b = init.editionDefaults) === null || _b === undefined ? undefined : _b.map((e) => Object.assign({ $typeName: "google.protobuf.FieldOptions.EditionDefault" }, e))) !== null && _c !== undefined ? _c : [], uninterpretedOption: [] }));
}
function bootEnumDescriptorProto(init) {
  const proto = Object.create({
    visibility: 0
  });
  return Object.assign(proto, {
    $typeName: "google.protobuf.EnumDescriptorProto",
    name: init.name,
    reservedName: [],
    reservedRange: [],
    value: init.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
  });
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wire/base64-encoding.js
function base64Decode(base64Str) {
  const table = getDecodeTable();
  let es = base64Str.length * 3 / 4;
  if (base64Str[base64Str.length - 2] == "=")
    es -= 2;
  else if (base64Str[base64Str.length - 1] == "=")
    es -= 1;
  let bytes = new Uint8Array(es), bytePos = 0, groupPos = 0, b, p = 0;
  for (let i = 0;i < base64Str.length; i++) {
    b = table[base64Str.charCodeAt(i)];
    if (b === undefined) {
      switch (base64Str[i]) {
        case "=":
          groupPos = 0;
        case `
`:
        case "\r":
        case "\t":
        case " ":
          continue;
        default:
          throw Error("invalid base64 string");
      }
    }
    switch (groupPos) {
      case 0:
        p = b;
        groupPos = 1;
        break;
      case 1:
        bytes[bytePos++] = p << 2 | (b & 48) >> 4;
        p = b;
        groupPos = 2;
        break;
      case 2:
        bytes[bytePos++] = (p & 15) << 4 | (b & 60) >> 2;
        p = b;
        groupPos = 3;
        break;
      case 3:
        bytes[bytePos++] = (p & 3) << 6 | b;
        groupPos = 0;
        break;
    }
  }
  if (groupPos == 1)
    throw Error("invalid base64 string");
  return bytes.subarray(0, bytePos);
}
function base64Encode(bytes, encoding = "std") {
  const table = getEncodeTable(encoding);
  const pad = encoding == "std";
  let base64 = "", groupPos = 0, b, p = 0;
  for (let i = 0;i < bytes.length; i++) {
    b = bytes[i];
    switch (groupPos) {
      case 0:
        base64 += table[b >> 2];
        p = (b & 3) << 4;
        groupPos = 1;
        break;
      case 1:
        base64 += table[p | b >> 4];
        p = (b & 15) << 2;
        groupPos = 2;
        break;
      case 2:
        base64 += table[p | b >> 6];
        base64 += table[b & 63];
        groupPos = 0;
        break;
    }
  }
  if (groupPos) {
    base64 += table[p];
    if (pad) {
      base64 += "=";
      if (groupPos == 1)
        base64 += "=";
    }
  }
  return base64;
}
var encodeTableStd;
var encodeTableUrl;
var decodeTable;
function getEncodeTable(encoding) {
  if (!encodeTableStd) {
    encodeTableStd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    encodeTableUrl = encodeTableStd.slice(0, -2).concat("-", "_");
  }
  return encoding == "url" ? encodeTableUrl : encodeTableStd;
}
function getDecodeTable() {
  if (!decodeTable) {
    decodeTable = [];
    const encodeTable = getEncodeTable("std");
    for (let i = 0;i < encodeTable.length; i++)
      decodeTable[encodeTable[i].charCodeAt(0)] = i;
    decodeTable[45] = encodeTable.indexOf("+");
    decodeTable[95] = encodeTable.indexOf("/");
  }
  return decodeTable;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/is-message.js
function isMessage(arg, schema) {
  const isMessage2 = arg !== null && typeof arg == "object" && "$typeName" in arg && typeof arg.$typeName == "string";
  if (!isMessage2) {
    return false;
  }
  if (schema === undefined) {
    return true;
  }
  return schema.typeName === arg.$typeName;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/error.js
var errorNames = [
  "FieldValueInvalidError",
  "FieldListRangeError",
  "ForeignFieldError"
];

class FieldError extends Error {
  constructor(fieldOrOneof, message, name = "FieldValueInvalidError") {
    super(message);
    this.name = name;
    this.field = () => fieldOrOneof;
  }
}
function isFieldError(arg) {
  return arg instanceof Error && errorNames.includes(arg.name) && "field" in arg && typeof arg.field == "function";
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/guard.js
function isObject(arg) {
  return arg !== null && typeof arg == "object" && !Array.isArray(arg);
}
function isReflectList(arg, field) {
  var _a, _b, _c, _d;
  if (isObject(arg) && unsafeLocal in arg && "add" in arg && "field" in arg && typeof arg.field == "function") {
    if (field !== undefined) {
      const a = field;
      const b = arg.field();
      return a.listKind == b.listKind && a.scalar === b.scalar && ((_a = a.message) === null || _a === undefined ? undefined : _a.typeName) === ((_b = b.message) === null || _b === undefined ? undefined : _b.typeName) && ((_c = a.enum) === null || _c === undefined ? undefined : _c.typeName) === ((_d = b.enum) === null || _d === undefined ? undefined : _d.typeName);
    }
    return true;
  }
  return false;
}
function isReflectMap(arg, field) {
  var _a, _b, _c, _d;
  if (isObject(arg) && unsafeLocal in arg && "has" in arg && "field" in arg && typeof arg.field == "function") {
    if (field !== undefined) {
      const a = field, b = arg.field();
      return a.mapKey === b.mapKey && a.mapKind == b.mapKind && a.scalar === b.scalar && ((_a = a.message) === null || _a === undefined ? undefined : _a.typeName) === ((_b = b.message) === null || _b === undefined ? undefined : _b.typeName) && ((_c = a.enum) === null || _c === undefined ? undefined : _c.typeName) === ((_d = b.enum) === null || _d === undefined ? undefined : _d.typeName);
    }
    return true;
  }
  return false;
}
function isReflectMessage(arg, messageDesc) {
  return isObject(arg) && unsafeLocal in arg && "desc" in arg && isObject(arg.desc) && arg.desc.kind === "message" && (messageDesc === undefined || arg.desc.typeName == messageDesc.typeName);
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wire/text-encoding.js
var symbol3 = Symbol.for("@bufbuild/protobuf/text-encoding");
function getTextEncoding() {
  if (globalThis[symbol3] == undefined) {
    const te = new globalThis.TextEncoder;
    const td = new globalThis.TextDecoder;
    let tdStrict;
    globalThis[symbol3] = {
      encodeUtf8(text) {
        return te.encode(text);
      },
      decodeUtf8(bytes, strict) {
        if (strict) {
          if (tdStrict === undefined) {
            tdStrict = new globalThis.TextDecoder("utf-8", { fatal: true });
          }
          return tdStrict.decode(bytes);
        }
        return td.decode(bytes);
      },
      checkUtf8(text) {
        try {
          encodeURIComponent(text);
          return true;
        } catch (_) {
          return false;
        }
      }
    };
  }
  return globalThis[symbol3];
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wire/binary-encoding.js
var WireType;
(function(WireType2) {
  WireType2[WireType2["Varint"] = 0] = "Varint";
  WireType2[WireType2["Bit64"] = 1] = "Bit64";
  WireType2[WireType2["LengthDelimited"] = 2] = "LengthDelimited";
  WireType2[WireType2["StartGroup"] = 3] = "StartGroup";
  WireType2[WireType2["EndGroup"] = 4] = "EndGroup";
  WireType2[WireType2["Bit32"] = 5] = "Bit32";
})(WireType || (WireType = {}));
var FLOAT32_MAX = 340282346638528860000000000000000000000;
var FLOAT32_MIN = -340282346638528860000000000000000000000;
var UINT32_MAX = 4294967295;
var INT32_MAX = 2147483647;
var INT32_MIN = -2147483648;

class BinaryWriter {
  constructor(encodeUtf8 = getTextEncoding().encodeUtf8) {
    this.encodeUtf8 = encodeUtf8;
    this.stack = [];
    this.chunks = [];
    this.buf = [];
  }
  finish() {
    if (this.buf.length) {
      this.chunks.push(new Uint8Array(this.buf));
      this.buf = [];
    }
    let len = 0;
    for (let i = 0;i < this.chunks.length; i++)
      len += this.chunks[i].length;
    let bytes = new Uint8Array(len);
    let offset = 0;
    for (let i = 0;i < this.chunks.length; i++) {
      bytes.set(this.chunks[i], offset);
      offset += this.chunks[i].length;
    }
    this.chunks = [];
    return bytes;
  }
  fork() {
    this.stack.push({ chunks: this.chunks, buf: this.buf });
    this.chunks = [];
    this.buf = [];
    return this;
  }
  join() {
    let chunk = this.finish();
    let prev = this.stack.pop();
    if (!prev)
      throw new Error("invalid state, fork stack empty");
    this.chunks = prev.chunks;
    this.buf = prev.buf;
    this.uint32(chunk.byteLength);
    return this.raw(chunk);
  }
  tag(fieldNo, type) {
    return this.uint32((fieldNo << 3 | type) >>> 0);
  }
  raw(chunk) {
    if (this.buf.length) {
      this.chunks.push(new Uint8Array(this.buf));
      this.buf = [];
    }
    this.chunks.push(chunk);
    return this;
  }
  uint32(value) {
    assertUInt32(value);
    while (value > 127) {
      this.buf.push(value & 127 | 128);
      value = value >>> 7;
    }
    this.buf.push(value);
    return this;
  }
  int32(value) {
    assertInt32(value);
    varint32write(value, this.buf);
    return this;
  }
  bool(value) {
    this.buf.push(value ? 1 : 0);
    return this;
  }
  bytes(value) {
    this.uint32(value.byteLength);
    return this.raw(value);
  }
  string(value) {
    let chunk = this.encodeUtf8(value);
    this.uint32(chunk.byteLength);
    return this.raw(chunk);
  }
  float(value) {
    assertFloat32(value);
    let chunk = new Uint8Array(4);
    new DataView(chunk.buffer).setFloat32(0, value, true);
    return this.raw(chunk);
  }
  double(value) {
    let chunk = new Uint8Array(8);
    new DataView(chunk.buffer).setFloat64(0, value, true);
    return this.raw(chunk);
  }
  fixed32(value) {
    assertUInt32(value);
    let chunk = new Uint8Array(4);
    new DataView(chunk.buffer).setUint32(0, value, true);
    return this.raw(chunk);
  }
  sfixed32(value) {
    assertInt32(value);
    let chunk = new Uint8Array(4);
    new DataView(chunk.buffer).setInt32(0, value, true);
    return this.raw(chunk);
  }
  sint32(value) {
    assertInt32(value);
    value = (value << 1 ^ value >> 31) >>> 0;
    varint32write(value, this.buf);
    return this;
  }
  sfixed64(value) {
    let chunk = new Uint8Array(8), view = new DataView(chunk.buffer), tc = protoInt64.enc(value);
    view.setInt32(0, tc.lo, true);
    view.setInt32(4, tc.hi, true);
    return this.raw(chunk);
  }
  fixed64(value) {
    let chunk = new Uint8Array(8), view = new DataView(chunk.buffer), tc = protoInt64.uEnc(value);
    view.setInt32(0, tc.lo, true);
    view.setInt32(4, tc.hi, true);
    return this.raw(chunk);
  }
  int64(value) {
    let tc = protoInt64.enc(value);
    varint64write(tc.lo, tc.hi, this.buf);
    return this;
  }
  sint64(value) {
    const tc = protoInt64.enc(value), sign = tc.hi >> 31, lo = tc.lo << 1 ^ sign, hi = (tc.hi << 1 | tc.lo >>> 31) ^ sign;
    varint64write(lo, hi, this.buf);
    return this;
  }
  uint64(value) {
    const tc = protoInt64.uEnc(value);
    varint64write(tc.lo, tc.hi, this.buf);
    return this;
  }
}

class BinaryReader {
  constructor(buf, decodeUtf8 = getTextEncoding().decodeUtf8) {
    this.decodeUtf8 = decodeUtf8;
    this.varint64 = varint64read;
    this.uint32 = varint32read;
    this.buf = buf;
    this.len = buf.length;
    this.pos = 0;
    this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  }
  tag() {
    const start = this.pos;
    const tag = this.uint32();
    const bytesRead = this.pos - start;
    if (bytesRead > 5 || bytesRead == 5 && this.buf[this.pos - 1] > 15) {
      throw new Error("illegal tag: varint overflows uint32");
    }
    const fieldNo = tag >>> 3;
    const wireType = tag & 7;
    if (fieldNo <= 0 || wireType > 5) {
      throw new Error("illegal tag: field no " + fieldNo + " wire type " + wireType);
    }
    return [fieldNo, wireType];
  }
  skip(wireType, fieldNo) {
    let start = this.pos;
    switch (wireType) {
      case WireType.Varint:
        while (this.buf[this.pos++] & 128) {}
        break;
      case WireType.Bit64:
        this.pos += 4;
      case WireType.Bit32:
        this.pos += 4;
        break;
      case WireType.LengthDelimited:
        let len = this.uint32();
        this.pos += len;
        break;
      case WireType.StartGroup:
        for (;; ) {
          const [fn3, wt] = this.tag();
          if (wt === WireType.EndGroup) {
            if (fieldNo !== undefined && fn3 !== fieldNo) {
              throw new Error("invalid end group tag");
            }
            break;
          }
          this.skip(wt, fn3);
        }
        break;
      default:
        throw new Error("cant skip wire type " + wireType);
    }
    this.assertBounds();
    return this.buf.subarray(start, this.pos);
  }
  assertBounds() {
    if (this.pos > this.len)
      throw new RangeError("premature EOF");
  }
  int32() {
    return this.uint32() | 0;
  }
  sint32() {
    let zze = this.uint32();
    return zze >>> 1 ^ -(zze & 1);
  }
  int64() {
    return protoInt64.dec(...this.varint64());
  }
  uint64() {
    return protoInt64.uDec(...this.varint64());
  }
  sint64() {
    let [lo, hi] = this.varint64();
    let s = -(lo & 1);
    lo = (lo >>> 1 | (hi & 1) << 31) ^ s;
    hi = hi >>> 1 ^ s;
    return protoInt64.dec(lo, hi);
  }
  bool() {
    let [lo, hi] = this.varint64();
    return lo !== 0 || hi !== 0;
  }
  fixed32() {
    return this.view.getUint32((this.pos += 4) - 4, true);
  }
  sfixed32() {
    return this.view.getInt32((this.pos += 4) - 4, true);
  }
  fixed64() {
    return protoInt64.uDec(this.sfixed32(), this.sfixed32());
  }
  sfixed64() {
    return protoInt64.dec(this.sfixed32(), this.sfixed32());
  }
  float() {
    return this.view.getFloat32((this.pos += 4) - 4, true);
  }
  double() {
    return this.view.getFloat64((this.pos += 8) - 8, true);
  }
  bytes() {
    let len = this.uint32(), start = this.pos;
    this.pos += len;
    this.assertBounds();
    return this.buf.subarray(start, start + len);
  }
  string(strict) {
    return this.decodeUtf8(this.bytes(), strict);
  }
}
function assertInt32(arg) {
  if (typeof arg == "string") {
    arg = Number(arg);
  } else if (typeof arg != "number") {
    throw new Error("invalid int32: " + typeof arg);
  }
  if (!Number.isInteger(arg) || arg > INT32_MAX || arg < INT32_MIN)
    throw new Error("invalid int32: " + arg);
}
function assertUInt32(arg) {
  if (typeof arg == "string") {
    arg = Number(arg);
  } else if (typeof arg != "number") {
    throw new Error("invalid uint32: " + typeof arg);
  }
  if (!Number.isInteger(arg) || arg > UINT32_MAX || arg < 0)
    throw new Error("invalid uint32: " + arg);
}
function assertFloat32(arg) {
  if (typeof arg == "string") {
    const o = arg;
    arg = Number(arg);
    if (Number.isNaN(arg) && o !== "NaN") {
      throw new Error("invalid float32: " + o);
    }
  } else if (typeof arg != "number") {
    throw new Error("invalid float32: " + typeof arg);
  }
  if (Number.isFinite(arg) && (arg > FLOAT32_MAX || arg < FLOAT32_MIN))
    throw new Error("invalid float32: " + arg);
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect-check.js
function checkField(field, value) {
  const check = field.fieldKind == "list" ? isReflectList(value, field) : field.fieldKind == "map" ? isReflectMap(value, field) : checkSingular(field, value);
  if (check === true) {
    return;
  }
  let reason;
  switch (field.fieldKind) {
    case "list":
      reason = `expected ${formatReflectList(field)}, got ${formatVal(value)}`;
      break;
    case "map":
      reason = `expected ${formatReflectMap(field)}, got ${formatVal(value)}`;
      break;
    default: {
      reason = reasonSingular(field, value, check);
    }
  }
  return new FieldError(field, reason);
}
function checkListItem(field, index, value) {
  const check = checkSingular(field, value);
  if (check !== true) {
    return new FieldError(field, `list item #${index + 1}: ${reasonSingular(field, value, check)}`);
  }
  return;
}
function checkMapEntry(field, key, value) {
  const checkKey = checkScalarValue(key, field.mapKey);
  if (checkKey !== true) {
    return new FieldError(field, `invalid map key: ${reasonSingular({ scalar: field.mapKey }, key, checkKey)}`);
  }
  const checkVal = checkSingular(field, value);
  if (checkVal !== true) {
    return new FieldError(field, `map entry ${formatVal(key)}: ${reasonSingular(field, value, checkVal)}`);
  }
  return;
}
function checkSingular(field, value) {
  if (field.scalar !== undefined) {
    return checkScalarValue(value, field.scalar);
  }
  if (field.enum !== undefined) {
    if (field.enum.open) {
      return Number.isInteger(value);
    }
    return field.enum.values.some((v) => v.number === value);
  }
  return isReflectMessage(value, field.message);
}
function checkScalarValue(value, scalar) {
  switch (scalar) {
    case ScalarType.DOUBLE:
      return typeof value == "number";
    case ScalarType.FLOAT:
      if (typeof value != "number") {
        return false;
      }
      if (Number.isNaN(value) || !Number.isFinite(value)) {
        return true;
      }
      if (value > FLOAT32_MAX || value < FLOAT32_MIN) {
        return `${value.toFixed()} out of range`;
      }
      return true;
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      if (typeof value !== "number" || !Number.isInteger(value)) {
        return false;
      }
      if (value > INT32_MAX || value < INT32_MIN) {
        return `${value.toFixed()} out of range`;
      }
      return true;
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      if (typeof value !== "number" || !Number.isInteger(value)) {
        return false;
      }
      if (value > UINT32_MAX || value < 0) {
        return `${value.toFixed()} out of range`;
      }
      return true;
    case ScalarType.BOOL:
      return typeof value == "boolean";
    case ScalarType.STRING:
      if (typeof value != "string") {
        return false;
      }
      return getTextEncoding().checkUtf8(value) || "invalid UTF8";
    case ScalarType.BYTES:
      return value instanceof Uint8Array;
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (typeof value == "bigint" || typeof value == "number" || typeof value == "string" && value.length > 0) {
        try {
          protoInt64.parse(value);
          return true;
        } catch (_) {
          return `${value} out of range`;
        }
      }
      return false;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if (typeof value == "bigint" || typeof value == "number" || typeof value == "string" && value.length > 0) {
        try {
          protoInt64.uParse(value);
          return true;
        } catch (_) {
          return `${value} out of range`;
        }
      }
      return false;
  }
}
function reasonSingular(field, val, details) {
  details = typeof details == "string" ? `: ${details}` : `, got ${formatVal(val)}`;
  if (field.scalar !== undefined) {
    return `expected ${scalarTypeDescription(field.scalar)}` + details;
  }
  if (field.enum !== undefined) {
    return `expected ${field.enum.toString()}` + details;
  }
  return `expected ${formatReflectMessage(field.message)}` + details;
}
function formatVal(val) {
  switch (typeof val) {
    case "object":
      if (val === null) {
        return "null";
      }
      if (val instanceof Uint8Array) {
        return `Uint8Array(${val.length})`;
      }
      if (Array.isArray(val)) {
        return `Array(${val.length})`;
      }
      if (isReflectList(val)) {
        return formatReflectList(val.field());
      }
      if (isReflectMap(val)) {
        return formatReflectMap(val.field());
      }
      if (isReflectMessage(val)) {
        return formatReflectMessage(val.desc);
      }
      if (isMessage(val)) {
        return `message ${val.$typeName}`;
      }
      return "object";
    case "string":
      return val.length > 30 ? "string" : `"${val.split('"').join("\\\"")}"`;
    case "boolean":
      return String(val);
    case "number":
      return String(val);
    case "bigint":
      return String(val) + "n";
    default:
      return typeof val;
  }
}
function formatReflectMessage(desc) {
  return `ReflectMessage (${desc.typeName})`;
}
function formatReflectList(field) {
  switch (field.listKind) {
    case "message":
      return `ReflectList (${field.message.toString()})`;
    case "enum":
      return `ReflectList (${field.enum.toString()})`;
    case "scalar":
      return `ReflectList (${ScalarType[field.scalar]})`;
  }
}
function formatReflectMap(field) {
  switch (field.mapKind) {
    case "message":
      return `ReflectMap (${ScalarType[field.mapKey]}, ${field.message.toString()})`;
    case "enum":
      return `ReflectMap (${ScalarType[field.mapKey]}, ${field.enum.toString()})`;
    case "scalar":
      return `ReflectMap (${ScalarType[field.mapKey]}, ${ScalarType[field.scalar]})`;
  }
}
function scalarTypeDescription(scalar) {
  switch (scalar) {
    case ScalarType.STRING:
      return "string";
    case ScalarType.BOOL:
      return "boolean";
    case ScalarType.INT64:
    case ScalarType.SINT64:
    case ScalarType.SFIXED64:
      return "bigint (int64)";
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      return "bigint (uint64)";
    case ScalarType.BYTES:
      return "Uint8Array";
    case ScalarType.DOUBLE:
      return "number (float64)";
    case ScalarType.FLOAT:
      return "number (float32)";
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      return "number (uint32)";
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      return "number (int32)";
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/wrappers.js
function isWrapper(arg) {
  return isWrapperTypeName(arg.$typeName);
}
function isWrapperDesc(messageDesc) {
  const f = messageDesc.fields[0];
  return isWrapperTypeName(messageDesc.typeName) && f !== undefined && f.fieldKind == "scalar" && f.name == "value" && f.number == 1;
}
function hasCustomJsonRepresentation(desc) {
  switch (desc.typeName) {
    case "google.protobuf.Any":
    case "google.protobuf.Timestamp":
    case "google.protobuf.Duration":
    case "google.protobuf.FieldMask":
    case "google.protobuf.Struct":
    case "google.protobuf.Value":
    case "google.protobuf.ListValue":
      return true;
    default:
      return isWrapperDesc(desc);
  }
}
function isWrapperTypeName(name) {
  return name.startsWith("google.protobuf.") && [
    "DoubleValue",
    "FloatValue",
    "Int64Value",
    "UInt64Value",
    "Int32Value",
    "UInt32Value",
    "BoolValue",
    "StringValue",
    "BytesValue"
  ].includes(name.substring(16));
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/create.js
var EDITION_PROTO32 = 999;
var EDITION_PROTO22 = 998;
var IMPLICIT3 = 2;
function create(schema, init) {
  if (isMessage(init, schema)) {
    return init;
  }
  const message = createZeroMessage(schema);
  if (init !== undefined) {
    initMessage(schema, message, init);
  }
  return message;
}
function initMessage(messageDesc, message, init) {
  for (const member of messageDesc.members) {
    let value = init[member.localName];
    if (value == null) {
      continue;
    }
    let field;
    if (member.kind == "oneof") {
      const oneofField = unsafeOneofCase(init, member);
      if (!oneofField) {
        continue;
      }
      field = oneofField;
      value = unsafeGet(init, oneofField);
    } else {
      field = member;
    }
    switch (field.fieldKind) {
      case "message":
        value = toMessage(field, value);
        break;
      case "scalar":
        value = initScalar(field, value);
        break;
      case "list":
        value = initList(field, value);
        break;
      case "map":
        value = initMap(field, value);
        break;
    }
    unsafeSet(message, field, value);
  }
  return message;
}
function initScalar(field, value) {
  if (field.scalar == ScalarType.BYTES) {
    return toU8Arr(value);
  }
  return value;
}
function initMap(field, value) {
  if (isObject(value)) {
    if (field.scalar == ScalarType.BYTES) {
      return convertObjectValues(value, toU8Arr);
    }
    if (field.mapKind == "message") {
      return convertObjectValues(value, (val) => toMessage(field, val));
    }
  }
  return value;
}
function initList(field, value) {
  if (Array.isArray(value)) {
    if (field.scalar == ScalarType.BYTES) {
      return value.map(toU8Arr);
    }
    if (field.listKind == "message") {
      return value.map((item) => toMessage(field, item));
    }
  }
  return value;
}
function toMessage(field, value) {
  if (field.fieldKind == "message" && !field.oneof && isWrapperDesc(field.message)) {
    return initScalar(field.message.fields[0], value);
  }
  if (isObject(value)) {
    if (field.message.typeName == "google.protobuf.Struct" && field.parent.typeName !== "google.protobuf.Value") {
      return value;
    }
    if (!isMessage(value, field.message)) {
      return create(field.message, value);
    }
  }
  return value;
}
function toU8Arr(value) {
  return Array.isArray(value) ? new Uint8Array(value) : value;
}
function convertObjectValues(obj, fn3) {
  const ret = {};
  for (const entry of Object.entries(obj)) {
    ret[entry[0]] = fn3(entry[1]);
  }
  return ret;
}
var tokenZeroMessageField = Symbol();
var messagePrototypes = new WeakMap;
function createZeroMessage(desc) {
  let msg;
  if (!needsPrototypeChain(desc)) {
    msg = {
      $typeName: desc.typeName
    };
    for (const member of desc.members) {
      if (member.kind == "oneof" || member.presence == IMPLICIT3) {
        msg[member.localName] = createZeroField(member);
      }
    }
  } else {
    const cached3 = messagePrototypes.get(desc);
    let prototype;
    let members;
    if (cached3) {
      ({ prototype, members } = cached3);
    } else {
      prototype = {};
      members = new Set;
      for (const member of desc.members) {
        if (member.kind == "oneof") {
          continue;
        }
        if (member.fieldKind != "scalar" && member.fieldKind != "enum") {
          continue;
        }
        if (member.presence == IMPLICIT3) {
          continue;
        }
        members.add(member);
        prototype[member.localName] = createZeroField(member);
      }
      messagePrototypes.set(desc, { prototype, members });
    }
    msg = Object.create(prototype);
    msg.$typeName = desc.typeName;
    for (const member of desc.members) {
      if (members.has(member)) {
        continue;
      }
      if (member.kind == "field") {
        if (member.fieldKind == "message") {
          continue;
        }
        if (member.fieldKind == "scalar" || member.fieldKind == "enum") {
          if (member.presence != IMPLICIT3) {
            continue;
          }
        }
      }
      msg[member.localName] = createZeroField(member);
    }
  }
  return msg;
}
function needsPrototypeChain(desc) {
  switch (desc.file.edition) {
    case EDITION_PROTO32:
      return false;
    case EDITION_PROTO22:
      return true;
    default:
      return desc.fields.some((f) => f.presence != IMPLICIT3 && f.fieldKind != "message" && !f.oneof);
  }
}
function createZeroField(field) {
  if (field.kind == "oneof") {
    return { case: undefined };
  }
  if (field.fieldKind == "list") {
    return [];
  }
  if (field.fieldKind == "map") {
    return {};
  }
  if (field.fieldKind == "message") {
    return tokenZeroMessageField;
  }
  const defaultValue = field.getDefaultValue();
  if (defaultValue !== undefined) {
    return field.fieldKind == "scalar" && field.longAsString ? defaultValue.toString() : defaultValue;
  }
  return field.fieldKind == "scalar" ? scalarZeroValue(field.scalar, field.longAsString) : field.enum.values[0].number;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect.js
function reflect(messageDesc, message, check = true) {
  return new ReflectMessageImpl(messageDesc, message, check);
}
var messageSortedFields = new WeakMap;

class ReflectMessageImpl {
  get sortedFields() {
    const cached3 = messageSortedFields.get(this.desc);
    if (cached3) {
      return cached3;
    }
    const sortedFields = this.desc.fields.concat().sort((a, b) => a.number - b.number);
    messageSortedFields.set(this.desc, sortedFields);
    return sortedFields;
  }
  constructor(messageDesc, message, check = true) {
    this.lists = new Map;
    this.maps = new Map;
    this.check = check;
    this.desc = messageDesc;
    this.message = this[unsafeLocal] = message !== null && message !== undefined ? message : create(messageDesc);
    this.fields = messageDesc.fields;
    this.oneofs = messageDesc.oneofs;
    this.members = messageDesc.members;
  }
  findNumber(number2) {
    if (!this._fieldsByNumber) {
      this._fieldsByNumber = new Map(this.desc.fields.map((f) => [f.number, f]));
    }
    return this._fieldsByNumber.get(number2);
  }
  oneofCase(oneof) {
    assertOwn(this.message, oneof);
    return unsafeOneofCase(this.message, oneof);
  }
  isSet(field) {
    assertOwn(this.message, field);
    return unsafeIsSet(this.message, field);
  }
  clear(field) {
    assertOwn(this.message, field);
    unsafeClear(this.message, field);
  }
  get(field) {
    assertOwn(this.message, field);
    const value = unsafeGet(this.message, field);
    switch (field.fieldKind) {
      case "list":
        let list = this.lists.get(field);
        if (!list || list[unsafeLocal] !== value) {
          this.lists.set(field, list = new ReflectListImpl(field, value, this.check));
        }
        return list;
      case "map":
        let map7 = this.maps.get(field);
        if (!map7 || map7[unsafeLocal] !== value) {
          this.maps.set(field, map7 = new ReflectMapImpl(field, value, this.check));
        }
        return map7;
      case "message":
        return messageToReflect(field, value, this.check);
      case "scalar":
        return value === undefined ? scalarZeroValue(field.scalar, false) : longToReflect(field, value);
      case "enum":
        return value !== null && value !== undefined ? value : field.enum.values[0].number;
    }
  }
  set(field, value) {
    assertOwn(this.message, field);
    if (this.check) {
      const err = checkField(field, value);
      if (err) {
        throw err;
      }
    }
    let local;
    if (field.fieldKind == "message") {
      local = messageToLocal(field, value);
    } else if (isReflectMap(value) || isReflectList(value)) {
      local = value[unsafeLocal];
    } else {
      local = longToLocal(field, value);
    }
    unsafeSet(this.message, field, local);
  }
  getUnknown() {
    return this.message.$unknown;
  }
  setUnknown(value) {
    this.message.$unknown = value;
  }
}
function assertOwn(owner, member) {
  if (member.parent.typeName !== owner.$typeName) {
    throw new FieldError(member, `cannot use ${member.toString()} with message ${owner.$typeName}`, "ForeignFieldError");
  }
}
class ReflectListImpl {
  field() {
    return this._field;
  }
  get size() {
    return this._arr.length;
  }
  constructor(field, unsafeInput, check) {
    this._field = field;
    this._arr = this[unsafeLocal] = unsafeInput;
    this.check = check;
  }
  get(index) {
    const item = this._arr[index];
    return item === undefined ? undefined : listItemToReflect(this._field, item, this.check);
  }
  set(index, item) {
    if (index < 0 || index >= this._arr.length) {
      throw new FieldError(this._field, `list item #${index + 1}: out of range`);
    }
    if (this.check) {
      const err = checkListItem(this._field, index, item);
      if (err) {
        throw err;
      }
    }
    this._arr[index] = listItemToLocal(this._field, item);
  }
  add(item) {
    if (this.check) {
      const err = checkListItem(this._field, this._arr.length, item);
      if (err) {
        throw err;
      }
    }
    this._arr.push(listItemToLocal(this._field, item));
    return;
  }
  clear() {
    this._arr.splice(0, this._arr.length);
  }
  [Symbol.iterator]() {
    return this.values();
  }
  keys() {
    return this._arr.keys();
  }
  *values() {
    for (const item of this._arr) {
      yield listItemToReflect(this._field, item, this.check);
    }
  }
  *entries() {
    for (let i = 0;i < this._arr.length; i++) {
      yield [i, listItemToReflect(this._field, this._arr[i], this.check)];
    }
  }
}
class ReflectMapImpl {
  constructor(field, unsafeInput, check = true) {
    this.obj = this[unsafeLocal] = unsafeInput !== null && unsafeInput !== undefined ? unsafeInput : {};
    this.check = check;
    this._field = field;
  }
  field() {
    return this._field;
  }
  set(key, value) {
    if (this.check) {
      const err = checkMapEntry(this._field, key, value);
      if (err) {
        throw err;
      }
    }
    this.obj[mapKeyToLocal(key)] = mapValueToLocal(this._field, value);
    return this;
  }
  delete(key) {
    const k = mapKeyToLocal(key);
    const has2 = Object.prototype.hasOwnProperty.call(this.obj, k);
    if (has2) {
      delete this.obj[k];
    }
    return has2;
  }
  clear() {
    for (const key of Object.keys(this.obj)) {
      delete this.obj[key];
    }
  }
  get(key) {
    let val = this.obj[mapKeyToLocal(key)];
    if (val !== undefined) {
      val = mapValueToReflect(this._field, val, this.check);
    }
    return val;
  }
  has(key) {
    return Object.prototype.hasOwnProperty.call(this.obj, mapKeyToLocal(key));
  }
  *keys() {
    for (const objKey of Object.keys(this.obj)) {
      yield mapKeyToReflect(objKey, this._field.mapKey);
    }
  }
  *entries() {
    for (const objEntry of Object.entries(this.obj)) {
      yield [
        mapKeyToReflect(objEntry[0], this._field.mapKey),
        mapValueToReflect(this._field, objEntry[1], this.check)
      ];
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  get size() {
    return Object.keys(this.obj).length;
  }
  *values() {
    for (const val of Object.values(this.obj)) {
      yield mapValueToReflect(this._field, val, this.check);
    }
  }
  forEach(callbackfn, thisArg) {
    for (const mapEntry of this.entries()) {
      callbackfn.call(thisArg, mapEntry[1], mapEntry[0], this);
    }
  }
}
function messageToLocal(field, value) {
  if (!isReflectMessage(value)) {
    return value;
  }
  if (isWrapper(value.message) && !field.oneof && field.fieldKind == "message") {
    return value.message.value;
  }
  if (value.desc.typeName == "google.protobuf.Struct" && field.parent.typeName != "google.protobuf.Value") {
    return wktStructToLocal(value.message);
  }
  return value.message;
}
function messageToReflect(field, value, check) {
  if (value !== undefined) {
    if (isWrapperDesc(field.message) && !field.oneof && field.fieldKind == "message") {
      value = {
        $typeName: field.message.typeName,
        value: longToReflect(field.message.fields[0], value)
      };
    } else if (field.message.typeName == "google.protobuf.Struct" && field.parent.typeName != "google.protobuf.Value" && isObject(value)) {
      value = wktStructToReflect(value);
    }
  }
  return new ReflectMessageImpl(field.message, value, check);
}
function listItemToLocal(field, value) {
  if (field.listKind == "message") {
    return messageToLocal(field, value);
  }
  return longToLocal(field, value);
}
function listItemToReflect(field, value, check) {
  if (field.listKind == "message") {
    return messageToReflect(field, value, check);
  }
  return longToReflect(field, value);
}
function mapValueToLocal(field, value) {
  if (field.mapKind == "message") {
    return messageToLocal(field, value);
  }
  return longToLocal(field, value);
}
function mapValueToReflect(field, value, check) {
  if (field.mapKind == "message") {
    return messageToReflect(field, value, check);
  }
  return value;
}
function mapKeyToLocal(key) {
  return typeof key == "string" || typeof key == "number" ? key : String(key);
}
function mapKeyToReflect(key, type) {
  switch (type) {
    case ScalarType.STRING:
      return key;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32: {
      const n = Number.parseInt(key);
      if (Number.isFinite(n)) {
        return n;
      }
      break;
    }
    case ScalarType.BOOL:
      switch (key) {
        case "true":
          return true;
        case "false":
          return false;
      }
      break;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      try {
        return protoInt64.uParse(key);
      } catch (_a) {}
      break;
    default:
      try {
        return protoInt64.parse(key);
      } catch (_b) {}
      break;
  }
  return key;
}
function longToReflect(field, value) {
  switch (field.scalar) {
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if ("longAsString" in field && field.longAsString && typeof value == "string") {
        value = protoInt64.parse(value);
      }
      break;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if ("longAsString" in field && field.longAsString && typeof value == "string") {
        value = protoInt64.uParse(value);
      }
      break;
  }
  return value;
}
function longToLocal(field, value) {
  switch (field.scalar) {
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if ("longAsString" in field && field.longAsString) {
        value = String(value);
      } else if (typeof value == "string" || typeof value == "number") {
        value = protoInt64.parse(value);
      }
      break;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if ("longAsString" in field && field.longAsString) {
        value = String(value);
      } else if (typeof value == "string" || typeof value == "number") {
        value = protoInt64.uParse(value);
      }
      break;
  }
  return value;
}
function wktStructToReflect(json) {
  const struct = {
    $typeName: "google.protobuf.Struct",
    fields: {}
  };
  if (isObject(json)) {
    for (const [k, v] of Object.entries(json)) {
      struct.fields[k] = wktValueToReflect(v);
    }
  }
  return struct;
}
function wktStructToLocal(val) {
  const json = {};
  for (const [k, v] of Object.entries(val.fields)) {
    json[k] = wktValueToLocal(v);
  }
  return json;
}
function wktValueToLocal(val) {
  switch (val.kind.case) {
    case "structValue":
      return wktStructToLocal(val.kind.value);
    case "listValue":
      return val.kind.value.values.map(wktValueToLocal);
    case "nullValue":
    case undefined:
      return null;
    default:
      return val.kind.value;
  }
}
function wktValueToReflect(json) {
  const value = {
    $typeName: "google.protobuf.Value",
    kind: { case: undefined }
  };
  switch (typeof json) {
    case "number":
      value.kind = { case: "numberValue", value: json };
      break;
    case "string":
      value.kind = { case: "stringValue", value: json };
      break;
    case "boolean":
      value.kind = { case: "boolValue", value: json };
      break;
    case "object":
      if (json === null) {
        const nullValue = 0;
        value.kind = { case: "nullValue", value: nullValue };
      } else if (Array.isArray(json)) {
        const listValue = {
          $typeName: "google.protobuf.ListValue",
          values: []
        };
        if (Array.isArray(json)) {
          for (const e of json) {
            listValue.values.push(wktValueToReflect(e));
          }
        }
        value.kind = {
          case: "listValue",
          value: listValue
        };
      } else {
        value.kind = {
          case: "structValue",
          value: wktStructToReflect(json)
        };
      }
      break;
  }
  return value;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/to-binary.js
var LEGACY_REQUIRED2 = 3;
var writeDefaults = {
  writeUnknownFields: true
};
function makeWriteOptions(options) {
  return options ? Object.assign(Object.assign({}, writeDefaults), options) : writeDefaults;
}
function toBinary(schema, message, options) {
  return writeFields(new BinaryWriter, makeWriteOptions(options), reflect(schema, message)).finish();
}
function writeFields(writer, opts, msg) {
  var _a;
  for (const f of msg.sortedFields) {
    if (!msg.isSet(f)) {
      if (f.presence == LEGACY_REQUIRED2) {
        throw new Error(`cannot encode ${f} to binary: required field not set`);
      }
      continue;
    }
    writeField(writer, opts, msg, f);
  }
  if (opts.writeUnknownFields) {
    for (const { no, wireType, data } of (_a = msg.getUnknown()) !== null && _a !== undefined ? _a : []) {
      writer.tag(no, wireType).raw(data);
    }
  }
  return writer;
}
function writeField(writer, opts, msg, field) {
  var _a;
  switch (field.fieldKind) {
    case "scalar":
    case "enum":
      writeScalar(writer, msg.desc.typeName, field.name, (_a = field.scalar) !== null && _a !== undefined ? _a : ScalarType.INT32, field.number, msg.get(field));
      break;
    case "list":
      writeListField(writer, opts, field, msg.get(field));
      break;
    case "message":
      writeMessageField(writer, opts, field, msg.get(field));
      break;
    case "map":
      for (const [key, val] of msg.get(field)) {
        writeMapEntry(writer, opts, field, key, val);
      }
      break;
  }
}
function writeScalar(writer, msgName, fieldName, scalarType, fieldNo, value) {
  writeScalarValue(writer.tag(fieldNo, writeTypeOfScalar(scalarType)), msgName, fieldName, scalarType, value);
}
function writeMessageField(writer, opts, field, message) {
  if (field.delimitedEncoding) {
    writeFields(writer.tag(field.number, WireType.StartGroup), opts, message).tag(field.number, WireType.EndGroup);
  } else {
    writeFields(writer.tag(field.number, WireType.LengthDelimited).fork(), opts, message).join();
  }
}
function writeListField(writer, opts, field, list) {
  var _a;
  if (field.listKind == "message") {
    for (const item of list) {
      writeMessageField(writer, opts, field, item);
    }
    return;
  }
  const scalarType = (_a = field.scalar) !== null && _a !== undefined ? _a : ScalarType.INT32;
  if (field.packed) {
    if (!list.size) {
      return;
    }
    writer.tag(field.number, WireType.LengthDelimited).fork();
    for (const item of list) {
      writeScalarValue(writer, field.parent.typeName, field.name, scalarType, item);
    }
    writer.join();
    return;
  }
  for (const item of list) {
    writeScalar(writer, field.parent.typeName, field.name, scalarType, field.number, item);
  }
}
function writeMapEntry(writer, opts, field, key, value) {
  var _a;
  writer.tag(field.number, WireType.LengthDelimited).fork();
  writeScalar(writer, field.parent.typeName, field.name, field.mapKey, 1, key);
  switch (field.mapKind) {
    case "scalar":
    case "enum":
      writeScalar(writer, field.parent.typeName, field.name, (_a = field.scalar) !== null && _a !== undefined ? _a : ScalarType.INT32, 2, value);
      break;
    case "message":
      writeFields(writer.tag(2, WireType.LengthDelimited).fork(), opts, value).join();
      break;
  }
  writer.join();
}
function writeScalarValue(writer, msgName, fieldName, type, value) {
  try {
    switch (type) {
      case ScalarType.STRING:
        writer.string(value);
        break;
      case ScalarType.BOOL:
        writer.bool(value);
        break;
      case ScalarType.DOUBLE:
        writer.double(value);
        break;
      case ScalarType.FLOAT:
        writer.float(value);
        break;
      case ScalarType.INT32:
        writer.int32(value);
        break;
      case ScalarType.INT64:
        writer.int64(value);
        break;
      case ScalarType.UINT64:
        writer.uint64(value);
        break;
      case ScalarType.FIXED64:
        writer.fixed64(value);
        break;
      case ScalarType.BYTES:
        writer.bytes(value);
        break;
      case ScalarType.FIXED32:
        writer.fixed32(value);
        break;
      case ScalarType.SFIXED32:
        writer.sfixed32(value);
        break;
      case ScalarType.SFIXED64:
        writer.sfixed64(value);
        break;
      case ScalarType.SINT64:
        writer.sint64(value);
        break;
      case ScalarType.UINT32:
        writer.uint32(value);
        break;
      case ScalarType.SINT32:
        writer.sint32(value);
        break;
    }
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(`cannot encode field ${msgName}.${fieldName} to binary: ${e.message}`);
    }
    throw e;
  }
}
function writeTypeOfScalar(type) {
  switch (type) {
    case ScalarType.BYTES:
    case ScalarType.STRING:
      return WireType.LengthDelimited;
    case ScalarType.DOUBLE:
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
      return WireType.Bit64;
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.FLOAT:
      return WireType.Bit32;
    default:
      return WireType.Varint;
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/clone.js
function clone(schema, message) {
  return cloneReflect(reflect(schema, message)).message;
}
function cloneReflect(i) {
  const o = reflect(i.desc);
  for (const f of i.fields) {
    if (!i.isSet(f)) {
      continue;
    }
    switch (f.fieldKind) {
      case "list":
        const list = o.get(f);
        for (const item of i.get(f)) {
          list.add(cloneSingular(f, item));
        }
        break;
      case "map":
        const map7 = o.get(f);
        for (const entry of i.get(f).entries()) {
          map7.set(entry[0], cloneSingular(f, entry[1]));
        }
        break;
      default: {
        o.set(f, cloneSingular(f, i.get(f)));
        break;
      }
    }
  }
  const unknown = i.getUnknown();
  if (unknown && unknown.length > 0) {
    o.setUnknown([...unknown]);
  }
  return o;
}
function cloneSingular(field, value) {
  if (field.message !== undefined && isReflectMessage(value)) {
    return cloneReflect(value);
  }
  if (field.scalar == ScalarType.BYTES && value instanceof Uint8Array) {
    return value.slice();
  }
  return value;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/message.js
function messageDesc(file, path, ...paths) {
  return paths.reduce((acc, cur) => acc.nestedMessages[cur], file.messages[path]);
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/gen/google/protobuf/descriptor_pb.js
var file_google_protobuf_descriptor = /* @__PURE__ */ boot({ name: "google/protobuf/descriptor.proto", package: "google.protobuf", messageType: [{ name: "FileDescriptorSet", field: [{ name: "file", number: 1, type: 11, label: 3, typeName: ".google.protobuf.FileDescriptorProto" }], extensionRange: [{ start: 536000000, end: 536000001 }] }, { name: "FileDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "package", number: 2, type: 9, label: 1 }, { name: "dependency", number: 3, type: 9, label: 3 }, { name: "public_dependency", number: 10, type: 5, label: 3 }, { name: "weak_dependency", number: 11, type: 5, label: 3 }, { name: "option_dependency", number: 15, type: 9, label: 3 }, { name: "message_type", number: 4, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto" }, { name: "enum_type", number: 5, type: 11, label: 3, typeName: ".google.protobuf.EnumDescriptorProto" }, { name: "service", number: 6, type: 11, label: 3, typeName: ".google.protobuf.ServiceDescriptorProto" }, { name: "extension", number: 7, type: 11, label: 3, typeName: ".google.protobuf.FieldDescriptorProto" }, { name: "options", number: 8, type: 11, label: 1, typeName: ".google.protobuf.FileOptions" }, { name: "source_code_info", number: 9, type: 11, label: 1, typeName: ".google.protobuf.SourceCodeInfo" }, { name: "syntax", number: 12, type: 9, label: 1 }, { name: "edition", number: 14, type: 14, label: 1, typeName: ".google.protobuf.Edition" }] }, { name: "DescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "field", number: 2, type: 11, label: 3, typeName: ".google.protobuf.FieldDescriptorProto" }, { name: "extension", number: 6, type: 11, label: 3, typeName: ".google.protobuf.FieldDescriptorProto" }, { name: "nested_type", number: 3, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto" }, { name: "enum_type", number: 4, type: 11, label: 3, typeName: ".google.protobuf.EnumDescriptorProto" }, { name: "extension_range", number: 5, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto.ExtensionRange" }, { name: "oneof_decl", number: 8, type: 11, label: 3, typeName: ".google.protobuf.OneofDescriptorProto" }, { name: "options", number: 7, type: 11, label: 1, typeName: ".google.protobuf.MessageOptions" }, { name: "reserved_range", number: 9, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto.ReservedRange" }, { name: "reserved_name", number: 10, type: 9, label: 3 }, { name: "visibility", number: 11, type: 14, label: 1, typeName: ".google.protobuf.SymbolVisibility" }], nestedType: [{ name: "ExtensionRange", field: [{ name: "start", number: 1, type: 5, label: 1 }, { name: "end", number: 2, type: 5, label: 1 }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.ExtensionRangeOptions" }] }, { name: "ReservedRange", field: [{ name: "start", number: 1, type: 5, label: 1 }, { name: "end", number: 2, type: 5, label: 1 }] }] }, { name: "ExtensionRangeOptions", field: [{ name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }, { name: "declaration", number: 2, type: 11, label: 3, typeName: ".google.protobuf.ExtensionRangeOptions.Declaration", options: { retention: 2 } }, { name: "features", number: 50, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "verification", number: 3, type: 14, label: 1, typeName: ".google.protobuf.ExtensionRangeOptions.VerificationState", defaultValue: "UNVERIFIED", options: { retention: 2 } }], nestedType: [{ name: "Declaration", field: [{ name: "number", number: 1, type: 5, label: 1 }, { name: "full_name", number: 2, type: 9, label: 1 }, { name: "type", number: 3, type: 9, label: 1 }, { name: "reserved", number: 5, type: 8, label: 1 }, { name: "repeated", number: 6, type: 8, label: 1 }] }], enumType: [{ name: "VerificationState", value: [{ name: "DECLARATION", number: 0 }, { name: "UNVERIFIED", number: 1 }] }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "FieldDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "number", number: 3, type: 5, label: 1 }, { name: "label", number: 4, type: 14, label: 1, typeName: ".google.protobuf.FieldDescriptorProto.Label" }, { name: "type", number: 5, type: 14, label: 1, typeName: ".google.protobuf.FieldDescriptorProto.Type" }, { name: "type_name", number: 6, type: 9, label: 1 }, { name: "extendee", number: 2, type: 9, label: 1 }, { name: "default_value", number: 7, type: 9, label: 1 }, { name: "oneof_index", number: 9, type: 5, label: 1 }, { name: "json_name", number: 10, type: 9, label: 1 }, { name: "options", number: 8, type: 11, label: 1, typeName: ".google.protobuf.FieldOptions" }, { name: "proto3_optional", number: 17, type: 8, label: 1 }], enumType: [{ name: "Type", value: [{ name: "TYPE_DOUBLE", number: 1 }, { name: "TYPE_FLOAT", number: 2 }, { name: "TYPE_INT64", number: 3 }, { name: "TYPE_UINT64", number: 4 }, { name: "TYPE_INT32", number: 5 }, { name: "TYPE_FIXED64", number: 6 }, { name: "TYPE_FIXED32", number: 7 }, { name: "TYPE_BOOL", number: 8 }, { name: "TYPE_STRING", number: 9 }, { name: "TYPE_GROUP", number: 10 }, { name: "TYPE_MESSAGE", number: 11 }, { name: "TYPE_BYTES", number: 12 }, { name: "TYPE_UINT32", number: 13 }, { name: "TYPE_ENUM", number: 14 }, { name: "TYPE_SFIXED32", number: 15 }, { name: "TYPE_SFIXED64", number: 16 }, { name: "TYPE_SINT32", number: 17 }, { name: "TYPE_SINT64", number: 18 }] }, { name: "Label", value: [{ name: "LABEL_OPTIONAL", number: 1 }, { name: "LABEL_REPEATED", number: 3 }, { name: "LABEL_REQUIRED", number: 2 }] }] }, { name: "OneofDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "options", number: 2, type: 11, label: 1, typeName: ".google.protobuf.OneofOptions" }] }, { name: "EnumDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "value", number: 2, type: 11, label: 3, typeName: ".google.protobuf.EnumValueDescriptorProto" }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.EnumOptions" }, { name: "reserved_range", number: 4, type: 11, label: 3, typeName: ".google.protobuf.EnumDescriptorProto.EnumReservedRange" }, { name: "reserved_name", number: 5, type: 9, label: 3 }, { name: "visibility", number: 6, type: 14, label: 1, typeName: ".google.protobuf.SymbolVisibility" }], nestedType: [{ name: "EnumReservedRange", field: [{ name: "start", number: 1, type: 5, label: 1 }, { name: "end", number: 2, type: 5, label: 1 }] }] }, { name: "EnumValueDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "number", number: 2, type: 5, label: 1 }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.EnumValueOptions" }] }, { name: "ServiceDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "method", number: 2, type: 11, label: 3, typeName: ".google.protobuf.MethodDescriptorProto" }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.ServiceOptions" }] }, { name: "MethodDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "input_type", number: 2, type: 9, label: 1 }, { name: "output_type", number: 3, type: 9, label: 1 }, { name: "options", number: 4, type: 11, label: 1, typeName: ".google.protobuf.MethodOptions" }, { name: "client_streaming", number: 5, type: 8, label: 1, defaultValue: "false" }, { name: "server_streaming", number: 6, type: 8, label: 1, defaultValue: "false" }] }, { name: "FileOptions", field: [{ name: "java_package", number: 1, type: 9, label: 1 }, { name: "java_outer_classname", number: 8, type: 9, label: 1 }, { name: "java_multiple_files", number: 10, type: 8, label: 1, defaultValue: "false", options: {} }, { name: "java_generate_equals_and_hash", number: 20, type: 8, label: 1, options: { deprecated: true } }, { name: "java_string_check_utf8", number: 27, type: 8, label: 1, defaultValue: "false" }, { name: "optimize_for", number: 9, type: 14, label: 1, typeName: ".google.protobuf.FileOptions.OptimizeMode", defaultValue: "SPEED" }, { name: "go_package", number: 11, type: 9, label: 1 }, { name: "cc_generic_services", number: 16, type: 8, label: 1, defaultValue: "false" }, { name: "java_generic_services", number: 17, type: 8, label: 1, defaultValue: "false" }, { name: "py_generic_services", number: 18, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated", number: 23, type: 8, label: 1, defaultValue: "false" }, { name: "cc_enable_arenas", number: 31, type: 8, label: 1, defaultValue: "true" }, { name: "objc_class_prefix", number: 36, type: 9, label: 1 }, { name: "csharp_namespace", number: 37, type: 9, label: 1 }, { name: "swift_prefix", number: 39, type: 9, label: 1 }, { name: "php_class_prefix", number: 40, type: 9, label: 1 }, { name: "php_namespace", number: 41, type: 9, label: 1 }, { name: "php_metadata_namespace", number: 44, type: 9, label: 1 }, { name: "ruby_package", number: 45, type: 9, label: 1 }, { name: "features", number: 50, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], enumType: [{ name: "OptimizeMode", value: [{ name: "SPEED", number: 1 }, { name: "CODE_SIZE", number: 2 }, { name: "LITE_RUNTIME", number: 3 }] }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "MessageOptions", field: [{ name: "message_set_wire_format", number: 1, type: 8, label: 1, defaultValue: "false" }, { name: "no_standard_descriptor_accessor", number: 2, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "map_entry", number: 7, type: 8, label: 1 }, { name: "deprecated_legacy_json_field_conflicts", number: 11, type: 8, label: 1, options: { deprecated: true } }, { name: "features", number: 12, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "FieldOptions", field: [{ name: "ctype", number: 1, type: 14, label: 1, typeName: ".google.protobuf.FieldOptions.CType", defaultValue: "STRING" }, { name: "packed", number: 2, type: 8, label: 1 }, { name: "jstype", number: 6, type: 14, label: 1, typeName: ".google.protobuf.FieldOptions.JSType", defaultValue: "JS_NORMAL" }, { name: "lazy", number: 5, type: 8, label: 1, defaultValue: "false" }, { name: "unverified_lazy", number: 15, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "weak", number: 10, type: 8, label: 1, defaultValue: "false", options: { deprecated: true } }, { name: "debug_redact", number: 16, type: 8, label: 1, defaultValue: "false" }, { name: "retention", number: 17, type: 14, label: 1, typeName: ".google.protobuf.FieldOptions.OptionRetention" }, { name: "targets", number: 19, type: 14, label: 3, typeName: ".google.protobuf.FieldOptions.OptionTargetType" }, { name: "edition_defaults", number: 20, type: 11, label: 3, typeName: ".google.protobuf.FieldOptions.EditionDefault" }, { name: "features", number: 21, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "feature_support", number: 22, type: 11, label: 1, typeName: ".google.protobuf.FieldOptions.FeatureSupport" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], nestedType: [{ name: "EditionDefault", field: [{ name: "edition", number: 3, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "value", number: 2, type: 9, label: 1 }] }, { name: "FeatureSupport", field: [{ name: "edition_introduced", number: 1, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "edition_deprecated", number: 2, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "deprecation_warning", number: 3, type: 9, label: 1 }, { name: "edition_removed", number: 4, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "removal_error", number: 5, type: 9, label: 1 }] }], enumType: [{ name: "CType", value: [{ name: "STRING", number: 0 }, { name: "CORD", number: 1 }, { name: "STRING_PIECE", number: 2 }] }, { name: "JSType", value: [{ name: "JS_NORMAL", number: 0 }, { name: "JS_STRING", number: 1 }, { name: "JS_NUMBER", number: 2 }] }, { name: "OptionRetention", value: [{ name: "RETENTION_UNKNOWN", number: 0 }, { name: "RETENTION_RUNTIME", number: 1 }, { name: "RETENTION_SOURCE", number: 2 }] }, { name: "OptionTargetType", value: [{ name: "TARGET_TYPE_UNKNOWN", number: 0 }, { name: "TARGET_TYPE_FILE", number: 1 }, { name: "TARGET_TYPE_EXTENSION_RANGE", number: 2 }, { name: "TARGET_TYPE_MESSAGE", number: 3 }, { name: "TARGET_TYPE_FIELD", number: 4 }, { name: "TARGET_TYPE_ONEOF", number: 5 }, { name: "TARGET_TYPE_ENUM", number: 6 }, { name: "TARGET_TYPE_ENUM_ENTRY", number: 7 }, { name: "TARGET_TYPE_SERVICE", number: 8 }, { name: "TARGET_TYPE_METHOD", number: 9 }] }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "OneofOptions", field: [{ name: "features", number: 1, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "EnumOptions", field: [{ name: "allow_alias", number: 2, type: 8, label: 1 }, { name: "deprecated", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated_legacy_json_field_conflicts", number: 6, type: 8, label: 1, options: { deprecated: true } }, { name: "features", number: 7, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "EnumValueOptions", field: [{ name: "deprecated", number: 1, type: 8, label: 1, defaultValue: "false" }, { name: "features", number: 2, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "debug_redact", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "feature_support", number: 4, type: 11, label: 1, typeName: ".google.protobuf.FieldOptions.FeatureSupport" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "ServiceOptions", field: [{ name: "features", number: 34, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "deprecated", number: 33, type: 8, label: 1, defaultValue: "false" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "MethodOptions", field: [{ name: "deprecated", number: 33, type: 8, label: 1, defaultValue: "false" }, { name: "idempotency_level", number: 34, type: 14, label: 1, typeName: ".google.protobuf.MethodOptions.IdempotencyLevel", defaultValue: "IDEMPOTENCY_UNKNOWN" }, { name: "features", number: 35, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], enumType: [{ name: "IdempotencyLevel", value: [{ name: "IDEMPOTENCY_UNKNOWN", number: 0 }, { name: "NO_SIDE_EFFECTS", number: 1 }, { name: "IDEMPOTENT", number: 2 }] }], extensionRange: [{ start: 1000, end: 536870912 }] }, { name: "UninterpretedOption", field: [{ name: "name", number: 2, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption.NamePart" }, { name: "identifier_value", number: 3, type: 9, label: 1 }, { name: "positive_int_value", number: 4, type: 4, label: 1 }, { name: "negative_int_value", number: 5, type: 3, label: 1 }, { name: "double_value", number: 6, type: 1, label: 1 }, { name: "string_value", number: 7, type: 12, label: 1 }, { name: "aggregate_value", number: 8, type: 9, label: 1 }], nestedType: [{ name: "NamePart", field: [{ name: "name_part", number: 1, type: 9, label: 2 }, { name: "is_extension", number: 2, type: 8, label: 2 }] }] }, { name: "FeatureSet", field: [{ name: "field_presence", number: 1, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.FieldPresence", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "EXPLICIT", edition: 900 }, { value: "IMPLICIT", edition: 999 }, { value: "EXPLICIT", edition: 1000 }] } }, { name: "enum_type", number: 2, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.EnumType", options: { retention: 1, targets: [6, 1], editionDefaults: [{ value: "CLOSED", edition: 900 }, { value: "OPEN", edition: 999 }] } }, { name: "repeated_field_encoding", number: 3, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.RepeatedFieldEncoding", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "EXPANDED", edition: 900 }, { value: "PACKED", edition: 999 }] } }, { name: "utf8_validation", number: 4, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.Utf8Validation", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "NONE", edition: 900 }, { value: "VERIFY", edition: 999 }] } }, { name: "message_encoding", number: 5, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.MessageEncoding", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "LENGTH_PREFIXED", edition: 900 }] } }, { name: "json_format", number: 6, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.JsonFormat", options: { retention: 1, targets: [3, 6, 1], editionDefaults: [{ value: "LEGACY_BEST_EFFORT", edition: 900 }, { value: "ALLOW", edition: 999 }] } }, { name: "enforce_naming_style", number: 7, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.EnforceNamingStyle", options: { retention: 2, targets: [1, 2, 3, 4, 5, 6, 7, 8, 9], editionDefaults: [{ value: "STYLE_LEGACY", edition: 900 }, { value: "STYLE2024", edition: 1001 }] } }, { name: "default_symbol_visibility", number: 8, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility", options: { retention: 2, targets: [1], editionDefaults: [{ value: "EXPORT_ALL", edition: 900 }, { value: "EXPORT_TOP_LEVEL", edition: 1001 }] } }], nestedType: [{ name: "VisibilityFeature", enumType: [{ name: "DefaultSymbolVisibility", value: [{ name: "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", number: 0 }, { name: "EXPORT_ALL", number: 1 }, { name: "EXPORT_TOP_LEVEL", number: 2 }, { name: "LOCAL_ALL", number: 3 }, { name: "STRICT", number: 4 }] }] }], enumType: [{ name: "FieldPresence", value: [{ name: "FIELD_PRESENCE_UNKNOWN", number: 0 }, { name: "EXPLICIT", number: 1 }, { name: "IMPLICIT", number: 2 }, { name: "LEGACY_REQUIRED", number: 3 }] }, { name: "EnumType", value: [{ name: "ENUM_TYPE_UNKNOWN", number: 0 }, { name: "OPEN", number: 1 }, { name: "CLOSED", number: 2 }] }, { name: "RepeatedFieldEncoding", value: [{ name: "REPEATED_FIELD_ENCODING_UNKNOWN", number: 0 }, { name: "PACKED", number: 1 }, { name: "EXPANDED", number: 2 }] }, { name: "Utf8Validation", value: [{ name: "UTF8_VALIDATION_UNKNOWN", number: 0 }, { name: "VERIFY", number: 2 }, { name: "NONE", number: 3 }] }, { name: "MessageEncoding", value: [{ name: "MESSAGE_ENCODING_UNKNOWN", number: 0 }, { name: "LENGTH_PREFIXED", number: 1 }, { name: "DELIMITED", number: 2 }] }, { name: "JsonFormat", value: [{ name: "JSON_FORMAT_UNKNOWN", number: 0 }, { name: "ALLOW", number: 1 }, { name: "LEGACY_BEST_EFFORT", number: 2 }] }, { name: "EnforceNamingStyle", value: [{ name: "ENFORCE_NAMING_STYLE_UNKNOWN", number: 0 }, { name: "STYLE2024", number: 1 }, { name: "STYLE_LEGACY", number: 2 }] }], extensionRange: [{ start: 1000, end: 9995 }, { start: 9995, end: 1e4 }, { start: 1e4, end: 10001 }] }, { name: "FeatureSetDefaults", field: [{ name: "defaults", number: 1, type: 11, label: 3, typeName: ".google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault" }, { name: "minimum_edition", number: 4, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "maximum_edition", number: 5, type: 14, label: 1, typeName: ".google.protobuf.Edition" }], nestedType: [{ name: "FeatureSetEditionDefault", field: [{ name: "edition", number: 3, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "overridable_features", number: 4, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "fixed_features", number: 5, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }] }] }, { name: "SourceCodeInfo", field: [{ name: "location", number: 1, type: 11, label: 3, typeName: ".google.protobuf.SourceCodeInfo.Location" }], nestedType: [{ name: "Location", field: [{ name: "path", number: 1, type: 5, label: 3, options: { packed: true } }, { name: "span", number: 2, type: 5, label: 3, options: { packed: true } }, { name: "leading_comments", number: 3, type: 9, label: 1 }, { name: "trailing_comments", number: 4, type: 9, label: 1 }, { name: "leading_detached_comments", number: 6, type: 9, label: 3 }] }], extensionRange: [{ start: 536000000, end: 536000001 }] }, { name: "GeneratedCodeInfo", field: [{ name: "annotation", number: 1, type: 11, label: 3, typeName: ".google.protobuf.GeneratedCodeInfo.Annotation" }], nestedType: [{ name: "Annotation", field: [{ name: "path", number: 1, type: 5, label: 3, options: { packed: true } }, { name: "source_file", number: 2, type: 9, label: 1 }, { name: "begin", number: 3, type: 5, label: 1 }, { name: "end", number: 4, type: 5, label: 1 }, { name: "semantic", number: 5, type: 14, label: 1, typeName: ".google.protobuf.GeneratedCodeInfo.Annotation.Semantic" }], enumType: [{ name: "Semantic", value: [{ name: "NONE", number: 0 }, { name: "SET", number: 1 }, { name: "ALIAS", number: 2 }] }] }] }], enumType: [{ name: "Edition", value: [{ name: "EDITION_UNKNOWN", number: 0 }, { name: "EDITION_LEGACY", number: 900 }, { name: "EDITION_PROTO2", number: 998 }, { name: "EDITION_PROTO3", number: 999 }, { name: "EDITION_2023", number: 1000 }, { name: "EDITION_2024", number: 1001 }, { name: "EDITION_UNSTABLE", number: 9999 }, { name: "EDITION_1_TEST_ONLY", number: 1 }, { name: "EDITION_2_TEST_ONLY", number: 2 }, { name: "EDITION_99997_TEST_ONLY", number: 99997 }, { name: "EDITION_99998_TEST_ONLY", number: 99998 }, { name: "EDITION_99999_TEST_ONLY", number: 99999 }, { name: "EDITION_MAX", number: 2147483647 }] }, { name: "SymbolVisibility", value: [{ name: "VISIBILITY_UNSET", number: 0 }, { name: "VISIBILITY_LOCAL", number: 1 }, { name: "VISIBILITY_EXPORT", number: 2 }] }] });
var FileDescriptorProtoSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_descriptor, 1);
var ExtensionRangeOptions_VerificationState;
(function(ExtensionRangeOptions_VerificationState2) {
  ExtensionRangeOptions_VerificationState2[ExtensionRangeOptions_VerificationState2["DECLARATION"] = 0] = "DECLARATION";
  ExtensionRangeOptions_VerificationState2[ExtensionRangeOptions_VerificationState2["UNVERIFIED"] = 1] = "UNVERIFIED";
})(ExtensionRangeOptions_VerificationState || (ExtensionRangeOptions_VerificationState = {}));
var FieldDescriptorProto_Type;
(function(FieldDescriptorProto_Type2) {
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["DOUBLE"] = 1] = "DOUBLE";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["FLOAT"] = 2] = "FLOAT";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["INT64"] = 3] = "INT64";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["UINT64"] = 4] = "UINT64";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["INT32"] = 5] = "INT32";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["FIXED64"] = 6] = "FIXED64";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["FIXED32"] = 7] = "FIXED32";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["BOOL"] = 8] = "BOOL";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["STRING"] = 9] = "STRING";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["GROUP"] = 10] = "GROUP";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["MESSAGE"] = 11] = "MESSAGE";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["BYTES"] = 12] = "BYTES";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["UINT32"] = 13] = "UINT32";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["ENUM"] = 14] = "ENUM";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SFIXED32"] = 15] = "SFIXED32";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SFIXED64"] = 16] = "SFIXED64";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SINT32"] = 17] = "SINT32";
  FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SINT64"] = 18] = "SINT64";
})(FieldDescriptorProto_Type || (FieldDescriptorProto_Type = {}));
var FieldDescriptorProto_Label;
(function(FieldDescriptorProto_Label2) {
  FieldDescriptorProto_Label2[FieldDescriptorProto_Label2["OPTIONAL"] = 1] = "OPTIONAL";
  FieldDescriptorProto_Label2[FieldDescriptorProto_Label2["REPEATED"] = 3] = "REPEATED";
  FieldDescriptorProto_Label2[FieldDescriptorProto_Label2["REQUIRED"] = 2] = "REQUIRED";
})(FieldDescriptorProto_Label || (FieldDescriptorProto_Label = {}));
var FileOptions_OptimizeMode;
(function(FileOptions_OptimizeMode2) {
  FileOptions_OptimizeMode2[FileOptions_OptimizeMode2["SPEED"] = 1] = "SPEED";
  FileOptions_OptimizeMode2[FileOptions_OptimizeMode2["CODE_SIZE"] = 2] = "CODE_SIZE";
  FileOptions_OptimizeMode2[FileOptions_OptimizeMode2["LITE_RUNTIME"] = 3] = "LITE_RUNTIME";
})(FileOptions_OptimizeMode || (FileOptions_OptimizeMode = {}));
var FieldOptions_CType;
(function(FieldOptions_CType2) {
  FieldOptions_CType2[FieldOptions_CType2["STRING"] = 0] = "STRING";
  FieldOptions_CType2[FieldOptions_CType2["CORD"] = 1] = "CORD";
  FieldOptions_CType2[FieldOptions_CType2["STRING_PIECE"] = 2] = "STRING_PIECE";
})(FieldOptions_CType || (FieldOptions_CType = {}));
var FieldOptions_JSType;
(function(FieldOptions_JSType2) {
  FieldOptions_JSType2[FieldOptions_JSType2["JS_NORMAL"] = 0] = "JS_NORMAL";
  FieldOptions_JSType2[FieldOptions_JSType2["JS_STRING"] = 1] = "JS_STRING";
  FieldOptions_JSType2[FieldOptions_JSType2["JS_NUMBER"] = 2] = "JS_NUMBER";
})(FieldOptions_JSType || (FieldOptions_JSType = {}));
var FieldOptions_OptionRetention;
(function(FieldOptions_OptionRetention2) {
  FieldOptions_OptionRetention2[FieldOptions_OptionRetention2["RETENTION_UNKNOWN"] = 0] = "RETENTION_UNKNOWN";
  FieldOptions_OptionRetention2[FieldOptions_OptionRetention2["RETENTION_RUNTIME"] = 1] = "RETENTION_RUNTIME";
  FieldOptions_OptionRetention2[FieldOptions_OptionRetention2["RETENTION_SOURCE"] = 2] = "RETENTION_SOURCE";
})(FieldOptions_OptionRetention || (FieldOptions_OptionRetention = {}));
var FieldOptions_OptionTargetType;
(function(FieldOptions_OptionTargetType2) {
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_UNKNOWN"] = 0] = "TARGET_TYPE_UNKNOWN";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_FILE"] = 1] = "TARGET_TYPE_FILE";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_EXTENSION_RANGE"] = 2] = "TARGET_TYPE_EXTENSION_RANGE";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_MESSAGE"] = 3] = "TARGET_TYPE_MESSAGE";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_FIELD"] = 4] = "TARGET_TYPE_FIELD";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_ONEOF"] = 5] = "TARGET_TYPE_ONEOF";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_ENUM"] = 6] = "TARGET_TYPE_ENUM";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_ENUM_ENTRY"] = 7] = "TARGET_TYPE_ENUM_ENTRY";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_SERVICE"] = 8] = "TARGET_TYPE_SERVICE";
  FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_METHOD"] = 9] = "TARGET_TYPE_METHOD";
})(FieldOptions_OptionTargetType || (FieldOptions_OptionTargetType = {}));
var MethodOptions_IdempotencyLevel;
(function(MethodOptions_IdempotencyLevel2) {
  MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["IDEMPOTENCY_UNKNOWN"] = 0] = "IDEMPOTENCY_UNKNOWN";
  MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["NO_SIDE_EFFECTS"] = 1] = "NO_SIDE_EFFECTS";
  MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["IDEMPOTENT"] = 2] = "IDEMPOTENT";
})(MethodOptions_IdempotencyLevel || (MethodOptions_IdempotencyLevel = {}));
var FeatureSet_VisibilityFeature_DefaultSymbolVisibility;
(function(FeatureSet_VisibilityFeature_DefaultSymbolVisibility2) {
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility2[FeatureSet_VisibilityFeature_DefaultSymbolVisibility2["DEFAULT_SYMBOL_VISIBILITY_UNKNOWN"] = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility2[FeatureSet_VisibilityFeature_DefaultSymbolVisibility2["EXPORT_ALL"] = 1] = "EXPORT_ALL";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility2[FeatureSet_VisibilityFeature_DefaultSymbolVisibility2["EXPORT_TOP_LEVEL"] = 2] = "EXPORT_TOP_LEVEL";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility2[FeatureSet_VisibilityFeature_DefaultSymbolVisibility2["LOCAL_ALL"] = 3] = "LOCAL_ALL";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility2[FeatureSet_VisibilityFeature_DefaultSymbolVisibility2["STRICT"] = 4] = "STRICT";
})(FeatureSet_VisibilityFeature_DefaultSymbolVisibility || (FeatureSet_VisibilityFeature_DefaultSymbolVisibility = {}));
var FeatureSet_FieldPresence;
(function(FeatureSet_FieldPresence2) {
  FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["FIELD_PRESENCE_UNKNOWN"] = 0] = "FIELD_PRESENCE_UNKNOWN";
  FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["EXPLICIT"] = 1] = "EXPLICIT";
  FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["IMPLICIT"] = 2] = "IMPLICIT";
  FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["LEGACY_REQUIRED"] = 3] = "LEGACY_REQUIRED";
})(FeatureSet_FieldPresence || (FeatureSet_FieldPresence = {}));
var FeatureSet_EnumType;
(function(FeatureSet_EnumType2) {
  FeatureSet_EnumType2[FeatureSet_EnumType2["ENUM_TYPE_UNKNOWN"] = 0] = "ENUM_TYPE_UNKNOWN";
  FeatureSet_EnumType2[FeatureSet_EnumType2["OPEN"] = 1] = "OPEN";
  FeatureSet_EnumType2[FeatureSet_EnumType2["CLOSED"] = 2] = "CLOSED";
})(FeatureSet_EnumType || (FeatureSet_EnumType = {}));
var FeatureSet_RepeatedFieldEncoding;
(function(FeatureSet_RepeatedFieldEncoding2) {
  FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["REPEATED_FIELD_ENCODING_UNKNOWN"] = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN";
  FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["PACKED"] = 1] = "PACKED";
  FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["EXPANDED"] = 2] = "EXPANDED";
})(FeatureSet_RepeatedFieldEncoding || (FeatureSet_RepeatedFieldEncoding = {}));
var FeatureSet_Utf8Validation;
(function(FeatureSet_Utf8Validation2) {
  FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["UTF8_VALIDATION_UNKNOWN"] = 0] = "UTF8_VALIDATION_UNKNOWN";
  FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["VERIFY"] = 2] = "VERIFY";
  FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["NONE"] = 3] = "NONE";
})(FeatureSet_Utf8Validation || (FeatureSet_Utf8Validation = {}));
var FeatureSet_MessageEncoding;
(function(FeatureSet_MessageEncoding2) {
  FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["MESSAGE_ENCODING_UNKNOWN"] = 0] = "MESSAGE_ENCODING_UNKNOWN";
  FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["LENGTH_PREFIXED"] = 1] = "LENGTH_PREFIXED";
  FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["DELIMITED"] = 2] = "DELIMITED";
})(FeatureSet_MessageEncoding || (FeatureSet_MessageEncoding = {}));
var FeatureSet_JsonFormat;
(function(FeatureSet_JsonFormat2) {
  FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["JSON_FORMAT_UNKNOWN"] = 0] = "JSON_FORMAT_UNKNOWN";
  FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["ALLOW"] = 1] = "ALLOW";
  FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["LEGACY_BEST_EFFORT"] = 2] = "LEGACY_BEST_EFFORT";
})(FeatureSet_JsonFormat || (FeatureSet_JsonFormat = {}));
var FeatureSet_EnforceNamingStyle;
(function(FeatureSet_EnforceNamingStyle2) {
  FeatureSet_EnforceNamingStyle2[FeatureSet_EnforceNamingStyle2["ENFORCE_NAMING_STYLE_UNKNOWN"] = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN";
  FeatureSet_EnforceNamingStyle2[FeatureSet_EnforceNamingStyle2["STYLE2024"] = 1] = "STYLE2024";
  FeatureSet_EnforceNamingStyle2[FeatureSet_EnforceNamingStyle2["STYLE_LEGACY"] = 2] = "STYLE_LEGACY";
})(FeatureSet_EnforceNamingStyle || (FeatureSet_EnforceNamingStyle = {}));
var GeneratedCodeInfo_Annotation_Semantic;
(function(GeneratedCodeInfo_Annotation_Semantic2) {
  GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["NONE"] = 0] = "NONE";
  GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["SET"] = 1] = "SET";
  GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["ALIAS"] = 2] = "ALIAS";
})(GeneratedCodeInfo_Annotation_Semantic || (GeneratedCodeInfo_Annotation_Semantic = {}));
var Edition;
(function(Edition2) {
  Edition2[Edition2["EDITION_UNKNOWN"] = 0] = "EDITION_UNKNOWN";
  Edition2[Edition2["EDITION_LEGACY"] = 900] = "EDITION_LEGACY";
  Edition2[Edition2["EDITION_PROTO2"] = 998] = "EDITION_PROTO2";
  Edition2[Edition2["EDITION_PROTO3"] = 999] = "EDITION_PROTO3";
  Edition2[Edition2["EDITION_2023"] = 1000] = "EDITION_2023";
  Edition2[Edition2["EDITION_2024"] = 1001] = "EDITION_2024";
  Edition2[Edition2["EDITION_UNSTABLE"] = 9999] = "EDITION_UNSTABLE";
  Edition2[Edition2["EDITION_1_TEST_ONLY"] = 1] = "EDITION_1_TEST_ONLY";
  Edition2[Edition2["EDITION_2_TEST_ONLY"] = 2] = "EDITION_2_TEST_ONLY";
  Edition2[Edition2["EDITION_99997_TEST_ONLY"] = 99997] = "EDITION_99997_TEST_ONLY";
  Edition2[Edition2["EDITION_99998_TEST_ONLY"] = 99998] = "EDITION_99998_TEST_ONLY";
  Edition2[Edition2["EDITION_99999_TEST_ONLY"] = 99999] = "EDITION_99999_TEST_ONLY";
  Edition2[Edition2["EDITION_MAX"] = 2147483647] = "EDITION_MAX";
})(Edition || (Edition = {}));
var SymbolVisibility;
(function(SymbolVisibility2) {
  SymbolVisibility2[SymbolVisibility2["VISIBILITY_UNSET"] = 0] = "VISIBILITY_UNSET";
  SymbolVisibility2[SymbolVisibility2["VISIBILITY_LOCAL"] = 1] = "VISIBILITY_LOCAL";
  SymbolVisibility2[SymbolVisibility2["VISIBILITY_EXPORT"] = 2] = "VISIBILITY_EXPORT";
})(SymbolVisibility || (SymbolVisibility = {}));

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/from-binary.js
var readDefaults = {
  readUnknownFields: true
};
function makeReadOptions(options) {
  return options ? Object.assign(Object.assign({}, readDefaults), options) : readDefaults;
}
function fromBinary(schema, bytes, options) {
  const msg = reflect(schema, undefined, false);
  readMessage(msg, new BinaryReader(bytes), makeReadOptions(options), false, bytes.byteLength);
  return msg.message;
}
function readMessage(message, reader, options, delimited, lengthOrDelimitedFieldNo) {
  var _a;
  const end = delimited ? reader.len : reader.pos + lengthOrDelimitedFieldNo;
  let fieldNo;
  let wireType;
  const unknownFields = (_a = message.getUnknown()) !== null && _a !== undefined ? _a : [];
  while (reader.pos < end) {
    [fieldNo, wireType] = reader.tag();
    if (delimited && wireType == WireType.EndGroup) {
      break;
    }
    const field = message.findNumber(fieldNo);
    if (!field) {
      const data = reader.skip(wireType, fieldNo);
      if (options.readUnknownFields) {
        unknownFields.push({ no: fieldNo, wireType, data });
      }
      continue;
    }
    readField(message, reader, field, wireType, options);
  }
  if (delimited) {
    if (wireType != WireType.EndGroup || fieldNo !== lengthOrDelimitedFieldNo) {
      throw new Error("invalid end group tag");
    }
  }
  if (unknownFields.length > 0) {
    message.setUnknown(unknownFields);
  }
}
function readField(message, reader, field, wireType, options) {
  var _a;
  switch (field.fieldKind) {
    case "scalar":
      message.set(field, readScalar(reader, field.scalar, field.utf8Validation));
      break;
    case "enum":
      const val = readScalar(reader, ScalarType.INT32);
      if (field.enum.open) {
        message.set(field, val);
      } else {
        const ok = field.enum.values.some((v) => v.number === val);
        if (ok) {
          message.set(field, val);
        } else if (options.readUnknownFields) {
          const bytes = [];
          varint32write(val, bytes);
          const unknownFields = (_a = message.getUnknown()) !== null && _a !== undefined ? _a : [];
          unknownFields.push({
            no: field.number,
            wireType,
            data: new Uint8Array(bytes)
          });
          message.setUnknown(unknownFields);
        }
      }
      break;
    case "message":
      message.set(field, readMessageField(reader, options, field, message.get(field)));
      break;
    case "list":
      readListField(reader, wireType, message.get(field), options);
      break;
    case "map":
      readMapEntry(reader, message.get(field), options);
      break;
  }
}
function readMapEntry(reader, map7, options) {
  const field = map7.field();
  let key;
  let val;
  const len = reader.uint32();
  const end = reader.pos + len;
  while (reader.pos < end) {
    const [fieldNo] = reader.tag();
    switch (fieldNo) {
      case 1:
        key = readScalar(reader, field.mapKey, field.utf8Validation);
        break;
      case 2:
        switch (field.mapKind) {
          case "scalar":
            val = readScalar(reader, field.scalar, field.utf8Validation);
            break;
          case "enum":
            val = reader.int32();
            break;
          case "message":
            val = readMessageField(reader, options, field);
            break;
        }
        break;
    }
  }
  if (key === undefined) {
    key = scalarZeroValue(field.mapKey, false);
  }
  if (val === undefined) {
    switch (field.mapKind) {
      case "scalar":
        val = scalarZeroValue(field.scalar, false);
        break;
      case "enum":
        val = field.enum.values[0].number;
        break;
      case "message":
        val = reflect(field.message, undefined, false);
        break;
    }
  }
  map7.set(key, val);
}
function readListField(reader, wireType, list, options) {
  var _a;
  const field = list.field();
  if (field.listKind === "message") {
    list.add(readMessageField(reader, options, field));
    return;
  }
  const scalarType = (_a = field.scalar) !== null && _a !== undefined ? _a : ScalarType.INT32;
  const packed = wireType == WireType.LengthDelimited && scalarType != ScalarType.STRING && scalarType != ScalarType.BYTES;
  if (!packed) {
    list.add(readScalar(reader, scalarType, field.utf8Validation));
    return;
  }
  const e = reader.uint32() + reader.pos;
  while (reader.pos < e) {
    list.add(readScalar(reader, scalarType, field.utf8Validation));
  }
}
function readMessageField(reader, options, field, mergeMessage) {
  const delimited = field.delimitedEncoding;
  const message = mergeMessage !== null && mergeMessage !== undefined ? mergeMessage : reflect(field.message, undefined, false);
  readMessage(message, reader, options, delimited, delimited ? field.number : reader.uint32());
  return message;
}
function readScalar(reader, type, validateUtf8 = false) {
  switch (type) {
    case ScalarType.STRING:
      return reader.string(validateUtf8);
    case ScalarType.BOOL:
      return reader.bool();
    case ScalarType.DOUBLE:
      return reader.double();
    case ScalarType.FLOAT:
      return reader.float();
    case ScalarType.INT32:
      return reader.int32();
    case ScalarType.INT64:
      return reader.int64();
    case ScalarType.UINT64:
      return reader.uint64();
    case ScalarType.FIXED64:
      return reader.fixed64();
    case ScalarType.BYTES:
      return reader.bytes();
    case ScalarType.FIXED32:
      return reader.fixed32();
    case ScalarType.SFIXED32:
      return reader.sfixed32();
    case ScalarType.SFIXED64:
      return reader.sfixed64();
    case ScalarType.SINT64:
      return reader.sint64();
    case ScalarType.UINT32:
      return reader.uint32();
    case ScalarType.SINT32:
      return reader.sint32();
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/file.js
function fileDesc(b64, imports) {
  var _a;
  const root = fromBinary(FileDescriptorProtoSchema, base64Decode(b64));
  root.messageType.forEach(restoreJsonNames);
  root.dependency = (_a = imports === null || imports === undefined ? undefined : imports.map((f) => f.proto.name)) !== null && _a !== undefined ? _a : [];
  const reg = createFileRegistry(root, (protoFileName) => imports === null || imports === undefined ? undefined : imports.find((f) => f.proto.name === protoFileName));
  return reg.getFile(root.name);
}

// packages/proto/src/gen/content_pb.ts
var file_content = /* @__PURE__ */ fileDesc("Cg1jb250ZW50LnByb3RvEhVhcmNoZWdseXBoLmNvbnRlbnQudjEiyAEKB0RpYWdyYW0SFgoOc2NoZW1hX3ZlcnNpb24YASABKA0SCgoCaWQYAiABKAkSMgoFdGl0bGUYAyADKAsyIy5hcmNoZWdseXBoLmNvbnRlbnQudjEuTG9jYWxpemF0aW9uEisKBWdyYXBoGAQgASgLMhwuYXJjaGVnbHlwaC5jb250ZW50LnYxLkdyYXBoEjgKCG1ldGFkYXRhGAUgASgLMiYuYXJjaGVnbHlwaC5jb250ZW50LnYxLkRpYWdyYW1NZXRhZGF0YSKrAgoPRGlhZ3JhbU1ldGFkYXRhEhYKCWdlbmVyYXRvchgBIAEoCUgAiAEBEhcKCmNyZWF0ZWRfYXQYAiABKAlIAYgBARIXCgp1cGRhdGVkX2F0GAMgASgJSAKIAQESHQoQY2Fub25pY2FsX2xvY2FsZRgEIAEoCUgDiAEBEkAKBWV4dHJhGAogAygLMjEuYXJjaGVnbHlwaC5jb250ZW50LnYxLkRpYWdyYW1NZXRhZGF0YS5FeHRyYUVudHJ5GiwKCkV4dHJhRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4AUIMCgpfZ2VuZXJhdG9yQg0KC19jcmVhdGVkX2F0Qg0KC191cGRhdGVkX2F0QhMKEV9jYW5vbmljYWxfbG9jYWxlIpkCCgVHcmFwaBI8CghlbGVtZW50cxgBIAMoCzIqLmFyY2hlZ2x5cGguY29udGVudC52MS5HcmFwaC5FbGVtZW50c0VudHJ5EjYKBWVkZ2VzGAIgAygLMicuYXJjaGVnbHlwaC5jb250ZW50LnYxLkdyYXBoLkVkZ2VzRW50cnkaTwoNRWxlbWVudHNFbnRyeRILCgNrZXkYASABKAkSLQoFdmFsdWUYAiABKAsyHi5hcmNoZWdseXBoLmNvbnRlbnQudjEuRWxlbWVudDoCOAEaSQoKRWRnZXNFbnRyeRILCgNrZXkYASABKAkSKgoFdmFsdWUYAiABKAsyGy5hcmNoZWdseXBoLmNvbnRlbnQudjEuRWRnZToCOAEi9AEKB0VsZW1lbnQSMgoFbGFiZWwYAiADKAsyIy5hcmNoZWdseXBoLmNvbnRlbnQudjEuTG9jYWxpemF0aW9uEhMKBnBhcmVudBgDIAEoCUgAiAEBEjYKBHRhZ3MYBCADKAsyKC5hcmNoZWdseXBoLmNvbnRlbnQudjEuRWxlbWVudC5UYWdzRW50cnkSMAoEcm9sZRgFIAEoDjIiLmFyY2hlZ2x5cGguY29udGVudC52MS5FbGVtZW50Um9sZRorCglUYWdzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4AUIJCgdfcGFyZW50Is0BCgRFZGdlEg4KBnNvdXJjZRgCIAEoCRIOCgZ0YXJnZXQYAyABKAkSMgoFbGFiZWwYBCADKAsyIy5hcmNoZWdseXBoLmNvbnRlbnQudjEuTG9jYWxpemF0aW9uEg8KB29yZGluYWwYBSABKA0SMwoEdGFncxgGIAMoCzIlLmFyY2hlZ2x5cGguY29udGVudC52MS5FZGdlLlRhZ3NFbnRyeRorCglUYWdzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASK5AQoFRGVsdGESFgoOc2NoZW1hX3ZlcnNpb24YASABKA0SEAoIYmFzZV9yZWYYAiABKAkSEgoKdGFyZ2V0X3JlZhgDIAEoCRI1CgtlZGdlX2RlbHRhcxgFIAMoCzIgLmFyY2hlZ2x5cGguY29udGVudC52MS5FZGdlRGVsdGESOwoOZWxlbWVudF9kZWx0YXMYBCADKAsyIy5hcmNoZWdseXBoLmNvbnRlbnQudjEuRWxlbWVudERlbHRhIoICCgxFbGVtZW50RGVsdGESEgoKZWxlbWVudF9pZBgBIAEoCRI2CgtjaGFuZ2VfdHlwZRgCIAEoDjIhLmFyY2hlZ2x5cGguY29udGVudC52MS5DaGFuZ2VUeXBlEjMKBmJlZm9yZRgDIAEoCzIeLmFyY2hlZ2x5cGguY29udGVudC52MS5FbGVtZW50SACIAQESMgoFYWZ0ZXIYBCABKAsyHi5hcmNoZWdseXBoLmNvbnRlbnQudjEuRWxlbWVudEgBiAEBEhgKC2Rlc2NyaXB0aW9uGAUgASgJSAKIAQFCCQoHX2JlZm9yZUIICgZfYWZ0ZXJCDgoMX2Rlc2NyaXB0aW9uIvYBCglFZGdlRGVsdGESDwoHZWRnZV9pZBgBIAEoCRI2CgtjaGFuZ2VfdHlwZRgCIAEoDjIhLmFyY2hlZ2x5cGguY29udGVudC52MS5DaGFuZ2VUeXBlEjAKBmJlZm9yZRgDIAEoCzIbLmFyY2hlZ2x5cGguY29udGVudC52MS5FZGdlSACIAQESLwoFYWZ0ZXIYBCABKAsyGy5hcmNoZWdseXBoLmNvbnRlbnQudjEuRWRnZUgBiAEBEhgKC2Rlc2NyaXB0aW9uGAUgASgJSAKIAQFCCQoHX2JlZm9yZUIICgZfYWZ0ZXJCDgoMX2Rlc2NyaXB0aW9uIi4KDExvY2FsaXphdGlvbhIOCgZsb2NhbGUYASABKAkSDgoGc291cmNlGAIgASgJKl8KC0VsZW1lbnRSb2xlEhwKGEVMRU1FTlRfUk9MRV9VTlNQRUNJRklFRBAAEhcKE0VMRU1FTlRfUk9MRV9FTlRJVFkQARIZChVFTEVNRU5UX1JPTEVfR1JPVVBJTkcQAipeCgpDaGFuZ2VUeXBlEhsKF0NIQU5HRV9UWVBFX1VOU1BFQ0lGSUVEEAASDQoJVU5DSEFOR0VEEAESCQoFQURERUQQAhILCgdERUxFVEVEEAMSDAoITU9ESUZJRUQQBGIGcHJvdG8z");
var DiagramSchema = /* @__PURE__ */ messageDesc(file_content, 0);
var GraphSchema = /* @__PURE__ */ messageDesc(file_content, 2);
var ElementSchema = /* @__PURE__ */ messageDesc(file_content, 3);
var EdgeSchema = /* @__PURE__ */ messageDesc(file_content, 4);
var DeltaSchema = /* @__PURE__ */ messageDesc(file_content, 5);
var ElementDeltaSchema = /* @__PURE__ */ messageDesc(file_content, 6);
var EdgeDeltaSchema = /* @__PURE__ */ messageDesc(file_content, 7);
var LocalizationSchema = /* @__PURE__ */ messageDesc(file_content, 8);

// packages/proto/src/gen/style_pb.ts
var file_style = /* @__PURE__ */ fileDesc("CgtzdHlsZS5wcm90bxITYXJjaGVnbHlwaC5zdHlsZS52MSKUBgoKU3R5bGVzaGVldBIWCg5zY2hlbWFfdmVyc2lvbhgBIAEoDRI7CgZ0aGVtZXMYAiADKAsyKy5hcmNoZWdseXBoLnN0eWxlLnYxLlN0eWxlc2hlZXQuVGhlbWVzRW50cnkSNQoGY2FudmFzGAMgASgLMiAuYXJjaGVnbHlwaC5zdHlsZS52MS5DYW52YXNTdHlsZUgAiAEBEj8KCGVsZW1lbnRzGAQgAygLMi0uYXJjaGVnbHlwaC5zdHlsZS52MS5TdHlsZXNoZWV0LkVsZW1lbnRzRW50cnkSOQoFZWRnZXMYBSADKAsyKi5hcmNoZWdseXBoLnN0eWxlLnYxLlN0eWxlc2hlZXQuRWRnZXNFbnRyeRJFCgthbm5vdGF0aW9ucxgHIAMoCzIwLmFyY2hlZ2x5cGguc3R5bGUudjEuU3R5bGVzaGVldC5Bbm5vdGF0aW9uc0VudHJ5EjUKDXBlbmRpbmdfZWRpdHMYCCADKAsyHi5hcmNoZWdseXBoLnN0eWxlLnYxLlN0eWxlRWRpdBIXCgpvcGVuX2RlcHRoGAYgASgNSAGIAQESGAoQc2hvd25fZWRnZV9raW5kcxgJIAMoCRotCgtUaGVtZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBGlcKDUVsZW1lbnRzRW50cnkSCwoDa2V5GAEgASgJEjUKBXZhbHVlGAIgASgLMiYuYXJjaGVnbHlwaC5zdHlsZS52MS5FbGVtZW50U3R5bGVFbnRyeToCOAEaUQoKRWRnZXNFbnRyeRILCgNrZXkYASABKAkSMgoFdmFsdWUYAiABKAsyIy5hcmNoZWdseXBoLnN0eWxlLnYxLkVkZ2VTdHlsZUVudHJ5OgI4ARpYChBBbm5vdGF0aW9uc0VudHJ5EgsKA2tleRgBIAEoCRIzCgV2YWx1ZRgCIAEoCzIkLmFyY2hlZ2x5cGguc3R5bGUudjEuQW5ub3RhdGlvbkVudHJ5OgI4AUIJCgdfY2FudmFzQg0KC19vcGVuX2RlcHRoIsYCCgtDYW52YXNTdHlsZRIzCgpiYWNrZ3JvdW5kGAEgASgLMhouYXJjaGVnbHlwaC5zdHlsZS52MS5Db2xvckgAiAEBEjIKCmZyYW1lX3NpemUYAiABKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLlZlYzJIAYgBARIbCg5sYXlvdXRfcGFkZGluZxgDIAEoAUgCiAEBEhkKDG5vZGVfc3BhY2luZxgEIAEoAUgDiAEBEhkKDGVkZ2Vfc3BhY2luZxgFIAEoAUgEiAEBEhgKC2ZyYW1lX2luc2V0GAYgASgBSAWIAQFCDQoLX2JhY2tncm91bmRCDQoLX2ZyYW1lX3NpemVCEQoPX2xheW91dF9wYWRkaW5nQg8KDV9ub2RlX3NwYWNpbmdCDwoNX2VkZ2Vfc3BhY2luZ0IOCgxfZnJhbWVfaW5zZXQizQQKEUVsZW1lbnRTdHlsZUVudHJ5EjcKBmxheW91dBgBIAEoCzIiLmFyY2hlZ2x5cGguc3R5bGUudjEuRWxlbWVudExheW91dEgAiAEBEjcKCmJveF9sYXlvdXQYAiABKAsyHi5hcmNoZWdseXBoLnN0eWxlLnYxLkJveExheW91dEgBiAEBEj4KC3JlbmRlcl9tb2RlGAMgASgOMiQuYXJjaGVnbHlwaC5zdHlsZS52MS5Hcm91cFJlbmRlck1vZGVIAogBARIwCgVzaGFwZRgEIAEoCzIcLmFyY2hlZ2x5cGguc3R5bGUudjEuR2x5cGgyREgDiAEBEi4KA2JveBgFIAEoCzIcLmFyY2hlZ2x5cGguc3R5bGUudjEuR2x5cGgyREgEiAEBEjgKCnR5cG9ncmFwaHkYBiABKAsyHy5hcmNoZWdseXBoLnN0eWxlLnYxLlR5cG9ncmFwaHlIBYgBARIWCgljb21wb25lbnQYByABKAlIBogBARIaCg1ib3hfY29tcG9uZW50GAggASgJSAeIAQESPAoKdmlzaWJpbGl0eRgJIAEoDjIjLmFyY2hlZ2x5cGguc3R5bGUudjEuTm9kZVZpc2liaWxpdHlICIgBAUIJCgdfbGF5b3V0Qg0KC19ib3hfbGF5b3V0Qg4KDF9yZW5kZXJfbW9kZUIICgZfc2hhcGVCBgoEX2JveEINCgtfdHlwb2dyYXBoeUIMCgpfY29tcG9uZW50QhAKDl9ib3hfY29tcG9uZW50Qg0KC192aXNpYmlsaXR5IoYCCg5FZGdlU3R5bGVFbnRyeRI0CgZsYXlvdXQYASABKAsyHy5hcmNoZWdseXBoLnN0eWxlLnYxLkVkZ2VMYXlvdXRIAIgBARI1Cgpjb25uZWN0aW9uGAIgASgLMhwuYXJjaGVnbHlwaC5zdHlsZS52MS5HbHlwaDFESAGIAQESOAoKdHlwb2dyYXBoeRgDIAEoCzIfLmFyY2hlZ2x5cGguc3R5bGUudjEuVHlwb2dyYXBoeUgCiAEBEhYKCWNvbXBvbmVudBgEIAEoCUgDiAEBQgkKB19sYXlvdXRCDQoLX2Nvbm5lY3Rpb25CDQoLX3R5cG9ncmFwaHlCDAoKX2NvbXBvbmVudCKpAQoNRWxlbWVudExheW91dBIwCghwb3NpdGlvbhgBIAEoCzIZLmFyY2hlZ2x5cGguc3R5bGUudjEuVmVjMkgAiAEBEiwKBHNpemUYAiABKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLlZlYzJIAYgBARIVCghyb3RhdGlvbhgDIAEoAUgCiAEBQgsKCV9wb3NpdGlvbkIHCgVfc2l6ZUILCglfcm90YXRpb24iqQMKCkVkZ2VMYXlvdXQSNgoHcm91dGluZxgBIAEoDjIgLmFyY2hlZ2x5cGguc3R5bGUudjEuRWRnZVJvdXRpbmdIAIgBARIsCgl3YXlwb2ludHMYAiADKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLlZlYzISNQoNc291cmNlX2F0dGFjaBgDIAEoCzIZLmFyY2hlZ2x5cGguc3R5bGUudjEuVmVjMkgBiAEBEjUKDXRhcmdldF9hdHRhY2gYBCABKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLlZlYzJIAogBARJCCg5sYWJlbF9wb3NpdGlvbhgFIAEoDjIlLmFyY2hlZ2x5cGguc3R5bGUudjEuRWRnZVBhdGhQb3NpdGlvbkgDiAEBEiQKF2xhYmVsX3Bvc2l0aW9uX2ZyYWN0aW9uGAYgASgBSASIAQFCCgoIX3JvdXRpbmdCEAoOX3NvdXJjZV9hdHRhY2hCEAoOX3RhcmdldF9hdHRhY2hCEQoPX2xhYmVsX3Bvc2l0aW9uQhoKGF9sYWJlbF9wb3NpdGlvbl9mcmFjdGlvbiL8AQoJQm94TGF5b3V0EjAKCHBvc2l0aW9uGAEgASgLMhkuYXJjaGVnbHlwaC5zdHlsZS52MS5WZWMySACIAQESLAoEc2l6ZRgCIAEoCzIZLmFyY2hlZ2x5cGguc3R5bGUudjEuVmVjMkgBiAEBEhQKB3BhZGRpbmcYAyABKAFIAogBARJECg5sYWJlbF9wb3NpdGlvbhgEIAEoDjInLmFyY2hlZ2x5cGguc3R5bGUudjEuR3JvdXBMYWJlbFBvc2l0aW9uSAOIAQFCCwoJX3Bvc2l0aW9uQgcKBV9zaXplQgoKCF9wYWRkaW5nQhEKD19sYWJlbF9wb3NpdGlvbiKsAQoQQW5ub3RhdGlvbkxheW91dBIwCghwb3NpdGlvbhgBIAEoCzIZLmFyY2hlZ2x5cGguc3R5bGUudjEuVmVjMkgAiAEBEiwKBHNpemUYAiABKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLlZlYzJIAYgBARIVCghyb3RhdGlvbhgDIAEoAUgCiAEBQgsKCV9wb3NpdGlvbkIHCgVfc2l6ZUILCglfcm90YXRpb24i9QIKB0dseXBoMkQSMgoIc3RhbmRhcmQYASABKA4yHi5hcmNoZWdseXBoLnN0eWxlLnYxLlNoYXBlVHlwZUgAEhkKD2N1c3RvbV9wYXRoX3JlZhgCIAEoCUgAEhoKDWNvcm5lcl9yYWRpdXMYBCABKAFIAYgBARIwCgZzdHJva2UYBSABKAsyGy5hcmNoZWdseXBoLnN0eWxlLnYxLlN0cm9rZUgCiAEBEiwKBGZpbGwYBiABKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLkZpbGxIA4gBARIsCgRnbG93GAcgASgLMhkuYXJjaGVnbHlwaC5zdHlsZS52MS5HbG93SASIAQESNAoLZGVjb3JhdGlvbnMYCCADKAsyHy5hcmNoZWdseXBoLnN0eWxlLnYxLkRlY29yYXRpb25CDAoKc2hhcGVfa2luZEIQCg5fY29ybmVyX3JhZGl1c0IJCgdfc3Ryb2tlQgcKBV9maWxsQgcKBV9nbG93IsYBCgdHbHlwaDFEEjAKBnN0cm9rZRgBIAEoCzIbLmFyY2hlZ2x5cGguc3R5bGUudjEuU3Ryb2tlSACIAQESOAoKYXJyb3doZWFkcxgCIAEoCzIfLmFyY2hlZ2x5cGguc3R5bGUudjEuQXJyb3doZWFkc0gBiAEBEiwKBGdsb3cYAyABKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLkdsb3dIAogBAUIJCgdfc3Ryb2tlQg0KC19hcnJvd2hlYWRzQgcKBV9nbG93IuMCCgpUeXBvZ3JhcGh5EhEKBGZvbnQYASABKAlIAIgBARIuCgVjb2xvchgCIAEoCzIaLmFyY2hlZ2x5cGguc3R5bGUudjEuQ29sb3JIAYgBARIRCgRzaXplGAMgASgBSAKIAQESNAoGd2VpZ2h0GAQgASgOMh8uYXJjaGVnbHlwaC5zdHlsZS52MS5Gb250V2VpZ2h0SAOIAQESMgoFYWxpZ24YBSABKA4yHi5hcmNoZWdseXBoLnN0eWxlLnYxLlRleHRBbGlnbkgEiAEBEhQKB3Zpc2libGUYBiABKAhIBYgBARIzCgpiYWNrZ3JvdW5kGAcgASgLMhouYXJjaGVnbHlwaC5zdHlsZS52MS5Db2xvckgGiAEBQgcKBV9mb250QggKBl9jb2xvckIHCgVfc2l6ZUIJCgdfd2VpZ2h0QggKBl9hbGlnbkIKCghfdmlzaWJsZUINCgtfYmFja2dyb3VuZCLkAgoGU3Ryb2tlEisKBWNvbG9yGAEgASgLMhouYXJjaGVnbHlwaC5zdHlsZS52MS5Db2xvckgAEjEKCGdyYWRpZW50GAggASgLMh0uYXJjaGVnbHlwaC5zdHlsZS52MS5HcmFkaWVudEgAEhIKBXdpZHRoGAIgASgBSAKIAQESNQoHcGF0dGVybhgDIAEoDjIiLmFyY2hlZ2x5cGguc3R5bGUudjEuU3Ryb2tlUGF0dGVybkgBEhoKEGN1c3RvbV9kYXNoYXJyYXkYByABKAlIARIwCgNjYXAYBSABKA4yHi5hcmNoZWdseXBoLnN0eWxlLnYxLlN0cm9rZUNhcEgDiAEBEjIKBGpvaW4YBiABKA4yHy5hcmNoZWdseXBoLnN0eWxlLnYxLlN0cm9rZUpvaW5IBIgBAUIHCgVwYWludEIJCgdkYXNoaW5nQggKBl93aWR0aEIGCgRfY2FwQgcKBV9qb2luIpEBCgRGaWxsEisKBWNvbG9yGAEgASgLMhouYXJjaGVnbHlwaC5zdHlsZS52MS5Db2xvckgAEjEKCGdyYWRpZW50GAMgASgLMh0uYXJjaGVnbHlwaC5zdHlsZS52MS5HcmFkaWVudEgAEhQKB29wYWNpdHkYAiABKAFIAYgBAUIHCgVwYWludEIKCghfb3BhY2l0eSKLAQoIR3JhZGllbnQSLwoEdHlwZRgBIAEoDjIhLmFyY2hlZ2x5cGguc3R5bGUudjEuR3JhZGllbnRUeXBlEjAKBXN0b3BzGAIgAygLMiEuYXJjaGVnbHlwaC5zdHlsZS52MS5HcmFkaWVudFN0b3ASEgoFYW5nbGUYAyABKAFIAIgBAUIICgZfYW5nbGUiSQoMR3JhZGllbnRTdG9wEg4KBm9mZnNldBgBIAEoARIpCgVjb2xvchgCIAEoCzIaLmFyY2hlZ2x5cGguc3R5bGUudjEuQ29sb3IihgEKBEdsb3cSLgoFY29sb3IYASABKAsyGi5hcmNoZWdseXBoLnN0eWxlLnYxLkNvbG9ySACIAQESEwoGcmFkaXVzGAIgASgBSAGIAQESFgoJaW50ZW5zaXR5GAQgASgBSAKIAQFCCAoGX2NvbG9yQgkKB19yYWRpdXNCDAoKX2ludGVuc2l0eSKSAQoKQXJyb3doZWFkcxI0CgVzdGFydBgBIAEoDjIlLmFyY2hlZ2x5cGguc3R5bGUudjEuQXJyb3doZWFkVmFyaWFudBIyCgNlbmQYAiABKA4yJS5hcmNoZWdseXBoLnN0eWxlLnYxLkFycm93aGVhZFZhcmlhbnQSEQoEc2l6ZRgDIAEoAUgAiAEBQgcKBV9zaXplIqECCgpEZWNvcmF0aW9uEgoKAmlkGAEgASgJEjEKBGtpbmQYAiABKA4yIy5hcmNoZWdseXBoLnN0eWxlLnYxLkRlY29yYXRpb25LaW5kEjcKCmJhZGdlX3RleHQYAyADKAsyIy5hcmNoZWdseXBoLmNvbnRlbnQudjEuTG9jYWxpemF0aW9uEhUKCGljb25fcmVmGAQgASgJSACIAQESMAoIcG9zaXRpb24YBSABKAsyGS5hcmNoZWdseXBoLnN0eWxlLnYxLlZlYzJIAYgBARIuCgVjb2xvchgGIAEoCzIaLmFyY2hlZ2x5cGguc3R5bGUudjEuQ29sb3JIAogBAUILCglfaWNvbl9yZWZCCwoJX3Bvc2l0aW9uQggKBl9jb2xvciIcCgRWZWMyEgkKAXgYASABKAESCQoBeRgCIAEoASIWCgVDb2xvchINCgV2YWx1ZRgBIAEoCSKrBAoPQW5ub3RhdGlvbkVudHJ5EjQKB2NvbnRlbnQYAiADKAsyIy5hcmNoZWdseXBoLmNvbnRlbnQudjEuTG9jYWxpemF0aW9uEjoKBmFuY2hvchgDIAEoCzIlLmFyY2hlZ2x5cGguc3R5bGUudjEuQW5ub3RhdGlvbkFuY2hvckgAiAEBEjoKBmxheW91dBgEIAEoCzIlLmFyY2hlZ2x5cGguc3R5bGUudjEuQW5ub3RhdGlvbkxheW91dEgBiAEBEjAKBXNoYXBlGAUgASgLMhwuYXJjaGVnbHlwaC5zdHlsZS52MS5HbHlwaDJESAKIAQESOAoKdHlwb2dyYXBoeRgGIAEoCzIfLmFyY2hlZ2x5cGguc3R5bGUudjEuVHlwb2dyYXBoeUgDiAEBEjIKB2NhbGxvdXQYByABKAsyHC5hcmNoZWdseXBoLnN0eWxlLnYxLkdseXBoMURIBIgBARIWCgljb21wb25lbnQYCCABKAlIBYgBARI8CgR0YWdzGAkgAygLMi4uYXJjaGVnbHlwaC5zdHlsZS52MS5Bbm5vdGF0aW9uRW50cnkuVGFnc0VudHJ5GisKCVRhZ3NFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBQgkKB19hbmNob3JCCQoHX2xheW91dEIICgZfc2hhcGVCDQoLX3R5cG9ncmFwaHlCCgoIX2NhbGxvdXRCDAoKX2NvbXBvbmVudCKfAQoQQW5ub3RhdGlvbkFuY2hvchIOCgZyZWZfaWQYASABKAkSLgoIcmVmX2tpbmQYAiABKA4yHC5hcmNoZWdseXBoLnN0eWxlLnYxLlJlZktpbmQSNwoPYW5jaG9yX3Bvc2l0aW9uGAMgASgLMhkuYXJjaGVnbHlwaC5zdHlsZS52MS5WZWMySACIAQFCEgoQX2FuY2hvcl9wb3NpdGlvbiKWBgoJU3R5bGVFZGl0EhYKDnNjaGVtYV92ZXJzaW9uGAEgASgNEgoKAmlkGAIgASgJEhYKCWJhc2VfaGFzaBgDIAEoCUgAiAEBEkAKD2VsZW1lbnRfY2hhbmdlcxgEIAMoCzInLmFyY2hlZ2x5cGguc3R5bGUudjEuRWxlbWVudFN0eWxlQ2hhbmdlEjoKDGVkZ2VfY2hhbmdlcxgFIAMoCzIkLmFyY2hlZ2x5cGguc3R5bGUudjEuRWRnZVN0eWxlQ2hhbmdlEkYKEmFubm90YXRpb25fY2hhbmdlcxgHIAMoCzIqLmFyY2hlZ2x5cGguc3R5bGUudjEuQW5ub3RhdGlvblN0eWxlQ2hhbmdlEjsKDGNhbnZhc19hZnRlchgIIAEoCzIgLmFyY2hlZ2x5cGguc3R5bGUudjEuQ2FudmFzU3R5bGVIAYgBARJFCgx0aGVtZXNfYWZ0ZXIYCSADKAsyLy5hcmNoZWdseXBoLnN0eWxlLnYxLlN0eWxlRWRpdC5UaGVtZXNBZnRlckVudHJ5EhMKBmF1dGhvchgKIAEoCUgCiAEBEhgKC2Rlc2NyaXB0aW9uGAsgASgJSAOIAQESFAoMdGltZXN0YW1wX21zGAwgASgEEjIKBXN0YXRlGA0gASgOMiMuYXJjaGVnbHlwaC5zdHlsZS52MS5TdHlsZUVkaXRTdGF0ZRIYCgtyZXZpZXdlZF9ieRgOIAEoCUgEiAEBEhsKDnJldmlld2VkX2F0X21zGA8gASgESAWIAQESNwoGdGhyZWFkGBAgASgLMiIuYXJjaGVnbHlwaC5zdHlsZS52MS5Db21tZW50VGhyZWFkSAaIAQEaMgoQVGhlbWVzQWZ0ZXJFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBQgwKCl9iYXNlX2hhc2hCDwoNX2NhbnZhc19hZnRlckIJCgdfYXV0aG9yQg4KDF9kZXNjcmlwdGlvbkIOCgxfcmV2aWV3ZWRfYnlCEQoPX3Jldmlld2VkX2F0X21zQgkKB190aHJlYWQinQIKEkVsZW1lbnRTdHlsZUNoYW5nZRISCgplbGVtZW50X2lkGAEgASgJEjkKC2NoYW5nZV90eXBlGAIgASgOMiQuYXJjaGVnbHlwaC5zdHlsZS52MS5TdHlsZUNoYW5nZVR5cGUSOgoFYWZ0ZXIYAyABKAsyJi5hcmNoZWdseXBoLnN0eWxlLnYxLkVsZW1lbnRTdHlsZUVudHJ5SACIAQESEwoLdW5zZXRfcGF0aHMYBCADKAkSMwoFa2luZHMYBSADKA4yJC5hcmNoZWdseXBoLnN0eWxlLnYxLlN0eWxlQ2hhbmdlS2luZBIYCgtkZXNjcmlwdGlvbhgGIAEoCUgBiAEBQggKBl9hZnRlckIOCgxfZGVzY3JpcHRpb24ilAIKD0VkZ2VTdHlsZUNoYW5nZRIPCgdlZGdlX2lkGAEgASgJEjkKC2NoYW5nZV90eXBlGAIgASgOMiQuYXJjaGVnbHlwaC5zdHlsZS52MS5TdHlsZUNoYW5nZVR5cGUSNwoFYWZ0ZXIYAyABKAsyIy5hcmNoZWdseXBoLnN0eWxlLnYxLkVkZ2VTdHlsZUVudHJ5SACIAQESEwoLdW5zZXRfcGF0aHMYBCADKAkSMwoFa2luZHMYBSADKA4yJC5hcmNoZWdseXBoLnN0eWxlLnYxLlN0eWxlQ2hhbmdlS2luZBIYCgtkZXNjcmlwdGlvbhgGIAEoCUgBiAEBQggKBl9hZnRlckIOCgxfZGVzY3JpcHRpb24ioQIKFUFubm90YXRpb25TdHlsZUNoYW5nZRIVCg1hbm5vdGF0aW9uX2lkGAEgASgJEjkKC2NoYW5nZV90eXBlGAIgASgOMiQuYXJjaGVnbHlwaC5zdHlsZS52MS5TdHlsZUNoYW5nZVR5cGUSOAoFYWZ0ZXIYAyABKAsyJC5hcmNoZWdseXBoLnN0eWxlLnYxLkFubm90YXRpb25FbnRyeUgAiAEBEhMKC3Vuc2V0X3BhdGhzGAQgAygJEjMKBWtpbmRzGAUgAygOMiQuYXJjaGVnbHlwaC5zdHlsZS52MS5TdHlsZUNoYW5nZUtpbmQSGAoLZGVzY3JpcHRpb24YBiABKAlIAYgBAUIICgZfYWZ0ZXJCDgoMX2Rlc2NyaXB0aW9uIqsBCg1Db21tZW50VGhyZWFkEi4KCGNvbW1lbnRzGAEgAygLMhwuYXJjaGVnbHlwaC5zdHlsZS52MS5Db21tZW50EhAKCHJlc29sdmVkGAIgASgIEhgKC3Jlc29sdmVkX2J5GAMgASgJSACIAQESGwoOcmVzb2x2ZWRfYXRfbXMYBCABKARIAYgBAUIOCgxfcmVzb2x2ZWRfYnlCEQoPX3Jlc29sdmVkX2F0X21zIn0KB0NvbW1lbnQSCgoCaWQYASABKAkSEwoGYXV0aG9yGAIgASgJSACIAQESFAoMdGltZXN0YW1wX21zGAMgASgEEgwKBGJvZHkYBCABKAkSFQoIcmVwbHlfdG8YBSABKAlIAYgBAUIJCgdfYXV0aG9yQgsKCV9yZXBseV90bypNCg5Ob2RlVmlzaWJpbGl0eRIfChtOT0RFX1ZJU0lCSUxJVFlfVU5TUEVDSUZJRUQQABIaChZOT0RFX1ZJU0lCSUxJVFlfSElEREVOEAEqjwEKD0dyb3VwUmVuZGVyTW9kZRIhCh1HUk9VUF9SRU5ERVJfTU9ERV9VTlNQRUNJRklFRBAAEhoKFkdST1VQX1JFTkRFUl9NT0RFX09QRU4QARIfChtHUk9VUF9SRU5ERVJfTU9ERV9ESVNTT0xWRUQQAhIcChhHUk9VUF9SRU5ERVJfTU9ERV9DTE9TRUQQAyp8CgtFZGdlUm91dGluZxIXChNST1VUSU5HX1VOU1BFQ0lGSUVEEAASFAoQUk9VVElOR19TVFJBSUdIVBABEhYKElJPVVRJTkdfT1JUSE9HT05BTBACEhIKDlJPVVRJTkdfQ1VSVkVEEAMSEgoOUk9VVElOR19NQU5VQUwQBCqVAQoQRWRnZVBhdGhQb3NpdGlvbhIdChlQQVRIX1BPU0lUSU9OX1VOU1BFQ0lGSUVEEAASFwoTUEFUSF9QT1NJVElPTl9TVEFSVBABEhgKFFBBVEhfUE9TSVRJT05fTUlERExFEAISFQoRUEFUSF9QT1NJVElPTl9FTkQQAxIYChRQQVRIX1BPU0lUSU9OX0NVU1RPTRAEKtwBChJHcm91cExhYmVsUG9zaXRpb24SGwoXR1JPVVBfTEFCRUxfVU5TUEVDSUZJRUQQABIYChRHUk9VUF9MQUJFTF9UT1BfTEVGVBABEhoKFkdST1VQX0xBQkVMX1RPUF9DRU5URVIQAhIZChVHUk9VUF9MQUJFTF9UT1BfUklHSFQQAxIbChdHUk9VUF9MQUJFTF9CT1RUT01fTEVGVBAEEh0KGUdST1VQX0xBQkVMX0JPVFRPTV9DRU5URVIQBRIcChhHUk9VUF9MQUJFTF9CT1RUT01fUklHSFQQBirhAQoJU2hhcGVUeXBlEhUKEVNIQVBFX1VOU1BFQ0lGSUVEEAASEgoOU0hBUEVfVFJJQU5HTEUQARIOCgpTSEFQRV9SRUNUEAISEgoOU0hBUEVfUEVOVEFHT04QAxIRCg1TSEFQRV9IRVhBR09OEAQSEgoOU0hBUEVfSEVQVEFHT04QBRIRCg1TSEFQRV9PQ1RBR09OEAYSEQoNU0hBUEVfTk9OQUdPThAHEhEKDVNIQVBFX0RFQ0FHT04QCBIRCg1TSEFQRV9FTExJUFNFEAkSEgoOU0hBUEVfQ1lMSU5ERVIQCirMAQoNU3Ryb2tlUGF0dGVybhIeChpTVFJPS0VfUEFUVEVSTl9VTlNQRUNJRklFRBAAEhgKFFNUUk9LRV9QQVRURVJOX1NPTElEEAESGQoVU1RST0tFX1BBVFRFUk5fREFTSEVEEAISGQoVU1RST0tFX1BBVFRFUk5fRE9UVEVEEAMSFwoTU1RST0tFX1BBVFRFUk5fUExVUxAEEhgKFFNUUk9LRV9QQVRURVJOX01JTlVTEAUSGAoUU1RST0tFX1BBVFRFUk5fREVMVEEQBipNCglTdHJva2VDYXASEwoPQ0FQX1VOU1BFQ0lGSUVEEAASDAoIQ0FQX0JVVFQQARINCglDQVBfUk9VTkQQAhIOCgpDQVBfU1FVQVJFEAMqUgoKU3Ryb2tlSm9pbhIUChBKT0lOX1VOU1BFQ0lGSUVEEAASDgoKSk9JTl9NSVRFUhABEg4KCkpPSU5fUk9VTkQQAhIOCgpKT0lOX0JFVkVMEAMqUgoMR3JhZGllbnRUeXBlEhgKFEdSQURJRU5UX1VOU1BFQ0lGSUVEEAASEwoPR1JBRElFTlRfTElORUFSEAESEwoPR1JBRElFTlRfUkFESUFMEAIqggEKCkZvbnRXZWlnaHQSFgoSV0VJR0hUX1VOU1BFQ0lGSUVEEAASEAoMV0VJR0hUX0xJR0hUEAESEQoNV0VJR0hUX05PUk1BTBACEhEKDVdFSUdIVF9NRURJVU0QAxITCg9XRUlHSFRfU0VNSUJPTEQQBBIPCgtXRUlHSFRfQk9MRBAFKlUKCVRleHRBbGlnbhIVChFBTElHTl9VTlNQRUNJRklFRBAAEhAKDEFMSUdOX0NFTlRFUhABEg4KCkFMSUdOX0xFRlQQAhIPCgtBTElHTl9SSUdIVBADKqsBChBBcnJvd2hlYWRWYXJpYW50EhkKFUFSUk9XSEVBRF9VTlNQRUNJRklFRBAAEhIKDkFSUk9XSEVBRF9OT05FEAESEgoOQVJST1dIRUFEX09QRU4QAhIUChBBUlJPV0hFQURfRklMTEVEEAMSFQoRQVJST1dIRUFEX0RJQU1PTkQQBBIUChBBUlJPV0hFQURfQ0lSQ0xFEAUSEQoNQVJST1dIRUFEX1RFRRAGKlcKDkRlY29yYXRpb25LaW5kEhoKFkRFQ09SQVRJT05fVU5TUEVDSUZJRUQQABIUChBERUNPUkFUSU9OX0JBREdFEAESEwoPREVDT1JBVElPTl9JQ09OEAIqTAoHUmVmS2luZBIYChRSRUZfS0lORF9VTlNQRUNJRklFRBAAEhQKEFJFRl9LSU5EX0VMRU1FTlQQARIRCg1SRUZfS0lORF9FREdFEAIqkAEKD1N0eWxlQ2hhbmdlVHlwZRIhCh1TVFlMRV9DSEFOR0VfVFlQRV9VTlNQRUNJRklFRBAAEhsKF1NUWUxFX0NIQU5HRV9UWVBFX0FEREVEEAESHQoZU1RZTEVfQ0hBTkdFX1RZUEVfREVMRVRFRBACEh4KGlNUWUxFX0NIQU5HRV9UWVBFX01PRElGSUVEEAMqsAIKD1N0eWxlQ2hhbmdlS2luZBIhCh1TVFlMRV9DSEFOR0VfS0lORF9VTlNQRUNJRklFRBAAEhwKGFNUWUxFX0NIQU5HRV9LSU5EX0xBWU9VVBABEhsKF1NUWUxFX0NIQU5HRV9LSU5EX1NIQVBFEAISIAocU1RZTEVfQ0hBTkdFX0tJTkRfQ09OTkVDVElPThADEiAKHFNUWUxFX0NIQU5HRV9LSU5EX1RZUE9HUkFQSFkQBBIdChlTVFlMRV9DSEFOR0VfS0lORF9DQUxMT1VUEAUSHwobU1RZTEVfQ0hBTkdFX0tJTkRfQ09NUE9ORU5UEAYSHAoYU1RZTEVfQ0hBTkdFX0tJTkRfQU5DSE9SEAcSHQoZU1RZTEVfQ0hBTkdFX0tJTkRfQ09OVEVOVBAIKo0BCg5TdHlsZUVkaXRTdGF0ZRIgChxTVFlMRV9FRElUX1NUQVRFX1VOU1BFQ0lGSUVEEAASHAoYU1RZTEVfRURJVF9TVEFURV9QRU5ESU5HEAESHAoYU1RZTEVfRURJVF9TVEFURV9BUFBMSUVEEAISHQoZU1RZTEVfRURJVF9TVEFURV9SRUpFQ1RFRBADYgZwcm90bzM", [file_content]);
var StylesheetSchema = /* @__PURE__ */ messageDesc(file_style, 0);
var CanvasStyleSchema = /* @__PURE__ */ messageDesc(file_style, 1);
var ElementStyleEntrySchema = /* @__PURE__ */ messageDesc(file_style, 2);
var EdgeStyleEntrySchema = /* @__PURE__ */ messageDesc(file_style, 3);
var BoxLayoutSchema = /* @__PURE__ */ messageDesc(file_style, 6);
var Glyph2DSchema = /* @__PURE__ */ messageDesc(file_style, 8);
var Glyph1DSchema = /* @__PURE__ */ messageDesc(file_style, 9);
var TypographySchema = /* @__PURE__ */ messageDesc(file_style, 10);
var StrokeSchema = /* @__PURE__ */ messageDesc(file_style, 11);
var FillSchema = /* @__PURE__ */ messageDesc(file_style, 12);
var GlowSchema = /* @__PURE__ */ messageDesc(file_style, 15);
var ArrowheadsSchema = /* @__PURE__ */ messageDesc(file_style, 16);
var Vec2Schema = /* @__PURE__ */ messageDesc(file_style, 18);
var ColorSchema = /* @__PURE__ */ messageDesc(file_style, 19);
var AnnotationEntrySchema = /* @__PURE__ */ messageDesc(file_style, 20);

// packages/proto/src/gen/theme_pb.ts
var file_theme = /* @__PURE__ */ fileDesc("Cgt0aGVtZS5wcm90bxITYXJjaGVnbHlwaC50aGVtZS52MSK1BQoFVGhlbWUSFgoOc2NoZW1hX3ZlcnNpb24YASABKA0SDAoEbmFtZRgCIAEoCRIYCgtkZXNjcmlwdGlvbhgDIAEoCUgAiAEBEhQKB2V4dGVuZHMYBCABKAlIAYgBARIrCgZ0b2tlbnMYBSABKAsyGy5hcmNoZWdseXBoLnRoZW1lLnYxLlRva2VucxI7Cg9ub2RlX2NvbXBvbmVudHMYBiADKAsyIi5hcmNoZWdseXBoLnRoZW1lLnYxLk5vZGVDb21wb25lbnQSOwoPZWRnZV9jb21wb25lbnRzGAcgAygLMiIuYXJjaGVnbHlwaC50aGVtZS52MS5FZGdlQ29tcG9uZW50EjwKEGdyb3VwX2NvbXBvbmVudHMYCCADKAsyIi5hcmNoZWdseXBoLnRoZW1lLnYxLk5vZGVDb21wb25lbnQSRwoVYW5ub3RhdGlvbl9jb21wb25lbnRzGAkgAygLMiguYXJjaGVnbHlwaC50aGVtZS52MS5Bbm5vdGF0aW9uQ29tcG9uZW50EiMKFmRlZmF1bHRfbm9kZV9jb21wb25lbnQYCiABKAlIAogBARIjChZkZWZhdWx0X2VkZ2VfY29tcG9uZW50GAsgASgJSAOIAQESJAoXZGVmYXVsdF9ncm91cF9jb21wb25lbnQYDCABKAlIBIgBARIpChxkZWZhdWx0X2Fubm90YXRpb25fY29tcG9uZW50GA0gASgJSAWIAQFCDgoMX2Rlc2NyaXB0aW9uQgoKCF9leHRlbmRzQhkKF19kZWZhdWx0X25vZGVfY29tcG9uZW50QhkKF19kZWZhdWx0X2VkZ2VfY29tcG9uZW50QhoKGF9kZWZhdWx0X2dyb3VwX2NvbXBvbmVudEIfCh1fZGVmYXVsdF9hbm5vdGF0aW9uX2NvbXBvbmVudCKiAQoNTm9kZUNvbXBvbmVudBIMCgRuYW1lGAEgASgJEjAKBXNoYXBlGAIgASgLMhwuYXJjaGVnbHlwaC5zdHlsZS52MS5HbHlwaDJESACIAQESOAoKdHlwb2dyYXBoeRgDIAEoCzIfLmFyY2hlZ2x5cGguc3R5bGUudjEuVHlwb2dyYXBoeUgBiAEBQggKBl9zaGFwZUINCgtfdHlwb2dyYXBoeSKsAQoNRWRnZUNvbXBvbmVudBIMCgRuYW1lGAEgASgJEjUKCmNvbm5lY3Rpb24YAiABKAsyHC5hcmNoZWdseXBoLnN0eWxlLnYxLkdseXBoMURIAIgBARI4Cgp0eXBvZ3JhcGh5GAMgASgLMh8uYXJjaGVnbHlwaC5zdHlsZS52MS5UeXBvZ3JhcGh5SAGIAQFCDQoLX2Nvbm5lY3Rpb25CDQoLX3R5cG9ncmFwaHki6AEKE0Fubm90YXRpb25Db21wb25lbnQSDAoEbmFtZRgBIAEoCRIwCgVzaGFwZRgCIAEoCzIcLmFyY2hlZ2x5cGguc3R5bGUudjEuR2x5cGgyREgAiAEBEjgKCnR5cG9ncmFwaHkYAyABKAsyHy5hcmNoZWdseXBoLnN0eWxlLnYxLlR5cG9ncmFwaHlIAYgBARIyCgdjYWxsb3V0GAQgASgLMhwuYXJjaGVnbHlwaC5zdHlsZS52MS5HbHlwaDFESAKIAQFCCAoGX3NoYXBlQg0KC190eXBvZ3JhcGh5QgoKCF9jYWxsb3V0Ip4FCgZUb2tlbnMSOQoHcGFsZXR0ZRgBIAMoCzIoLmFyY2hlZ2x5cGgudGhlbWUudjEuVG9rZW5zLlBhbGV0dGVFbnRyeRI1CgVyb2xlcxgEIAMoCzImLmFyY2hlZ2x5cGgudGhlbWUudjEuVG9rZW5zLlJvbGVzRW50cnkSNQoFZm9udHMYAiADKAsyJi5hcmNoZWdseXBoLnRoZW1lLnYxLlRva2Vucy5Gb250c0VudHJ5EjUKBXNpemVzGAMgAygLMiYuYXJjaGVnbHlwaC50aGVtZS52MS5Ub2tlbnMuU2l6ZXNFbnRyeRI3CgZkYXNoZXMYBSADKAsyJy5hcmNoZWdseXBoLnRoZW1lLnYxLlRva2Vucy5EYXNoZXNFbnRyeRJACgtzaGFwZV9wYXRocxgGIAMoCzIrLmFyY2hlZ2x5cGgudGhlbWUudjEuVG9rZW5zLlNoYXBlUGF0aHNFbnRyeRouCgxQYWxldHRlRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ARosCgpSb2xlc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEaSwoKRm9udHNFbnRyeRILCgNrZXkYASABKAkSLAoFdmFsdWUYAiABKAsyHS5hcmNoZWdseXBoLnRoZW1lLnYxLkZvbnRTcGVjOgI4ARosCgpTaXplc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoAToCOAEaLQoLRGFzaGVzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ARoxCg9TaGFwZVBhdGhzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASJ3CghGb250U3BlYxIOCgZmYW1pbHkYASABKAkSEQoEc2l6ZRgCIAEoAUgAiAEBEjQKBndlaWdodBgDIAEoDjIfLmFyY2hlZ2x5cGguc3R5bGUudjEuRm9udFdlaWdodEgBiAEBQgcKBV9zaXplQgkKB193ZWlnaHRiBnByb3RvMw", [file_style]);
var ThemeSchema = /* @__PURE__ */ messageDesc(file_theme, 0);
var NodeComponentSchema = /* @__PURE__ */ messageDesc(file_theme, 1);
var EdgeComponentSchema = /* @__PURE__ */ messageDesc(file_theme, 2);
var AnnotationComponentSchema = /* @__PURE__ */ messageDesc(file_theme, 3);
var TokensSchema = /* @__PURE__ */ messageDesc(file_theme, 4);
var FontSpecSchema = /* @__PURE__ */ messageDesc(file_theme, 5);

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/gen/google/protobuf/any_pb.js
var file_google_protobuf_any = /* @__PURE__ */ fileDesc("Chlnb29nbGUvcHJvdG9idWYvYW55LnByb3RvEg9nb29nbGUucHJvdG9idWYiJgoDQW55EhAKCHR5cGVfdXJsGAEgASgJEg0KBXZhbHVlGAIgASgMQnYKE2NvbS5nb29nbGUucHJvdG9idWZCCEFueVByb3RvUAFaLGdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL2FueXBiogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM");
var AnySchema = /* @__PURE__ */ messageDesc(file_google_protobuf_any, 0);

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/any.js
function anyPack(schema, message, into) {
  let ret = false;
  if (!into) {
    into = create(AnySchema);
    ret = true;
  }
  into.value = toBinary(schema, message);
  into.typeUrl = typeNameToUrl(message.$typeName);
  return ret ? into : undefined;
}
function anyIs(any, descOrTypeName) {
  if (any.typeUrl === "") {
    return false;
  }
  const want = typeof descOrTypeName == "string" ? descOrTypeName : descOrTypeName.typeName;
  const got = typeUrlToName(any.typeUrl);
  return want === got;
}
function anyUnpack(any, registryOrMessageDesc) {
  if (any.typeUrl === "") {
    return;
  }
  const desc = registryOrMessageDesc.kind == "message" ? registryOrMessageDesc : registryOrMessageDesc.getMessage(typeUrlToName(any.typeUrl));
  if (!desc || !anyIs(any, desc)) {
    return;
  }
  return fromBinary(desc, any.value);
}
function typeNameToUrl(name) {
  return `type.googleapis.com/${name}`;
}
function typeUrlToName(url) {
  const slash = url.lastIndexOf("/");
  const name = slash >= 0 ? url.substring(slash + 1) : url;
  if (!name.length) {
    throw new Error(`invalid type url: ${url}`);
  }
  return name;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/gen/google/protobuf/struct_pb.js
var file_google_protobuf_struct = /* @__PURE__ */ fileDesc("Chxnb29nbGUvcHJvdG9idWYvc3RydWN0LnByb3RvEg9nb29nbGUucHJvdG9idWYihAEKBlN0cnVjdBIzCgZmaWVsZHMYASADKAsyIy5nb29nbGUucHJvdG9idWYuU3RydWN0LkZpZWxkc0VudHJ5GkUKC0ZpZWxkc0VudHJ5EgsKA2tleRgBIAEoCRIlCgV2YWx1ZRgCIAEoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZToCOAEi6gEKBVZhbHVlEjAKCm51bGxfdmFsdWUYASABKA4yGi5nb29nbGUucHJvdG9idWYuTnVsbFZhbHVlSAASFgoMbnVtYmVyX3ZhbHVlGAIgASgBSAASFgoMc3RyaW5nX3ZhbHVlGAMgASgJSAASFAoKYm9vbF92YWx1ZRgEIAEoCEgAEi8KDHN0cnVjdF92YWx1ZRgFIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RIABIwCgpsaXN0X3ZhbHVlGAYgASgLMhouZ29vZ2xlLnByb3RvYnVmLkxpc3RWYWx1ZUgAQgYKBGtpbmQiMwoJTGlzdFZhbHVlEiYKBnZhbHVlcxgBIAMoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZSobCglOdWxsVmFsdWUSDgoKTlVMTF9WQUxVRRAAQn8KE2NvbS5nb29nbGUucHJvdG9idWZCC1N0cnVjdFByb3RvUAFaL2dvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3N0cnVjdHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM");
var StructSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_struct, 0);
var ValueSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_struct, 1);
var ListValueSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_struct, 2);
var NullValue;
(function(NullValue2) {
  NullValue2[NullValue2["NULL_VALUE"] = 0] = "NULL_VALUE";
})(NullValue || (NullValue = {}));

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/extensions.js
function getExtension(message, extension) {
  assertExtendee(extension, message);
  const ufs = filterUnknownFields(message.$unknown, extension);
  const [container, field, get3] = createExtensionContainer(extension);
  for (const uf of ufs) {
    readField(container, new BinaryReader(uf.data), field, uf.wireType, {
      readUnknownFields: true
    });
  }
  return get3();
}
function setExtension(message, extension, value) {
  var _a;
  assertExtendee(extension, message);
  const ufs = ((_a = message.$unknown) !== null && _a !== undefined ? _a : []).filter((uf) => uf.no !== extension.number);
  const [container, field] = createExtensionContainer(extension, value);
  const writer = new BinaryWriter;
  writeField(writer, { writeUnknownFields: true }, container, field);
  const reader = new BinaryReader(writer.finish());
  while (reader.pos < reader.len) {
    const [no, wireType] = reader.tag();
    const data = reader.skip(wireType, no);
    ufs.push({ no, wireType, data });
  }
  message.$unknown = ufs;
}
function filterUnknownFields(unknownFields, extension) {
  if (unknownFields === undefined)
    return [];
  if (extension.fieldKind === "enum" || extension.fieldKind === "scalar") {
    for (let i = unknownFields.length - 1;i >= 0; --i) {
      if (unknownFields[i].no == extension.number) {
        return [unknownFields[i]];
      }
    }
    return [];
  }
  return unknownFields.filter((uf) => uf.no === extension.number);
}
function createExtensionContainer(extension, value) {
  const localName = extension.typeName;
  const field = Object.assign(Object.assign({}, extension), { kind: "field", parent: extension.extendee, localName });
  const desc = Object.assign(Object.assign({}, extension.extendee), { fields: [field], members: [field], oneofs: [] });
  const container = create(desc, value !== undefined ? { [localName]: value } : undefined);
  return [
    reflect(desc, container),
    field,
    () => {
      const value2 = container[localName];
      if (value2 === undefined) {
        const desc2 = extension.message;
        if (isWrapperDesc(desc2)) {
          return scalarZeroValue(desc2.fields[0].scalar, desc2.fields[0].longAsString);
        }
        return create(desc2);
      }
      return value2;
    }
  ];
}
function assertExtendee(extension, message) {
  if (extension.extendee.typeName != message.$typeName) {
    throw new Error(`extension ${extension.typeName} can only be applied to message ${extension.extendee.typeName}`);
  }
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/equals.js
function equals3(schema, a, b, options) {
  if (a.$typeName != schema.typeName || b.$typeName != schema.typeName) {
    return false;
  }
  if (a === b) {
    return true;
  }
  return reflectEquals(reflect(schema, a), reflect(schema, b), options);
}
function reflectEquals(a, b, opts) {
  if (a.desc.typeName === "google.protobuf.Any" && (opts === null || opts === undefined ? undefined : opts.unpackAny) == true) {
    return anyUnpackedEquals(a.message, b.message, opts);
  }
  for (const f of a.fields) {
    if (!fieldEquals(f, a, b, opts)) {
      return false;
    }
  }
  if ((opts === null || opts === undefined ? undefined : opts.unknown) == true && !unknownEquals(a, b, opts.registry)) {
    return false;
  }
  if ((opts === null || opts === undefined ? undefined : opts.extensions) == true && !extensionsEquals(a, b, opts)) {
    return false;
  }
  return true;
}
function fieldEquals(f, a, b, opts) {
  if (!a.isSet(f) && !b.isSet(f)) {
    return true;
  }
  if (!a.isSet(f) || !b.isSet(f)) {
    return false;
  }
  switch (f.fieldKind) {
    case "scalar":
      return scalarEquals(f.scalar, a.get(f), b.get(f));
    case "enum":
      return a.get(f) === b.get(f);
    case "message":
      return reflectEquals(a.get(f), b.get(f), opts);
    case "map": {
      const mapA = a.get(f);
      const mapB = b.get(f);
      const keys = [];
      for (const k of mapA.keys()) {
        if (!mapB.has(k)) {
          return false;
        }
        keys.push(k);
      }
      for (const k of mapB.keys()) {
        if (!mapA.has(k)) {
          return false;
        }
      }
      for (const key of keys) {
        const va = mapA.get(key);
        const vb = mapB.get(key);
        if (va === vb) {
          continue;
        }
        switch (f.mapKind) {
          case "enum":
            return false;
          case "message":
            if (!reflectEquals(va, vb, opts)) {
              return false;
            }
            break;
          case "scalar":
            if (!scalarEquals(f.scalar, va, vb)) {
              return false;
            }
            break;
        }
      }
      break;
    }
    case "list": {
      const listA = a.get(f);
      const listB = b.get(f);
      if (listA.size != listB.size) {
        return false;
      }
      for (let i = 0;i < listA.size; i++) {
        const va = listA.get(i);
        const vb = listB.get(i);
        if (va === vb) {
          continue;
        }
        switch (f.listKind) {
          case "enum":
            return false;
          case "message":
            if (!reflectEquals(va, vb, opts)) {
              return false;
            }
            break;
          case "scalar":
            if (!scalarEquals(f.scalar, va, vb)) {
              return false;
            }
            break;
        }
      }
      break;
    }
  }
  return true;
}
function anyUnpackedEquals(a, b, opts) {
  if (a.typeUrl !== b.typeUrl) {
    return false;
  }
  const unpackedA = anyUnpack(a, opts.registry);
  const unpackedB = anyUnpack(b, opts.registry);
  if (unpackedA && unpackedB) {
    const schema = opts.registry.getMessage(unpackedA.$typeName);
    if (schema) {
      return equals3(schema, unpackedA, unpackedB, opts);
    }
  }
  return scalarEquals(ScalarType.BYTES, a.value, b.value);
}
function unknownEquals(a, b, registry) {
  function getTrulyUnknown(msg, registry2) {
    var _a;
    const u = (_a = msg.getUnknown()) !== null && _a !== undefined ? _a : [];
    return registry2 ? u.filter((uf) => !registry2.getExtensionFor(msg.desc, uf.no)) : u;
  }
  const unknownA = getTrulyUnknown(a, registry);
  const unknownB = getTrulyUnknown(b, registry);
  if (unknownA.length != unknownB.length) {
    return false;
  }
  for (let i = 0;i < unknownA.length; i++) {
    const a2 = unknownA[i];
    const b2 = unknownB[i];
    if (a2.no != b2.no) {
      return false;
    }
    if (a2.wireType != b2.wireType) {
      return false;
    }
    if (!scalarEquals(ScalarType.BYTES, a2.data, b2.data)) {
      return false;
    }
  }
  return true;
}
function extensionsEquals(a, b, opts) {
  function getSetExtensions(msg, registry) {
    var _a;
    return ((_a = msg.getUnknown()) !== null && _a !== undefined ? _a : []).map((uf) => registry.getExtensionFor(msg.desc, uf.no)).filter((e) => e != null).filter((e, index, arr) => arr.indexOf(e) === index);
  }
  const extensionsA = getSetExtensions(a, opts.registry);
  const extensionsB = getSetExtensions(b, opts.registry);
  if (extensionsA.length != extensionsB.length || extensionsA.some((e) => !extensionsB.includes(e))) {
    return false;
  }
  for (const extension of extensionsA) {
    const [containerA, field] = createExtensionContainer(extension, getExtension(a.message, extension));
    const [containerB] = createExtensionContainer(extension, getExtension(b.message, extension));
    if (!fieldEquals(field, containerA, containerB, opts)) {
      return false;
    }
  }
  return true;
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/to-json.js
var LEGACY_REQUIRED3 = 3;
var IMPLICIT4 = 2;
var jsonWriteDefaults = {
  alwaysEmitImplicit: false,
  enumAsInteger: false,
  useProtoFieldName: false
};
function makeWriteOptions2(options) {
  return options ? Object.assign(Object.assign({}, jsonWriteDefaults), options) : jsonWriteDefaults;
}
function toJson2(schema, message, options) {
  return reflectToJson(reflect(schema, message), makeWriteOptions2(options));
}
function reflectToJson(msg, opts) {
  var _a;
  const wktJson = tryWktToJson(msg, opts);
  if (wktJson !== undefined)
    return wktJson;
  const json = {};
  for (const f of msg.sortedFields) {
    if (!msg.isSet(f)) {
      if (f.presence == LEGACY_REQUIRED3) {
        throw new Error(`cannot encode ${f} to JSON: required field not set`);
      }
      if (!opts.alwaysEmitImplicit || f.presence !== IMPLICIT4) {
        continue;
      }
    }
    const jsonValue = fieldToJson(f, msg.get(f), opts);
    if (jsonValue !== undefined) {
      json[jsonName(f, opts)] = jsonValue;
    }
  }
  if (opts.registry) {
    const tagSeen = new Set;
    for (const { no } of (_a = msg.getUnknown()) !== null && _a !== undefined ? _a : []) {
      if (!tagSeen.has(no)) {
        tagSeen.add(no);
        const extension = opts.registry.getExtensionFor(msg.desc, no);
        if (!extension) {
          continue;
        }
        const value = getExtension(msg.message, extension);
        const [container, field] = createExtensionContainer(extension, value);
        const jsonValue = fieldToJson(field, container.get(field), opts);
        if (jsonValue !== undefined) {
          json[extension.jsonName] = jsonValue;
        }
      }
    }
  }
  return json;
}
function fieldToJson(f, val, opts) {
  switch (f.fieldKind) {
    case "scalar":
      return scalarToJson(f, val);
    case "message":
      return reflectToJson(val, opts);
    case "enum":
      return enumToJsonInternal(f.enum, val, opts.enumAsInteger);
    case "list":
      return listToJson(val, opts);
    case "map":
      return mapToJson(val, opts);
  }
}
function mapToJson(map7, opts) {
  const f = map7.field();
  const jsonObj = {};
  switch (f.mapKind) {
    case "scalar":
      for (const [entryKey, entryValue] of map7) {
        jsonObj[entryKey] = scalarToJson(f, entryValue);
      }
      break;
    case "message":
      for (const [entryKey, entryValue] of map7) {
        jsonObj[entryKey] = reflectToJson(entryValue, opts);
      }
      break;
    case "enum":
      for (const [entryKey, entryValue] of map7) {
        jsonObj[entryKey] = enumToJsonInternal(f.enum, entryValue, opts.enumAsInteger);
      }
      break;
  }
  return opts.alwaysEmitImplicit || map7.size > 0 ? jsonObj : undefined;
}
function listToJson(list, opts) {
  const f = list.field();
  const jsonArr = [];
  switch (f.listKind) {
    case "scalar":
      for (const item of list) {
        jsonArr.push(scalarToJson(f, item));
      }
      break;
    case "enum":
      for (const item of list) {
        jsonArr.push(enumToJsonInternal(f.enum, item, opts.enumAsInteger));
      }
      break;
    case "message":
      for (const item of list) {
        jsonArr.push(reflectToJson(item, opts));
      }
      break;
  }
  return opts.alwaysEmitImplicit || jsonArr.length > 0 ? jsonArr : undefined;
}
function enumToJsonInternal(desc, value, enumAsInteger) {
  var _a;
  if (typeof value != "number") {
    throw new Error(`cannot encode ${desc} to JSON: expected number, got ${formatVal(value)}`);
  }
  if (desc.typeName == "google.protobuf.NullValue") {
    return null;
  }
  if (enumAsInteger) {
    return value;
  }
  const val = desc.value[value];
  return (_a = val === null || val === undefined ? undefined : val.name) !== null && _a !== undefined ? _a : value;
}
function scalarToJson(field, value) {
  var _a, _b, _c, _d, _e, _f;
  switch (field.scalar) {
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      if (typeof value != "number") {
        throw new Error(`cannot encode ${field} to JSON: ${(_a = checkField(field, value)) === null || _a === undefined ? undefined : _a.message}`);
      }
      return value;
    case ScalarType.FLOAT:
    case ScalarType.DOUBLE:
      if (typeof value != "number") {
        throw new Error(`cannot encode ${field} to JSON: ${(_b = checkField(field, value)) === null || _b === undefined ? undefined : _b.message}`);
      }
      if (Number.isNaN(value))
        return "NaN";
      if (value === Number.POSITIVE_INFINITY)
        return "Infinity";
      if (value === Number.NEGATIVE_INFINITY)
        return "-Infinity";
      return value;
    case ScalarType.STRING:
      if (typeof value != "string") {
        throw new Error(`cannot encode ${field} to JSON: ${(_c = checkField(field, value)) === null || _c === undefined ? undefined : _c.message}`);
      }
      return value;
    case ScalarType.BOOL:
      if (typeof value != "boolean") {
        throw new Error(`cannot encode ${field} to JSON: ${(_d = checkField(field, value)) === null || _d === undefined ? undefined : _d.message}`);
      }
      return value;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (typeof value == "bigint" || typeof value == "string" || typeof value == "number" && Number.isInteger(value)) {
        return value.toString();
      }
      throw new Error(`cannot encode ${field} to JSON: ${(_e = checkField(field, value)) === null || _e === undefined ? undefined : _e.message}`);
    case ScalarType.BYTES:
      if (value instanceof Uint8Array) {
        return base64Encode(value);
      }
      throw new Error(`cannot encode ${field} to JSON: ${(_f = checkField(field, value)) === null || _f === undefined ? undefined : _f.message}`);
  }
}
function jsonName(f, opts) {
  return opts.useProtoFieldName ? f.name : f.jsonName;
}
function tryWktToJson(msg, opts) {
  if (!msg.desc.typeName.startsWith("google.protobuf.")) {
    return;
  }
  switch (msg.desc.typeName) {
    case "google.protobuf.Any":
      return anyToJson(msg.message, opts);
    case "google.protobuf.Timestamp":
      return timestampToJson(msg.message);
    case "google.protobuf.Duration":
      return durationToJson(msg.message);
    case "google.protobuf.FieldMask":
      return fieldMaskToJson(msg.message);
    case "google.protobuf.Struct":
      return structToJson(msg.message);
    case "google.protobuf.Value":
      return valueToJson(msg.message);
    case "google.protobuf.ListValue":
      return listValueToJson(msg.message);
    default:
      if (isWrapperDesc(msg.desc)) {
        const valueField = msg.desc.fields[0];
        return scalarToJson(valueField, msg.get(valueField));
      }
      return;
  }
}
function anyToJson(val, opts) {
  if (val.typeUrl === "") {
    return {};
  }
  const { registry } = opts;
  let message;
  let desc;
  if (registry) {
    message = anyUnpack(val, registry);
    if (message) {
      desc = registry.getMessage(message.$typeName);
    }
  }
  if (!desc || !message) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: "${val.typeUrl}" is not in the type registry`);
  }
  const reflected = reflect(desc, message);
  const json = hasCustomJsonRepresentation(desc) ? { value: tryWktToJson(reflected, opts) } : reflectToJson(reflected, opts);
  json["@type"] = val.typeUrl;
  return json;
}
function durationToJson(val) {
  const seconds = Number(val.seconds);
  const nanos2 = val.nanos;
  if (seconds > 315576000000 || seconds < -315576000000) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: value out of range`);
  }
  if (seconds > 0 && nanos2 < 0 || seconds < 0 && nanos2 > 0) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: nanos sign must match seconds sign`);
  }
  let text = val.seconds.toString();
  if (nanos2 !== 0) {
    let nanosStr = Math.abs(nanos2).toString();
    nanosStr = "0".repeat(9 - nanosStr.length) + nanosStr;
    if (nanosStr.substring(3) === "000000") {
      nanosStr = nanosStr.substring(0, 3);
    } else if (nanosStr.substring(6) === "000") {
      nanosStr = nanosStr.substring(0, 6);
    }
    text += "." + nanosStr;
    if (nanos2 < 0 && seconds == 0) {
      text = "-" + text;
    }
  }
  return text + "s";
}
function fieldMaskToJson(val) {
  return val.paths.map((p) => {
    if (protoSnakeCase(protoCamelCase(p)) !== p) {
      throw new Error(`cannot encode message ${val.$typeName} to JSON: lowerCamelCase of path name "${p}" is irreversible`);
    }
    return protoCamelCase(p);
  }).join(",");
}
function structToJson(val) {
  const json = {};
  for (const [k, v] of Object.entries(val.fields)) {
    json[k] = valueToJson(v);
  }
  return json;
}
function valueToJson(val) {
  switch (val.kind.case) {
    case "nullValue":
      return null;
    case "numberValue":
      if (!Number.isFinite(val.kind.value)) {
        throw new Error(`${val.$typeName} cannot be NaN or Infinity`);
      }
      return val.kind.value;
    case "boolValue":
      return val.kind.value;
    case "stringValue":
      return val.kind.value;
    case "structValue":
      return structToJson(val.kind.value);
    case "listValue":
      return listValueToJson(val.kind.value);
    default:
      throw new Error(`${val.$typeName} must have a value`);
  }
}
function listValueToJson(val) {
  return val.values.map(valueToJson);
}
function timestampToJson(val) {
  const ms = Number(val.seconds) * 1000;
  if (ms < Date.parse("0001-01-01T00:00:00Z") || ms > Date.parse("9999-12-31T23:59:59Z")) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
  }
  if (val.nanos < 0) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: nanos must not be negative`);
  }
  if (val.nanos > 999999999) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: nanos must not be greater than 99999999`);
  }
  let z = "Z";
  if (val.nanos > 0) {
    const nanosStr = (val.nanos + 1e9).toString().substring(1);
    if (nanosStr.substring(3) === "000000") {
      z = "." + nanosStr.substring(0, 3) + "Z";
    } else if (nanosStr.substring(6) === "000") {
      z = "." + nanosStr.substring(0, 6) + "Z";
    } else {
      z = "." + nanosStr + "Z";
    }
  }
  return new Date(ms).toISOString().replace(".000Z", z);
}

// node_modules/.bun/@bufbuild+protobuf@2.12.0/node_modules/@bufbuild/protobuf/dist/esm/from-json.js
var jsonReadDefaults = {
  ignoreUnknownFields: false
};
function makeReadOptions2(options) {
  return options ? Object.assign(Object.assign({}, jsonReadDefaults), options) : jsonReadDefaults;
}
function fromJson(schema, json, options) {
  const msg = reflect(schema);
  try {
    readMessage2(msg, json, makeReadOptions2(options));
  } catch (e) {
    if (isFieldError(e)) {
      throw new Error(`cannot decode ${e.field()} from JSON: ${e.message}`, {
        cause: e
      });
    }
    throw e;
  }
  return msg.message;
}
var messageJsonFields = new WeakMap;
function getJsonField(desc, jsonKey) {
  var _a;
  if (!messageJsonFields.has(desc)) {
    const jsonNames = new Map;
    for (const field of desc.fields) {
      jsonNames.set(field.name, field).set(field.jsonName, field);
    }
    messageJsonFields.set(desc, jsonNames);
  }
  return (_a = messageJsonFields.get(desc)) === null || _a === undefined ? undefined : _a.get(jsonKey);
}
function readMessage2(msg, json, opts) {
  var _a;
  if (tryWktFromJson(msg, json, opts)) {
    return;
  }
  if (json == null || Array.isArray(json) || typeof json != "object") {
    throw new Error(`cannot decode ${msg.desc} from JSON: ${formatVal(json)}`);
  }
  const oneofSeen = new Map;
  for (const [jsonKey, jsonValue] of Object.entries(json)) {
    const field = getJsonField(msg.desc, jsonKey);
    if (field) {
      if (field.oneof) {
        if (jsonValue === null && field.fieldKind == "scalar") {
          continue;
        }
        const seen2 = oneofSeen.get(field.oneof);
        if (seen2 !== undefined) {
          throw new FieldError(field.oneof, `oneof set multiple times by ${seen2.name} and ${field.name}`);
        }
        oneofSeen.set(field.oneof, field);
      }
      readField2(msg, field, jsonValue, opts);
    } else {
      let extension = undefined;
      if (jsonKey.startsWith("[") && jsonKey.endsWith("]") && (extension = (_a = opts.registry) === null || _a === undefined ? undefined : _a.getExtension(jsonKey.substring(1, jsonKey.length - 1))) && extension.extendee.typeName === msg.desc.typeName) {
        const [container, field2, get3] = createExtensionContainer(extension);
        readField2(container, field2, jsonValue, opts);
        setExtension(msg.message, extension, get3());
      }
      if (!extension && !opts.ignoreUnknownFields) {
        throw new Error(`cannot decode ${msg.desc} from JSON: key "${jsonKey}" is unknown`);
      }
    }
  }
}
function readField2(msg, field, json, opts) {
  switch (field.fieldKind) {
    case "scalar":
      readScalarField(msg, field, json);
      break;
    case "enum":
      readEnumField(msg, field, json, opts);
      break;
    case "message":
      readMessageField2(msg, field, json, opts);
      break;
    case "list":
      readListField2(msg.get(field), json, opts);
      break;
    case "map":
      readMapField(msg.get(field), json, opts);
      break;
  }
}
function readListOrMapItem(field, json, opts) {
  if (field.scalar && json !== null) {
    return scalarFromJson(field, json);
  }
  if (field.message && !isResetSentinelNullValue(field, json)) {
    const msgValue = reflect(field.message);
    readMessage2(msgValue, json, opts);
    return msgValue;
  }
  if (field.enum && !isResetSentinelNullValue(field, json)) {
    return readEnum(field.enum, json, opts.ignoreUnknownFields);
  }
  throw new FieldError(field, `${field.fieldKind === "list" ? "list item" : "map value"} must not be null`);
}
function readMapField(map7, json, opts) {
  if (json === null) {
    return;
  }
  const field = map7.field();
  if (typeof json != "object" || Array.isArray(json)) {
    throw new FieldError(field, "expected object, got " + formatVal(json));
  }
  for (const [jsonMapKey, jsonMapValue] of Object.entries(json)) {
    const key = mapKeyFromJson(field.mapKey, jsonMapKey);
    const value = readListOrMapItem(field, jsonMapValue, opts);
    if (value !== tokenIgnoredUnknownEnum) {
      map7.set(key, value);
    }
  }
}
function readListField2(list, json, opts) {
  if (json === null) {
    return;
  }
  const field = list.field();
  if (!Array.isArray(json)) {
    throw new FieldError(field, "expected Array, got " + formatVal(json));
  }
  for (const jsonItem of json) {
    const value = readListOrMapItem(field, jsonItem, opts);
    if (value !== tokenIgnoredUnknownEnum) {
      list.add(value);
    }
  }
}
function readMessageField2(msg, field, json, opts) {
  if (isResetSentinelNullValue(field, json)) {
    msg.clear(field);
    return;
  }
  const msgValue = msg.isSet(field) ? msg.get(field) : reflect(field.message);
  readMessage2(msgValue, json, opts);
  msg.set(field, msgValue);
}
function readEnumField(msg, field, json, opts) {
  if (isResetSentinelNullValue(field, json)) {
    msg.clear(field);
    return;
  }
  const enumValue = readEnum(field.enum, json, opts.ignoreUnknownFields);
  if (enumValue !== tokenIgnoredUnknownEnum) {
    msg.set(field, enumValue);
  }
}
function readScalarField(msg, field, json) {
  if (json === null) {
    msg.clear(field);
  } else {
    msg.set(field, scalarFromJson(field, json));
  }
}
function isResetSentinelNullValue(field, json) {
  var _a, _b;
  return json === null && ((_a = field.message) === null || _a === undefined ? undefined : _a.typeName) != "google.protobuf.Value" && ((_b = field.enum) === null || _b === undefined ? undefined : _b.typeName) != "google.protobuf.NullValue";
}
var tokenIgnoredUnknownEnum = Symbol();
function readEnum(desc, json, ignoreUnknownFields) {
  if (json === null) {
    return desc.values[0].number;
  }
  switch (typeof json) {
    case "number":
      if (Number.isInteger(json)) {
        return json;
      }
      break;
    case "string":
      const value = desc.values.find((ev) => ev.name === json);
      if (value !== undefined) {
        return value.number;
      }
      if (ignoreUnknownFields) {
        return tokenIgnoredUnknownEnum;
      }
      break;
  }
  throw new Error(`cannot decode ${desc} from JSON: ${formatVal(json)}`);
}
function scalarFromJson(field, json) {
  switch (field.scalar) {
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      if (json === "NaN")
        return NaN;
      if (json === "Infinity")
        return Number.POSITIVE_INFINITY;
      if (json === "-Infinity")
        return Number.NEGATIVE_INFINITY;
      if (typeof json == "number") {
        if (Number.isNaN(json)) {
          throw new FieldError(field, "unexpected NaN number");
        }
        if (!Number.isFinite(json)) {
          throw new FieldError(field, "unexpected infinite number");
        }
        break;
      }
      if (typeof json == "string") {
        if (json === "") {
          break;
        }
        if (json.trim().length !== json.length) {
          break;
        }
        const float = Number(json);
        if (!Number.isFinite(float)) {
          break;
        }
        return float;
      }
      break;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.UINT32:
      return int32FromJson(json);
    case ScalarType.BYTES:
      if (typeof json == "string") {
        if (json === "") {
          return new Uint8Array(0);
        }
        try {
          return base64Decode(json);
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          throw new FieldError(field, message);
        }
      }
      break;
  }
  return json;
}
function mapKeyFromJson(type, jsonString) {
  switch (type) {
    case ScalarType.BOOL:
      switch (jsonString) {
        case "true":
          return true;
        case "false":
          return false;
      }
      return jsonString;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      return int32FromJson(jsonString);
    default:
      return jsonString;
  }
}
function int32FromJson(json) {
  if (typeof json == "string") {
    if (json === "") {
      return json;
    }
    if (json.trim().length !== json.length) {
      return json;
    }
    const num = Number(json);
    if (Number.isNaN(num)) {
      return json;
    }
    return num;
  }
  return json;
}
function tryWktFromJson(msg, jsonValue, opts) {
  if (!msg.desc.typeName.startsWith("google.protobuf.")) {
    return false;
  }
  switch (msg.desc.typeName) {
    case "google.protobuf.Any":
      anyFromJson(msg.message, jsonValue, opts);
      return true;
    case "google.protobuf.Timestamp":
      timestampFromJson(msg.message, jsonValue);
      return true;
    case "google.protobuf.Duration":
      durationFromJson(msg.message, jsonValue);
      return true;
    case "google.protobuf.FieldMask":
      fieldMaskFromJson(msg.message, jsonValue);
      return true;
    case "google.protobuf.Struct":
      structFromJson(msg.message, jsonValue);
      return true;
    case "google.protobuf.Value":
      valueFromJson(msg.message, jsonValue);
      return true;
    case "google.protobuf.ListValue":
      listValueFromJson(msg.message, jsonValue);
      return true;
    default:
      if (isWrapperDesc(msg.desc)) {
        const valueField = msg.desc.fields[0];
        if (jsonValue === null) {
          msg.clear(valueField);
        } else {
          msg.set(valueField, scalarFromJson(valueField, jsonValue));
        }
        return true;
      }
      return false;
  }
}
function anyFromJson(any, json, opts) {
  var _a;
  if (json === null || Array.isArray(json) || typeof json != "object") {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: expected object but got ${formatVal(json)}`);
  }
  if (Object.keys(json).length == 0) {
    return;
  }
  const typeUrl = json["@type"];
  if (typeof typeUrl != "string" || typeUrl == "") {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: "@type" is empty`);
  }
  const typeName = typeUrl.includes("/") ? typeUrl.substring(typeUrl.lastIndexOf("/") + 1) : typeUrl;
  if (!typeName.length) {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: "@type" is invalid`);
  }
  const desc = (_a = opts.registry) === null || _a === undefined ? undefined : _a.getMessage(typeName);
  if (!desc) {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: ${typeUrl} is not in the type registry`);
  }
  const msg = reflect(desc);
  if (hasCustomJsonRepresentation(desc) && Object.prototype.hasOwnProperty.call(json, "value")) {
    const value = json.value;
    readMessage2(msg, value, opts);
  } else {
    const copy = Object.assign({}, json);
    delete copy["@type"];
    readMessage2(msg, copy, opts);
  }
  anyPack(msg.desc, msg.message, any);
}
function timestampFromJson(timestamp, json) {
  if (typeof json !== "string") {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: ${formatVal(json)}`);
  }
  const matches = json.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(?:Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
  if (!matches) {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: invalid RFC 3339 string`);
  }
  const ms = Date.parse(matches[1] + "-" + matches[2] + "-" + matches[3] + "T" + matches[4] + ":" + matches[5] + ":" + matches[6] + (matches[8] ? matches[8] : "Z"));
  if (Number.isNaN(ms)) {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: invalid RFC 3339 string`);
  }
  if (ms < Date.parse("0001-01-01T00:00:00Z") || ms > Date.parse("9999-12-31T23:59:59Z")) {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
  }
  timestamp.seconds = protoInt64.parse(ms / 1000);
  timestamp.nanos = 0;
  if (matches[7]) {
    timestamp.nanos = parseInt("1" + matches[7] + "0".repeat(9 - matches[7].length)) - 1e9;
  }
}
function durationFromJson(duration, json) {
  if (typeof json !== "string") {
    throw new Error(`cannot decode message ${duration.$typeName} from JSON: ${formatVal(json)}`);
  }
  const match6 = json.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
  if (match6 === null) {
    throw new Error(`cannot decode message ${duration.$typeName} from JSON: ${formatVal(json)}`);
  }
  const longSeconds = Number(match6[1]);
  if (longSeconds > 315576000000 || longSeconds < -315576000000) {
    throw new Error(`cannot decode message ${duration.$typeName} from JSON: ${formatVal(json)}`);
  }
  duration.seconds = protoInt64.parse(longSeconds);
  if (typeof match6[2] !== "string") {
    return;
  }
  const nanosStr = match6[2] + "0".repeat(9 - match6[2].length);
  duration.nanos = parseInt(nanosStr);
  if (longSeconds < 0 || Object.is(longSeconds, -0)) {
    duration.nanos = -duration.nanos;
  }
}
function fieldMaskFromJson(fieldMask, json) {
  if (typeof json !== "string") {
    throw new Error(`cannot decode message ${fieldMask.$typeName} from JSON: ${formatVal(json)}`);
  }
  if (json === "") {
    return;
  }
  fieldMask.paths = json.split(",").map((path) => {
    if (path.includes("_")) {
      throw new Error(`cannot decode message ${fieldMask.$typeName} from JSON: path names must be lowerCamelCase`);
    }
    return protoSnakeCase(path);
  });
}
function structFromJson(struct, json) {
  if (typeof json != "object" || json == null || Array.isArray(json)) {
    throw new Error(`cannot decode message ${struct.$typeName} from JSON ${formatVal(json)}`);
  }
  for (const [k, v] of Object.entries(json)) {
    const parsedV = create(ValueSchema);
    valueFromJson(parsedV, v);
    struct.fields[k] = parsedV;
  }
}
function valueFromJson(value, json) {
  switch (typeof json) {
    case "number":
      value.kind = { case: "numberValue", value: json };
      break;
    case "string":
      value.kind = { case: "stringValue", value: json };
      break;
    case "boolean":
      value.kind = { case: "boolValue", value: json };
      break;
    case "object":
      if (json === null) {
        value.kind = { case: "nullValue", value: NullValue.NULL_VALUE };
      } else if (Array.isArray(json)) {
        const listValue = create(ListValueSchema);
        listValueFromJson(listValue, json);
        value.kind = { case: "listValue", value: listValue };
      } else {
        const struct = create(StructSchema);
        structFromJson(struct, json);
        value.kind = { case: "structValue", value: struct };
      }
      break;
    default:
      throw new Error(`cannot decode message ${value.$typeName} from JSON ${formatVal(json)}`);
  }
  return value;
}
function listValueFromJson(listValue, json) {
  if (!Array.isArray(json)) {
    throw new Error(`cannot decode message ${listValue.$typeName} from JSON ${formatVal(json)}`);
  }
  for (const e of json) {
    const value = create(ValueSchema);
    valueFromJson(value, e);
    listValue.values.push(value);
  }
}

// packages/proto/src/util/json.ts
function fromJson2(schema, text) {
  return fromJson(schema, JSON.parse(text));
}
function toJson3(schema, message) {
  return JSON.stringify(toJson2(schema, message), null, 2);
}

// packages/proto/src/schema_version.ts
var CONTENT_SCHEMA_VERSION = 2;
var STYLE_SCHEMA_VERSION = 2;

// packages/core/src/loaders/impl_loader/impl.ts
class LoaderImpl {
  async loadDiagram(request3) {
    const diagram = fromJson2(DiagramSchema, request3.text);
    if (diagram.schemaVersion !== CONTENT_SCHEMA_VERSION) {
      throw new Error(`loadDiagram: unsupported schema_version ${diagram.schemaVersion} (expected ${CONTENT_SCHEMA_VERSION})`);
    }
    return diagram;
  }
  async loadStylesheet(request3) {
    const stylesheet = fromJson2(StylesheetSchema, request3.text);
    if (stylesheet.schemaVersion !== STYLE_SCHEMA_VERSION) {
      throw new Error(`loadStylesheet: unsupported schema_version ${stylesheet.schemaVersion} (expected ${STYLE_SCHEMA_VERSION})`);
    }
    for (const edit of stylesheet.pendingEdits) {
      if (edit.schemaVersion !== STYLE_SCHEMA_VERSION) {
        throw new Error(`loadStylesheet: pending edit '${edit.id}' has unsupported schema_version ${edit.schemaVersion} (expected ${STYLE_SCHEMA_VERSION})`);
      }
    }
    return stylesheet;
  }
  async loadDelta(request3) {
    const delta = fromJson2(DeltaSchema, request3.text);
    if (delta.schemaVersion !== CONTENT_SCHEMA_VERSION) {
      throw new Error(`loadDelta: unsupported schema_version ${delta.schemaVersion} (expected ${CONTENT_SCHEMA_VERSION})`);
    }
    return delta;
  }
  async loadTheme(request3) {
    const theme = fromJson2(ThemeSchema, request3.text);
    if (theme.schemaVersion !== 1) {
      throw new Error(`loadTheme: unsupported schema_version ${theme.schemaVersion} (expected 1)`);
    }
    return theme;
  }
}
// packages/core/src/loaders/index.ts
var loader = new LoaderImpl;
var toLoadError = (cause) => new LoadError({ message: cause instanceof Error ? cause.message : String(cause), cause });
var loadDiagramE = (text) => exports_Effect.tryPromise({ try: () => loader.loadDiagram({ text }), catch: toLoadError });
var loadStylesheetE = (text) => exports_Effect.tryPromise({ try: () => loader.loadStylesheet({ text }), catch: toLoadError });
var loadDeltaE = (text) => exports_Effect.tryPromise({ try: () => loader.loadDelta({ text }), catch: toLoadError });
var loadThemeE = (text) => exports_Effect.tryPromise({ try: () => loader.loadTheme({ text }), catch: toLoadError });

// packages/core/src/pipeline/pipeline_error.ts
class PipelineError {
  _tag = "PipelineError";
  stage;
  detail;
}
// packages/core/src/resolver/cascade_request/impl.ts
class CascadeRequest {
  filtered;
  stylesheet;
  themes;
}
// packages/core/src/resolver/filter_request/impl.ts
class FilterRequest {
  diagram;
  stylesheet;
}
// packages/core/src/resolver/resolve_tokens_request/impl.ts
class ResolveTokensRequest {
  resolved;
  tokens;
}
// packages/core/src/resolver/resolve_error/impl.ts
class ResolveError {
  message;
}
// packages/core/src/resolver/seed_bindings/derive.ts
function deriveComponent(kind, componentNames, themeDefault) {
  if (themeDefault === undefined || themeDefault === "") {
    return;
  }
  if (kind !== undefined && kind !== "" && componentNames.includes(kind)) {
    return kind;
  }
  return themeDefault;
}

// packages/core/src/resolver/resolved_annotation/impl.ts
class ResolvedAnnotation {
  id;
  anchor;
  shape;
  typography;
  callout;
  layout;
  content = [];
}
// packages/core/src/resolver/resolved_diagram/impl.ts
class ResolvedDiagram {
  id;
  canvas;
  nodes = {};
  edges = {};
  groups = {};
  annotations = {};
}
// packages/core/src/resolver/resolved_edge/impl.ts
class ResolvedEdge {
  id;
  source;
  target;
  connection;
  typography;
  layout;
  label = [];
}
// packages/core/src/resolver/resolved_group/impl.ts
class ResolvedGroup {
  id;
  parentGroup;
  viewRole = "box";
  shape;
  typography;
  layout;
  rotation;
  label = [];
  isSuperNode;
  hiddenDescendantCount;
}
// packages/core/src/resolver/resolved_node/impl.ts
class ResolvedNode {
  id;
  parentGroup;
  shape;
  typography;
  layout;
  label = [];
}
// packages/proto/src/util/init.ts
function init(target, source) {
  return Object.assign(target, source);
}

// packages/core/src/resolver/style_cascade/impl.ts
function compareIds(a, b) {
  if (a < b) {
    return -1;
  } else if (a > b) {
    return 1;
  } else {
    return 0;
  }
}
function mergeStroke(base, layer) {
  if (layer.paint.case !== undefined) {
    base.paint = layer.paint;
  }
  if (layer.width !== undefined) {
    base.width = layer.width;
  }
  if (layer.dashing.case !== undefined) {
    base.dashing = layer.dashing;
  }
  if (layer.cap !== undefined) {
    base.cap = layer.cap;
  }
  if (layer.join !== undefined) {
    base.join = layer.join;
  }
}
function mergeFill(base, layer) {
  if (layer.paint.case !== undefined) {
    base.paint = layer.paint;
  }
  if (layer.opacity !== undefined) {
    base.opacity = layer.opacity;
  }
}
function mergeGlow(base, layer) {
  if (layer.color !== undefined) {
    base.color = layer.color;
  }
  if (layer.radius !== undefined) {
    base.radius = layer.radius;
  }
  if (layer.intensity !== undefined) {
    base.intensity = layer.intensity;
  }
}
function mergeGlyph2D(base, layer) {
  if (layer.shapeKind.case !== undefined) {
    base.shapeKind = layer.shapeKind;
  }
  if (layer.cornerRadius !== undefined) {
    base.cornerRadius = layer.cornerRadius;
  }
  if (layer.stroke !== undefined) {
    if (base.stroke === undefined) {
      base.stroke = create(StrokeSchema);
    }
    mergeStroke(base.stroke, layer.stroke);
  }
  if (layer.fill !== undefined) {
    if (base.fill === undefined) {
      base.fill = create(FillSchema);
    }
    mergeFill(base.fill, layer.fill);
  }
  if (layer.glow !== undefined) {
    if (base.glow === undefined) {
      base.glow = create(GlowSchema);
    }
    mergeGlow(base.glow, layer.glow);
  }
  if (layer.decorations.length > 0) {
    base.decorations = layer.decorations.slice();
  }
}
function mergeGlyph1D(base, layer) {
  if (layer.stroke !== undefined) {
    if (base.stroke === undefined) {
      base.stroke = create(StrokeSchema);
    }
    mergeStroke(base.stroke, layer.stroke);
  }
  if (layer.arrowheads !== undefined) {
    base.arrowheads = layer.arrowheads;
  }
  if (layer.glow !== undefined) {
    if (base.glow === undefined) {
      base.glow = create(GlowSchema);
    }
    mergeGlow(base.glow, layer.glow);
  }
}
function mergeTypography(base, layer) {
  if (layer.font !== undefined) {
    base.font = layer.font;
  }
  if (layer.color !== undefined) {
    base.color = layer.color;
  }
  if (layer.size !== undefined) {
    base.size = layer.size;
  }
  if (layer.weight !== undefined) {
    base.weight = layer.weight;
  }
  if (layer.align !== undefined) {
    base.align = layer.align;
  }
  if (layer.visible !== undefined) {
    base.visible = layer.visible;
  }
  if (layer.background !== undefined) {
    base.background = layer.background;
  }
}
function splitQualified(name) {
  const dot = name.indexOf(".");
  return dot < 0 ? { theme: "default", component: name } : { theme: name.slice(0, dot), component: name.slice(dot + 1) };
}
function findComponent(themes, qualified, pick2) {
  const { theme: themeName, component } = splitQualified(qualified);
  const theme = themes?.get(themeName);
  if (theme === undefined) {
    return { error: `no theme bound to '${themeName}'` };
  }
  const found = pick2(theme, component);
  return found === undefined ? { error: `component '${component}' not found in theme '${themeName}'` } : { found };
}
var pickNode = (t, n) => t.nodeComponents.find((c) => c.name === n);
var pickEdge = (t, n) => t.edgeComponents.find((c) => c.name === n);
var pickGroup = (t, n) => t.groupComponents.find((c) => c.name === n);
var pickAnnotation = (t, n) => t.annotationComponents.find((c) => c.name === n);
function componentNameFor(explicit, themeDefault) {
  if (explicit !== undefined && explicit !== "")
    return explicit;
  return themeDefault !== undefined && themeDefault !== "" ? themeDefault : undefined;
}

class StyleCascadeImpl {
  cascade(request3) {
    const filtered = request3.filtered;
    const stylesheet = request3.stylesheet;
    const themes = request3.themes;
    const canvas = create(CanvasStyleSchema, stylesheet?.canvas ?? {});
    const themeBackground = themes?.get("default")?.tokens?.roles["background"];
    if (canvas.background === undefined && themeBackground !== undefined) {
      canvas.background = create(ColorSchema, { value: themeBackground });
    }
    const result3 = init(new ResolvedDiagram, {
      id: filtered.id,
      canvas
    });
    const sortedNodes = Object.values(filtered.nodes);
    sortedNodes.sort((a, b) => compareIds(a.id, b.id));
    for (const node of sortedNodes) {
      const entry = stylesheet?.elements[node.id];
      const componentName = componentNameFor(entry?.component, themes?.get("default")?.defaultNodeComponent);
      let themeComponent;
      if (componentName !== undefined) {
        const looked = findComponent(themes, componentName, pickNode);
        if ("error" in looked) {
          return Err(init(new ResolveError, { message: `node ${node.id}: ${looked.error}` }));
        }
        themeComponent = looked.found;
      }
      const shape = create(Glyph2DSchema);
      if (themeComponent?.shape !== undefined) {
        mergeGlyph2D(shape, themeComponent.shape);
      }
      if (entry?.shape !== undefined) {
        mergeGlyph2D(shape, entry.shape);
      }
      const typography = create(TypographySchema);
      if (themeComponent?.typography !== undefined) {
        mergeTypography(typography, themeComponent.typography);
      }
      if (entry?.typography !== undefined) {
        mergeTypography(typography, entry.typography);
      }
      const resolved = init(new ResolvedNode, {
        id: node.id,
        parentGroup: node.parentGroup,
        shape,
        typography,
        layout: entry?.layout,
        label: node.label
      });
      result3.nodes[node.id] = resolved;
    }
    const sortedEdges = Object.values(filtered.edges);
    sortedEdges.sort((a, b) => compareIds(a.id, b.id));
    for (const edge of sortedEdges) {
      const entry = stylesheet?.edges[edge.id];
      const defaultTheme = themes?.get("default");
      const bundleComponent = entry === undefined && edge.id.startsWith("bundle:") ? deriveComponent(edge.tags.get("kind"), defaultTheme?.edgeComponents.map((component) => component.name) ?? [], defaultTheme?.defaultEdgeComponent) : undefined;
      const componentName = componentNameFor(entry?.component ?? bundleComponent, defaultTheme?.defaultEdgeComponent);
      let themeComponent;
      if (componentName !== undefined) {
        const looked = findComponent(themes, componentName, pickEdge);
        if ("error" in looked) {
          return Err(init(new ResolveError, { message: `edge ${edge.id}: ${looked.error}` }));
        }
        themeComponent = looked.found;
      }
      const connection = create(Glyph1DSchema);
      if (themeComponent?.connection !== undefined) {
        mergeGlyph1D(connection, themeComponent.connection);
      }
      if (entry?.connection !== undefined) {
        mergeGlyph1D(connection, entry.connection);
      }
      const typography = create(TypographySchema);
      if (themeComponent?.typography !== undefined) {
        mergeTypography(typography, themeComponent.typography);
      }
      if (entry?.typography !== undefined) {
        mergeTypography(typography, entry.typography);
      }
      const resolved = init(new ResolvedEdge, {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        connection,
        typography,
        layout: entry?.layout,
        label: edge.label
      });
      result3.edges[edge.id] = resolved;
    }
    const sortedGroups = Object.values(filtered.groups);
    sortedGroups.sort((a, b) => compareIds(a.id, b.id));
    for (const group of sortedGroups) {
      const entry = stylesheet?.elements[group.id];
      const asBlock = group.isSuperNode;
      const componentName = asBlock ? componentNameFor(entry?.component, themes?.get("default")?.defaultNodeComponent) : componentNameFor(entry?.boxComponent, themes?.get("default")?.defaultGroupComponent);
      let themeComponent;
      if (componentName !== undefined) {
        const looked = findComponent(themes, componentName, asBlock ? pickNode : pickGroup);
        if ("error" in looked) {
          return Err(init(new ResolveError, { message: `group ${group.id}: ${looked.error}` }));
        }
        themeComponent = looked.found;
      }
      const glyph = asBlock ? entry?.shape : entry?.box;
      const shape = create(Glyph2DSchema);
      if (themeComponent?.shape !== undefined) {
        mergeGlyph2D(shape, themeComponent.shape);
      }
      if (glyph !== undefined) {
        mergeGlyph2D(shape, glyph);
      }
      const typography = create(TypographySchema);
      if (themeComponent?.typography !== undefined) {
        mergeTypography(typography, themeComponent.typography);
      }
      if (entry?.typography !== undefined) {
        mergeTypography(typography, entry.typography);
      }
      const blockLayout = asBlock ? entry?.layout : undefined;
      const resolved = init(new ResolvedGroup, {
        id: group.id,
        parentGroup: group.parentGroup,
        viewRole: group.viewRole,
        shape,
        typography,
        layout: asBlock && blockLayout !== undefined ? create(BoxLayoutSchema, { position: blockLayout.position, size: blockLayout.size }) : asBlock ? undefined : entry?.boxLayout,
        rotation: blockLayout?.rotation,
        label: group.label,
        isSuperNode: group.isSuperNode,
        hiddenDescendantCount: group.hiddenDescendantCount
      });
      result3.groups[group.id] = resolved;
    }
    const sortedAnnotations = Object.values(filtered.annotations);
    sortedAnnotations.sort((a, b) => compareIds(a.id, b.id));
    for (const annotation of sortedAnnotations) {
      const entry = annotation.entry;
      const componentName = componentNameFor(entry.component, themes?.get("default")?.defaultAnnotationComponent);
      let themeComponent;
      if (componentName !== undefined) {
        const looked = findComponent(themes, componentName, pickAnnotation);
        if ("error" in looked) {
          return Err(init(new ResolveError, { message: `annotation ${annotation.id}: ${looked.error}` }));
        }
        themeComponent = looked.found;
      }
      const shape = create(Glyph2DSchema);
      if (themeComponent?.shape !== undefined) {
        mergeGlyph2D(shape, themeComponent.shape);
      }
      if (entry.shape !== undefined) {
        mergeGlyph2D(shape, entry.shape);
      }
      const typography = create(TypographySchema);
      if (themeComponent?.typography !== undefined) {
        mergeTypography(typography, themeComponent.typography);
      }
      if (entry.typography !== undefined) {
        mergeTypography(typography, entry.typography);
      }
      const callout = create(Glyph1DSchema);
      if (entry.anchor !== undefined) {
        if (themeComponent?.callout !== undefined) {
          mergeGlyph1D(callout, themeComponent.callout);
        }
        if (entry.callout !== undefined) {
          mergeGlyph1D(callout, entry.callout);
        }
      }
      const resolved = init(new ResolvedAnnotation, {
        id: annotation.id,
        anchor: entry.anchor,
        shape,
        typography,
        callout,
        layout: entry.layout,
        content: entry.content
      });
      result3.annotations[annotation.id] = resolved;
    }
    return Ok(result3);
  }
}
// packages/core/src/resolver/token_resolver/impl.ts
var TOKEN_REF_RE = /^\$[a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z_][a-zA-Z0-9_]*)*$/;
var PALETTE_REF_RE = /^\$palette\.([a-zA-Z_][a-zA-Z0-9_]*)$/;

class TokenResolverImpl {
  resolveTokens(request3) {
    const resolved = request3.resolved;
    if (resolved === undefined) {
      return Err({ message: "resolveTokens: request.resolved is required" });
    }
    const tokens = request3.tokens;
    if (tokens === undefined) {
      return Ok(resolved);
    }
    const unresolved = [];
    walk(resolved, tokens, unresolved);
    walk(resolved.canvas, tokens, unresolved);
    if (unresolved.length > 0) {
      const listed = [...new Set(unresolved)].sort().join(", ");
      return Err({ message: `unresolved token reference(s): ${listed}` });
    }
    return Ok(resolved);
  }
}
function resolveTokensIn(obj, tokens) {
  const unresolved = [];
  walk(obj, tokens, unresolved);
  return unresolved;
}
function walk(obj, tokens, unresolved) {
  if (obj === null || obj === undefined)
    return;
  if (typeof obj !== "object")
    return;
  if (Array.isArray(obj)) {
    for (let i = 0;i < obj.length; i++) {
      const v = obj[i];
      if (typeof v === "string") {
        obj[i] = resolveRef(v, tokens, unresolved);
      } else {
        walk(v, tokens, unresolved);
      }
    }
    return;
  }
  const record = obj;
  for (const key of Object.keys(record)) {
    if (key === "$typeName" || key === "$unknown")
      continue;
    const v = record[key];
    if (typeof v === "string") {
      record[key] = resolveRef(v, tokens, unresolved);
    } else {
      walk(v, tokens, unresolved);
    }
  }
}
function resolveRef(value, tokens, unresolved) {
  if (!TOKEN_REF_RE.test(value))
    return value;
  const dot = value.indexOf(".");
  if (dot < 0)
    return value;
  const looked = lookup2(tokens, value.substring(1, dot), value.substring(dot + 1));
  if (looked === undefined) {
    unresolved.push(value);
    return value;
  }
  if (typeof looked === "number")
    return String(looked);
  return looked;
}
function lookup2(tokens, table, key) {
  switch (table) {
    case "roles": {
      const role = tokens.roles[key];
      if (role === undefined)
        return;
      const hop = PALETTE_REF_RE.exec(role);
      return hop === null ? role : tokens.palette[hop[1]];
    }
    case "palette":
      return tokens.palette[key];
    case "fonts":
      return tokens.fonts[key]?.family;
    case "sizes":
      return tokens.sizes[key];
    case "dashes":
      return tokens.dashes[key];
    case "shape_paths":
      return tokens.shapePaths[key];
    default:
      return;
  }
}
// packages/core/src/resolver/filtered_annotation/impl.ts
class FilteredAnnotation {
  id;
  entry;
}
// packages/core/src/resolver/filtered_diagram/impl.ts
class FilteredDiagram {
  id;
  nodes = {};
  edges = {};
  groups = {};
  annotations = {};
}
// packages/core/src/resolver/filtered_edge/impl.ts
class FilteredEdge {
  id;
  source;
  target;
  ordinal;
  tags;
  label = [];
}
// packages/core/src/validator/control_character/impl.ts
var CONTROL_CHARACTER = /[\u0000-\u001f\u007f]/;
function hasControlCharacter(id) {
  return CONTROL_CHARACTER.test(id);
}
// packages/core/src/resolver/element_form/impl.ts
function childrenIndex(elements) {
  const children = new Map;
  for (const id of Object.keys(elements).sort()) {
    const parent = elements[id].parent;
    if (parent === undefined || parent === "") {
      continue;
    }
    const list = children.get(parent);
    if (list === undefined) {
      children.set(parent, [id]);
    } else {
      list.push(id);
    }
  }
  return children;
}
function isGroupLike(elements, children, id) {
  return (children.get(id)?.length ?? 0) > 0 || elements[id].role === 2 /* GROUPING */;
}
// packages/core/src/resolver/filtered_group/impl.ts
class FilteredGroup {
  id;
  parentGroup;
  viewRole = "box";
  tags;
  label = [];
  isSuperNode;
  hiddenDescendantCount;
  internalEdgeCount = 0;
}
// packages/core/src/resolver/filtered_node/impl.ts
class FilteredNode {
  id;
  parentGroup;
  tags;
  label = [];
}
// packages/core/src/resolver/effective_mode/impl.ts
function effectiveMode(id, elements, parentOf, stylesheet) {
  const entry = stylesheet?.elements[id];
  if (entry?.renderMode !== undefined && entry.renderMode !== 0 /* UNSPECIFIED */) {
    return entry.renderMode;
  }
  const depth = stylesheet?.openDepth;
  if (depth === undefined) {
    return 1 /* OPEN */;
  }
  let entityDepth = 0;
  let parent = parentOf.get(id);
  while (parent !== undefined) {
    const ancestor = elements[parent];
    if (ancestor !== undefined && ancestor.role !== 2 /* GROUPING */) {
      entityDepth += 1;
    }
    parent = parentOf.get(parent);
  }
  const grouping = elements[id].role === 2 /* GROUPING */;
  return (grouping ? entityDepth < depth : entityDepth + 1 < depth) ? 1 /* OPEN */ : 3 /* CLOSED */;
}
// packages/core/src/resolver/representative/impl.ts
function representative(id, closed, parentOf) {
  let result3 = id;
  let parent = parentOf.get(id);
  while (parent !== undefined) {
    if (closed.has(parent)) {
      result3 = parent;
    }
    parent = parentOf.get(parent);
  }
  return result3;
}
// packages/core/src/resolver/visibility_filter/impl.ts
function bundleHash(edge) {
  const label = edge.label.map((l) => [l.locale, l.source]);
  const text = JSON.stringify([edge.tags.get("kind") ?? null, label]);
  let h = 2166136261;
  for (let i = 0;i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}
function bundleKey(edge) {
  const label = edge.label.map((l) => [l.locale, l.source]);
  return JSON.stringify([edge.source, edge.target, edge.tags.get("kind") ?? null, label]);
}

class VisibilityFilterImpl {
  filter(request3) {
    const diagram = request3.diagram;
    const stylesheet = request3.stylesheet;
    const elementsMap = diagram.graph !== undefined ? diagram.graph.elements : {};
    const edgesMap = diagram.graph !== undefined ? diagram.graph.edges : {};
    const children = childrenIndex(elementsMap);
    const nodesMap = {};
    const groupsMap = {};
    for (const id of Object.keys(elementsMap).sort()) {
      if (isGroupLike(elementsMap, children, id)) {
        groupsMap[id] = elementsMap[id];
      } else {
        nodesMap[id] = elementsMap[id];
      }
    }
    const sortedKeys = (obj) => Object.keys(obj).sort();
    for (const [label, ids] of [["element", elementsMap], ["edge", edgesMap]]) {
      for (const id of sortedKeys(ids)) {
        if (hasControlCharacter(id)) {
          const err = new ResolveError;
          err.message = `visibility_filter: ${label} id ${JSON.stringify(id)} contains a control character`;
          return Err(err);
        }
      }
    }
    const parentOf = new Map;
    for (const id of sortedKeys(elementsMap)) {
      const parent = elementsMap[id].parent;
      if (parent !== undefined && parent !== "") {
        if (elementsMap[parent] === undefined) {
          const err = new ResolveError;
          err.message = `visibility_filter: element '${id}' references unknown parent '${parent}'`;
          return Err(err);
        }
        parentOf.set(id, parent);
      }
    }
    for (const id of sortedKeys(elementsMap)) {
      const seen2 = new Set([id]);
      let ancestor = parentOf.get(id);
      while (ancestor !== undefined) {
        if (seen2.has(ancestor)) {
          const err = new ResolveError;
          err.message = `visibility_filter: element '${id}' is in a parent cycle through '${ancestor}'`;
          return Err(err);
        }
        seen2.add(ancestor);
        ancestor = parentOf.get(ancestor);
      }
    }
    const hiddenNodeIds = new Set;
    if (stylesheet !== undefined) {
      const styleElementIds = sortedKeys(stylesheet.elements);
      for (const id of styleElementIds) {
        const entry = stylesheet.elements[id];
        if (entry.visibility === 1 /* HIDDEN */) {
          hiddenNodeIds.add(id);
        } else {}
      }
    } else {}
    for (const id of sortedKeys(elementsMap)) {
      let current = id;
      while (current !== undefined) {
        if (hiddenNodeIds.has(current)) {
          hiddenNodeIds.add(id);
          break;
        }
        current = parentOf.get(current);
      }
    }
    if (stylesheet !== undefined) {
      for (const id of sortedKeys(stylesheet.elements)) {
        const element = elementsMap[id];
        if (element !== undefined && stylesheet.elements[id].renderMode === 2 /* DISSOLVED */ && element.role !== 2 /* GROUPING */) {
          const err = new ResolveError;
          err.message = `visibility_filter: element '${id}' is dissolved but is not grouping`;
          return Err(err);
        }
      }
    }
    const dissolvedGroupIds = new Set;
    const closedGroupIds = new Set;
    const sortedGroupIds = sortedKeys(groupsMap);
    for (const id of sortedGroupIds) {
      const mode = effectiveMode(id, elementsMap, parentOf, stylesheet);
      if (mode === 2 /* DISSOLVED */) {
        dissolvedGroupIds.add(id);
      } else if (mode === 3 /* CLOSED */) {
        closedGroupIds.add(id);
      } else {}
    }
    for (const id of sortedKeys(edgesMap)) {
      const edge = edgesMap[id];
      for (const endpoint of [edge.source, edge.target]) {
        if (elementsMap[endpoint] === undefined) {
          const err = new ResolveError;
          err.message = `visibility_filter: edge '${id}' references unknown element '${endpoint}'`;
          return Err(err);
        }
      }
      if (elementsMap[edge.source]?.role === 2 /* GROUPING */ || elementsMap[edge.target]?.role === 2 /* GROUPING */) {
        const err = new ResolveError;
        const endpoint = elementsMap[edge.source]?.role === 2 /* GROUPING */ ? edge.source : edge.target;
        err.message = `visibility_filter: edge '${id}' endpoint '${endpoint}' is grouping`;
        return Err(err);
      }
    }
    const normParent = (raw) => {
      if (raw === undefined || raw === "") {
        return;
      } else {
        return raw;
      }
    };
    const sortedNodeIds = sortedKeys(nodesMap);
    const liftThroughExpanded = (rawParent) => {
      let p = rawParent;
      while (p !== undefined && dissolvedGroupIds.has(p)) {
        p = parentOf.get(p);
      }
      return p;
    };
    const closedRoot = new Map;
    for (const id of sortedKeys(elementsMap)) {
      const root = representative(id, closedGroupIds, parentOf);
      if (root !== id) {
        closedRoot.set(id, root);
      }
    }
    const hiddenDescendantCount = new Map;
    for (const cid of sortedGroupIds) {
      if (closedGroupIds.has(cid)) {
        hiddenDescendantCount.set(cid, 0);
      } else {}
    }
    for (const root of closedRoot.values()) {
      const prev = hiddenDescendantCount.get(root);
      const next = prev !== undefined ? prev + 1 : 1;
      hiddenDescendantCount.set(root, next);
    }
    const toTagMap = (tags) => {
      const m = new Map;
      const keys = Object.keys(tags).sort();
      for (const k of keys) {
        m.set(k, tags[k]);
      }
      return m;
    };
    const filteredNodes = [];
    for (const id of sortedNodeIds) {
      if (hiddenNodeIds.has(id)) {} else if (closedRoot.has(id)) {} else {
        const node = nodesMap[id];
        const fn3 = new FilteredNode;
        fn3.id = id;
        fn3.parentGroup = liftThroughExpanded(normParent(node.parent));
        fn3.tags = toTagMap(node.tags);
        fn3.label = node.label;
        filteredNodes.push(fn3);
      }
    }
    const filteredGroups = [];
    for (const id of sortedGroupIds) {
      if (hiddenNodeIds.has(id)) {} else if (dissolvedGroupIds.has(id)) {} else if (closedRoot.has(id)) {} else {
        const group = groupsMap[id];
        const fg = new FilteredGroup;
        fg.id = id;
        fg.parentGroup = liftThroughExpanded(normParent(group.parent));
        fg.viewRole = closedGroupIds.has(id) ? "block" : "box";
        fg.tags = toTagMap(group.tags);
        fg.label = group.label;
        fg.isSuperNode = closedGroupIds.has(id);
        const count = hiddenDescendantCount.get(id);
        fg.hiddenDescendantCount = count !== undefined ? count : 0;
        filteredGroups.push(fg);
      }
    }
    const filteredEdges = [];
    const remappedEdgeIds = new Set;
    const sortedEdgeIds = sortedKeys(edgesMap);
    const shownKinds = new Set(stylesheet?.shownEdgeKinds ?? []);
    for (const id of sortedEdgeIds) {
      const edge = edgesMap[id];
      if (shownKinds.size > 0 && !shownKinds.has(edge.tags["kind"] ?? "")) {
        continue;
      }
      const srcHidden = hiddenNodeIds.has(edge.source);
      const tgtHidden = hiddenNodeIds.has(edge.target);
      if (srcHidden || tgtHidden) {} else {
        const sRoot = closedRoot.get(edge.source);
        const tRoot = closedRoot.get(edge.target);
        const source = sRoot !== undefined ? sRoot : edge.source;
        const target = tRoot !== undefined ? tRoot : edge.target;
        if (source === target && (source !== edge.source || target !== edge.target)) {
          const group = filteredGroups.find((candidate) => candidate.id === source);
          if (group !== undefined) {
            group.internalEdgeCount += 1;
          }
          continue;
        }
        const fe = new FilteredEdge;
        fe.id = id;
        fe.source = source;
        fe.target = target;
        fe.ordinal = edge.ordinal;
        fe.tags = toTagMap(edge.tags);
        fe.label = edge.label;
        if (sRoot !== undefined || tRoot !== undefined) {
          remappedEdgeIds.add(id);
        }
        filteredEdges.push(fe);
      }
    }
    const bundledEdges = [];
    const pairIndex = new Map;
    const pairOrder = [];
    for (const fe of filteredEdges) {
      if (!remappedEdgeIds.has(fe.id)) {
        bundledEdges.push(fe);
        continue;
      }
      const pairKey = bundleKey(fe);
      const existing = pairIndex.get(pairKey);
      if (existing === undefined) {
        pairIndex.set(pairKey, [fe]);
        pairOrder.push(pairKey);
      } else {
        existing.push(fe);
      }
    }
    for (const pairKey of pairOrder) {
      const group = pairIndex.get(pairKey);
      if (group.length === 1) {
        bundledEdges.push(group[0]);
        continue;
      }
      const first = group[0];
      const kind = first.tags.get("kind");
      const merged = new FilteredEdge;
      merged.id = `bundle:${first.source}__${first.target}__${bundleHash(first)}`;
      merged.source = first.source;
      merged.target = first.target;
      merged.ordinal = Math.min(...group.map((e) => e.ordinal));
      merged.tags = new Map([["archeglyph.bundled", String(group.length)]]);
      if (kind !== undefined) {
        merged.tags.set("kind", kind);
      }
      merged.label = first.label.length > 0 ? first.label.map((l) => create(LocalizationSchema, { locale: l.locale, source: `${l.source} ×${group.length}` })) : [create(LocalizationSchema, { locale: "en", source: `×${group.length}` })];
      bundledEdges.push(merged);
    }
    filteredEdges.length = 0;
    filteredEdges.push(...bundledEdges);
    const filteredAnnotations = [];
    if (stylesheet !== undefined) {
      const sortedAnnIds = sortedKeys(stylesheet.annotations);
      for (const id of sortedAnnIds) {
        const entry = stylesheet.annotations[id];
        const fa = new FilteredAnnotation;
        fa.id = id;
        fa.entry = clone(AnnotationEntrySchema, entry);
        const anchored = fa.entry.anchor?.refId;
        if (fa.entry.anchor !== undefined && fa.entry.anchor.refKind === 1 /* ELEMENT */ && anchored !== undefined && closedRoot.has(anchored)) {
          fa.entry.anchor.refId = closedRoot.get(anchored);
        }
        filteredAnnotations.push(fa);
      }
    } else {}
    const byId = (items) => Object.fromEntries(items.map((item) => [item.id, item]));
    const out = new FilteredDiagram;
    out.id = diagram.id;
    out.nodes = byId(filteredNodes);
    out.edges = byId(filteredEdges);
    out.groups = byId(filteredGroups);
    out.annotations = byId(filteredAnnotations);
    return Ok(out);
  }
}
// packages/core/src/pipeline/resolve_pipeline.ts
function resolvePipeline(diagram, stylesheet, themes) {
  const perTheme = [];
  for (const [name, theme] of themes) {
    if (theme.tokens === undefined)
      continue;
    for (const ref of resolveTokensIn(theme.nodeComponents, theme.tokens))
      perTheme.push(`${name}: ${ref}`);
    for (const ref of resolveTokensIn(theme.edgeComponents, theme.tokens))
      perTheme.push(`${name}: ${ref}`);
    for (const ref of resolveTokensIn(theme.groupComponents, theme.tokens))
      perTheme.push(`${name}: ${ref}`);
    for (const ref of resolveTokensIn(theme.annotationComponents, theme.tokens))
      perTheme.push(`${name}: ${ref}`);
  }
  if (perTheme.length > 0) {
    return Err(init(new PipelineError, { stage: "tokens", detail: `unresolved token reference(s): ${[...new Set(perTheme)].sort().join(", ")}` }));
  }
  const filterResult = new VisibilityFilterImpl().filter(init(new FilterRequest, { diagram, stylesheet }));
  if (filterResult.kind === "err") {
    return Err(init(new PipelineError, { stage: "filter", detail: filterResult.error.message }));
  }
  const cascadeResult = new StyleCascadeImpl().cascade(init(new CascadeRequest, { filtered: filterResult.value, stylesheet, themes }));
  if (cascadeResult.kind === "err") {
    return Err(init(new PipelineError, { stage: "cascade", detail: cascadeResult.error.message }));
  }
  const tokenResult = new TokenResolverImpl().resolveTokens(init(new ResolveTokensRequest, { resolved: cascadeResult.value, tokens: themes.get("default")?.tokens }));
  if (tokenResult.kind === "err") {
    return Err(init(new PipelineError, { stage: "tokens", detail: tokenResult.error.message }));
  }
  return Ok(tokenResult.value);
}
// packages/core/src/layout/layout_error/impl.ts
class LayoutError {
  _tag = "LayoutError";
  message;
}
// packages/core/src/layout/layout_service/impl.ts
class LayoutAdapterService extends exports_Context.Service()("@archeglyph/LayoutAdapter") {
}

class LayoutEngineService extends exports_Context.Service()("@archeglyph/LayoutEngine") {
}
var toLayoutError = (e) => {
  const message = e instanceof Error ? e.message : String(e);
  return init(new LayoutError, { message });
};
var adapterFromPromise = (adapter) => ({
  seedPositions: (diagram, pinned) => exports_Effect.tryPromise({ try: () => adapter.seedPositions(diagram, pinned), catch: toLayoutError }),
  runLayout: (diagram) => exports_Effect.tryPromise({ try: () => adapter.runLayout(diagram), catch: toLayoutError }).pipe(exports_Effect.flatMap(fromCoreResult))
});
// packages/core/src/geometry/bounds/impl.ts
function boundsIntersects(a, b) {
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY;
}
function boundsFromRect(position, size) {
  const endX = position.x + size.x;
  const endY = position.y + size.y;
  return {
    minX: Math.min(position.x, endX),
    minY: Math.min(position.y, endY),
    maxX: Math.max(position.x, endX),
    maxY: Math.max(position.y, endY)
  };
}
function boundsUnion(a, b) {
  return {
    minX: Math.min(a.minX, b.minX),
    minY: Math.min(a.minY, b.minY),
    maxX: Math.max(a.maxX, b.maxX),
    maxY: Math.max(a.maxY, b.maxY)
  };
}
function boundsCentre(b) {
  return {
    x: (b.minX + b.maxX) / 2,
    y: (b.minY + b.maxY) / 2
  };
}
function boundsProjectToEdge(b, toward) {
  const centreX = (b.minX + b.maxX) / 2;
  const centreY = (b.minY + b.maxY) / 2;
  const dx = toward.x - centreX;
  const dy = toward.y - centreY;
  if (dx === 0 && dy === 0) {
    return { x: centreX, y: centreY };
  }
  const halfWidth = (b.maxX - b.minX) / 2;
  const halfHeight = (b.maxY - b.minY) / 2;
  const xScale = dx === 0 ? Infinity : halfWidth / Math.abs(dx);
  const yScale = dy === 0 ? Infinity : halfHeight / Math.abs(dy);
  const scale = Math.min(xScale, yScale);
  return {
    x: centreX + dx * scale,
    y: centreY + dy * scale
  };
}
// packages/core/src/layout/edge_router/impl.ts
function routeStraight(sourceBounds, targetBounds, sourceAttach, targetAttach) {
  const sourceCentre = boundsCentre(sourceBounds);
  const targetCentre = boundsCentre(targetBounds);
  const start = resolveAttachPoint(sourceBounds, targetCentre, sourceAttach);
  const end = resolveAttachPoint(targetBounds, sourceCentre, targetAttach);
  return [start, end];
}
function resolveAttachPoint(bounds, towardCentre, attachHint) {
  const centre = boundsCentre(bounds);
  if (attachHint === undefined) {
    return boundsProjectToEdge(bounds, towardCentre);
  }
  const halfWidth = (bounds.maxX - bounds.minX) / 2;
  const halfHeight = (bounds.maxY - bounds.minY) / 2;
  const toward = {
    x: centre.x + attachHint.x * halfWidth,
    y: centre.y + attachHint.y * halfHeight
  };
  return boundsProjectToEdge(bounds, toward);
}
function routeOrthogonal(sourceBounds, targetBounds, sourceAttach, targetAttach) {
  const sourceCentre = boundsCentre(sourceBounds);
  const targetCentre = boundsCentre(targetBounds);
  const start = resolveAttachPoint(sourceBounds, targetCentre, sourceAttach);
  const end = resolveAttachPoint(targetBounds, sourceCentre, targetAttach);
  if (start.x === end.x || start.y === end.y) {
    return [start, end];
  }
  const bend = Math.abs(end.x - start.x) >= Math.abs(end.y - start.y) ? { x: end.x, y: start.y } : { x: start.x, y: end.y };
  return [start, bend, end];
}
// packages/core/src/layout/edge_section/impl.ts
class EdgeSection {
  startPoint;
  bendPoints = [];
  endPoint;
}
// packages/core/src/layout/callout_line/impl.ts
function calloutSections(diagram, annotation) {
  const anchor = annotation.anchor;
  if (anchor === undefined) {
    return [];
  }
  let targetBounds;
  if (anchor.refKind === 1 /* ELEMENT */) {
    const node = diagram.nodes[anchor.refId];
    const group = diagram.groups[anchor.refId];
    if (node !== undefined) {
      targetBounds = boundsFromRect(node.position, node.size);
    } else if (group !== undefined) {
      targetBounds = boundsFromRect(group.position, group.size);
    }
  } else if (anchor.refKind === 2 /* EDGE */) {
    const edge = diagram.edges[anchor.refId];
    if (edge === undefined || edge.sections.length === 0) {
      return [];
    }
    const points2 = [];
    for (const section of edge.sections) {
      points2.push(section.startPoint, ...section.bendPoints, section.endPoint);
    }
    targetBounds = boundsFromRect(points2[0], { x: 0, y: 0 });
    for (const point of points2.slice(1)) {
      targetBounds = boundsUnion(targetBounds, boundsFromRect(point, { x: 0, y: 0 }));
    }
  }
  if (targetBounds === undefined) {
    return [];
  }
  const annotationBounds = boundsFromRect(annotation.position, annotation.size);
  const annotationCentre = boundsCentre(annotationBounds);
  const targetCentre = boundsCentre(targetBounds);
  const start = resolveAttachPoint(annotationBounds, targetCentre);
  const end = resolveAttachPoint(targetBounds, annotationCentre, anchor.anchorPosition);
  const points = [start, end];
  return [init(new EdgeSection, {
    startPoint: points[0],
    bendPoints: [],
    endPoint: points[1]
  })];
}

// packages/core/src/renderer/render_error/impl.ts
class RenderError {
  message;
}
// packages/core/src/renderer/svg_painter/impl.ts
function r(n) {
  return n.toFixed(2);
}
var MARK_SPACING = 11;
var MARK_BOX = 9;
var GLYPH_MARKS = new Map([
  [4 /* PLUS */, '<path d="M -3,0 L 3,0 M 0,-3 L 0,3" fill="none" stroke-width="1.5"/>'],
  [5 /* MINUS */, '<path d="M -3,0 L 3,0" fill="none" stroke-width="3.2"/>'],
  [6 /* DELTA */, '<path d="M 3.1,0 L -2.3,2.7 L -2.3,-2.7 Z" stroke="none"/>']
]);
function glyphPatternOf(stroke) {
  if (stroke === undefined || stroke.dashing.case !== "pattern") {
    return;
  }
  return GLYPH_MARKS.has(stroke.dashing.value) ? stroke.dashing.value : undefined;
}
function glyphPatternId(pattern, color) {
  return `ag-glyph-${pattern}-${color.replace("#", "")}`;
}
function glyphMarker(pattern, color) {
  const mark = GLYPH_MARKS.get(pattern) ?? "";
  const half = r(MARK_BOX / 2);
  return `<marker id="${glyphPatternId(pattern, color)}" viewBox="-${half} -${half} ${r(MARK_BOX)} ${r(MARK_BOX)}" markerWidth="${r(MARK_BOX)}" markerHeight="${r(MARK_BOX)}" markerUnits="userSpaceOnUse" refX="0" refY="0" orient="auto" fill="${color}" stroke="${color}">${mark}</marker>`;
}
function glyphPatterns(keys) {
  if (keys.length === 0) {
    return "";
  }
  const defs = keys.map((key) => {
    const parts2 = key.split("\x00");
    return glyphMarker(Number(parts2[0]), parts2[1]);
  }).join("");
  return `<defs>${defs}</defs>`;
}
function subdivide(points) {
  const out = [];
  for (let i = 0;i + 1 < points.length; i++) {
    const a = points[i];
    const b = points[i + 1];
    const span2 = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.max(1, Math.round(span2 / MARK_SPACING));
    for (let k = 0;k < steps; k++) {
      const t = k / steps;
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  const last = points[points.length - 1];
  if (last !== undefined) {
    out.push(last);
  }
  return out;
}
function glyphMarks(points, pattern, color) {
  const dense = subdivide(points);
  if (dense.length === 0) {
    return "";
  }
  const d = dense.map((pt, i) => `${i === 0 ? "M" : "L"} ${r(pt.x)},${r(pt.y)}`).join(" ");
  const id = glyphPatternId(pattern, color);
  return `<path d="${d}" fill="none" stroke="none" marker-start="url(#${id})" marker-mid="url(#${id})" marker-end="url(#${id})"/>`;
}
function outlinePoints(shape, position, size) {
  const { x, y } = position;
  const w = size.x;
  const h = size.y;
  const kind = shape.shapeKind.case === "standard" ? shape.shapeKind.value : 0 /* SHAPE_UNSPECIFIED */;
  const sides = new Map([
    [1 /* SHAPE_TRIANGLE */, 3],
    [3 /* SHAPE_PENTAGON */, 5],
    [4 /* SHAPE_HEXAGON */, 6],
    [5 /* SHAPE_HEPTAGON */, 7],
    [6 /* SHAPE_OCTAGON */, 8],
    [7 /* SHAPE_NONAGON */, 9],
    [8 /* SHAPE_DECAGON */, 10],
    [9 /* SHAPE_ELLIPSE */, 48]
  ]);
  const n = sides.get(kind);
  if (n !== undefined) {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const pts = [];
    for (let k = 0;k <= n; k++) {
      const angle = 2 * Math.PI * (k % n) / n - Math.PI / 2;
      pts.push({ x: cx + w / 2 * Math.cos(angle), y: cy + h / 2 * Math.sin(angle) });
    }
    return pts;
  }
  return [{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }, { x, y }];
}
function dashAttr(stroke) {
  if (stroke.dashing.case === "customDasharray") {
    return ` stroke-dasharray="${stroke.dashing.value}"`;
  }
  if (stroke.dashing.case === "pattern") {
    if (stroke.dashing.value === 2 /* DASHED */) {
      return ' stroke-dasharray="5,4"';
    }
    if (stroke.dashing.value === 3 /* DOTTED */) {
      return ' stroke-dasharray="1,3"';
    }
  }
  return "";
}
function strokeAttrs(stroke) {
  if (stroke === undefined) {
    return "";
  } else {
    const colorStr = stroke.paint.case === "color" ? ` stroke="${stroke.paint.value.value}"` : "";
    const widthStr = stroke.width !== undefined ? ` stroke-width="${r(stroke.width)}"` : "";
    const dash = glyphPatternOf(stroke) === undefined ? dashAttr(stroke) : "";
    return colorStr + widthStr + dash;
  }
}
function lineStrokeAttrs(stroke) {
  const color = stroke?.paint.case === "color" ? stroke.paint.value.value : "#000000";
  const width = stroke?.width ?? 1;
  const dash = stroke === undefined || glyphPatternOf(stroke) !== undefined ? "" : dashAttr(stroke);
  return ` stroke="${color}" stroke-width="${r(width)}"${dash}`;
}
function fillAttrs(fill) {
  if (fill === undefined) {
    return ' fill="none"';
  } else {
    const colorStr = fill.paint.case === "color" ? ` fill="${fill.paint.value.value}"` : "";
    const opacStr = fill.opacity !== undefined ? ` fill-opacity="${r(fill.opacity)}"` : "";
    return colorStr + opacStr;
  }
}
function polygonPoints(n, cx, cy, rx, ry) {
  let pts = "";
  for (let k = 0;k < n; k++) {
    const angle = 2 * Math.PI * k / n - Math.PI / 2;
    const px = cx + rx * Math.cos(angle);
    const py = cy + ry * Math.sin(angle);
    const sep = k > 0 ? " " : "";
    pts = pts + sep + r(px) + "," + r(py);
  }
  return pts;
}
function escapeXml(text) {
  const chars = text.split("");
  const escaped = chars.map((ch) => {
    if (ch === "&") {
      return "&amp;";
    } else if (ch === "<") {
      return "&lt;";
    } else if (ch === ">") {
      return "&gt;";
    } else if (ch === '"') {
      return "&quot;";
    } else {
      return ch;
    }
  });
  return escaped.join("");
}
function fontWeightValue(weight) {
  if (weight === 1 /* WEIGHT_LIGHT */) {
    return "300";
  } else if (weight === 2 /* WEIGHT_NORMAL */) {
    return "400";
  } else if (weight === 3 /* WEIGHT_MEDIUM */) {
    return "500";
  } else if (weight === 4 /* WEIGHT_SEMIBOLD */) {
    return "600";
  } else if (weight === 5 /* WEIGHT_BOLD */) {
    return "700";
  } else {
    return "";
  }
}
function textAnchorValue(align) {
  if (align === 1 /* ALIGN_CENTER */) {
    return "middle";
  } else if (align === 2 /* ALIGN_LEFT */) {
    return "start";
  } else if (align === 3 /* ALIGN_RIGHT */) {
    return "end";
  } else {
    return "";
  }
}
function contentBounds(diagram) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const node of Object.values(diagram.nodes)) {
    minX = Math.min(minX, node.position.x);
    minY = Math.min(minY, node.position.y);
    maxX = Math.max(maxX, node.position.x + node.size.x);
    maxY = Math.max(maxY, node.position.y + node.size.y);
  }
  for (const group of Object.values(diagram.groups)) {
    minX = Math.min(minX, group.position.x);
    minY = Math.min(minY, group.position.y);
    maxX = Math.max(maxX, group.position.x + group.size.x);
    maxY = Math.max(maxY, group.position.y + group.size.y);
  }
  for (const ann of Object.values(diagram.annotations)) {
    minX = Math.min(minX, ann.position.x);
    minY = Math.min(minY, ann.position.y);
    maxX = Math.max(maxX, ann.position.x + ann.size.x);
    maxY = Math.max(maxY, ann.position.y + ann.size.y);
  }
  for (const edge of Object.values(diagram.edges)) {
    for (const section of edge.sections) {
      minX = Math.min(minX, section.startPoint.x, section.endPoint.x);
      minY = Math.min(minY, section.startPoint.y, section.endPoint.y);
      maxX = Math.max(maxX, section.startPoint.x, section.endPoint.x);
      maxY = Math.max(maxY, section.startPoint.y, section.endPoint.y);
      for (const bp of section.bendPoints) {
        minX = Math.min(minX, bp.x);
        minY = Math.min(minY, bp.y);
        maxX = Math.max(maxX, bp.x);
        maxY = Math.max(maxY, bp.y);
      }
    }
  }
  if (minX === Infinity) {
    return;
  }
  return { minX, minY, maxX, maxY };
}
function validFrame(diagram) {
  const size = diagram.canvas?.frameSize;
  if (size === undefined) {
    return;
  }
  const ok = Number.isFinite(size.x) && Number.isFinite(size.y) && size.x > 0 && size.y > 0;
  return ok ? size : undefined;
}
function validInset(diagram) {
  const inset = diagram.canvas?.frameInset;
  return inset !== undefined && Number.isFinite(inset) && inset > 0 ? inset : 0;
}
function viewBoxExtents(diagram) {
  const bounds = contentBounds(diagram);
  const frame = validFrame(diagram);
  if (frame !== undefined) {
    const cx = bounds === undefined ? 0 : (bounds.minX + bounds.maxX) / 2;
    const cy = bounds === undefined ? 0 : (bounds.minY + bounds.maxY) / 2;
    return { x: cx - frame.x / 2, y: cy - frame.y / 2, width: frame.x, height: frame.y };
  }
  if (bounds === undefined) {
    return { x: 0, y: 0, width: 100, height: 100 };
  }
  const pad = 16;
  return {
    x: bounds.minX - pad,
    y: bounds.minY - pad,
    width: bounds.maxX - bounds.minX + 2 * pad,
    height: bounds.maxY - bounds.minY + 2 * pad
  };
}
function contentSize(diagram) {
  const bounds = contentBounds(diagram);
  return bounds === undefined ? undefined : { x: bounds.maxX - bounds.minX, y: bounds.maxY - bounds.minY };
}
function frameOverflowMessage(diagram) {
  const frame = validFrame(diagram);
  const size = contentSize(diagram);
  if (frame === undefined || size === undefined || !frameOverflow(diagram)) {
    return;
  }
  const inset = validInset(diagram);
  return `content ${r(size.x)}x${r(size.y)} exceeds the frame ${r(frame.x)}x${r(frame.y)} minus inset ${r(inset)}; the output is clipped`;
}
function frameOverflow(diagram) {
  const frame = validFrame(diagram);
  const bounds = contentBounds(diagram);
  if (frame === undefined || bounds === undefined) {
    return false;
  }
  const inset = validInset(diagram);
  return bounds.maxX - bounds.minX > frame.x - 2 * inset || bounds.maxY - bounds.minY > frame.y - 2 * inset;
}
function viewBox(diagram) {
  const extents = viewBoxExtents(diagram);
  return `${r(extents.x)} ${r(extents.y)} ${r(extents.width)} ${r(extents.height)}`;
}
function backgroundRect(diagram) {
  const background = diagram.canvas?.background;
  if (background === undefined || background.value === "") {
    return "";
  }
  const extents = viewBoxExtents(diagram);
  return `<rect x="${r(extents.x)}" y="${r(extents.y)}" width="${r(extents.width)}" height="${r(extents.height)}" fill="${escapeXml(background.value)}"/>`;
}
function arrowMarkers(variants) {
  const renderable = [...new Set(variants)].filter((v) => v !== 1 /* ARROWHEAD_NONE */);
  if (renderable.length === 0) {
    return "";
  }
  return `<defs>${renderable.map(variantMarker).join("")}</defs>`;
}
function edgePath(sections) {
  if (sections.length === 0) {
    return "";
  }
  const parts2 = [`M ${r(sections[0].startPoint.x)},${r(sections[0].startPoint.y)}`];
  for (const sec of sections) {
    for (const bp of sec.bendPoints) {
      parts2.push(`L ${r(bp.x)},${r(bp.y)}`);
    }
    parts2.push(`L ${r(sec.endPoint.x)},${r(sec.endPoint.y)}`);
  }
  return parts2.join(" ");
}
function textElement(label, typography, anchor, centred = false) {
  if (label.length === 0) {
    return "";
  }
  if (typography.visible === false) {
    return "";
  }
  const entry = label[0];
  const weightStr = typography.weight !== undefined ? fontWeightValue(typography.weight) : "";
  const anchorStr = typography.align !== undefined ? textAnchorValue(typography.align) : centred ? "middle" : "";
  const fillStr = typography.color !== undefined ? typography.color.value : "";
  const attrParts = [
    `x="${r(anchor.x)}"`,
    `y="${r(anchor.y)}"`,
    typography.font !== undefined ? `font-family="${typography.font}"` : "",
    typography.size !== undefined ? `font-size="${typography.size}"` : "",
    weightStr !== "" ? `font-weight="${weightStr}"` : "",
    anchorStr !== "" ? `text-anchor="${anchorStr}"` : "",
    centred ? 'dominant-baseline="central"' : "",
    fillStr !== "" ? `fill="${fillStr}"` : ""
  ].filter((s) => s !== "");
  const attrs = attrParts.join(" ");
  const lines = entry.source.split(`
`);
  const lineHeight = typography.size !== undefined ? typography.size * 1.2 : 16;
  const tspans = lines.map((line, i) => {
    const dy = i === 0 ? "0" : `${lineHeight}`;
    return `<tspan x="${r(anchor.x)}" dy="${dy}">${escapeXml(line)}</tspan>`;
  });
  return `<text ${attrs}>${tspans.join("")}</text>`;
}
function shapePath(shape, position, size) {
  const glyph = glyphPatternOf(shape.stroke);
  const marks = glyph !== undefined && shape.stroke?.paint.case === "color" ? glyphMarks(outlinePoints(shape, position, size), glyph, shape.stroke.paint.value.value) : "";
  return shapeBody(shape, position, size) + marks;
}
function shapeBody(shape, position, size) {
  const x = position.x;
  const y = position.y;
  const w = size.x;
  const h = size.y;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rx = w / 2;
  const ry = h / 2;
  const sa = strokeAttrs(shape.stroke);
  const fa = fillAttrs(shape.fill);
  if (shape.shapeKind.case === "customPathRef") {
    return `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="0" data-shape-ref="${shape.shapeKind.value}"${fa}${sa}/>`;
  } else {
    const shapeType = shape.shapeKind.case === "standard" ? shape.shapeKind.value : 0 /* SHAPE_UNSPECIFIED */;
    switch (shapeType) {
      case 9 /* SHAPE_ELLIPSE */: {
        return `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx)}" ry="${r(ry)}"${fa}${sa}/>`;
      }
      case 10 /* SHAPE_CYLINDER */: {
        const capH = h / 5;
        const bodyY = y + capH / 2;
        const bodyH = h - capH / 2;
        return `<rect x="${r(x)}" y="${r(bodyY)}" width="${r(w)}" height="${r(bodyH)}"${fa}${sa}/><ellipse cx="${r(cx)}" cy="${r(bodyY)}" rx="${r(rx)}" ry="${r(capH / 2)}"${fa}${sa}/>`;
      }
      case 1 /* SHAPE_TRIANGLE */: {
        return `<polygon points="${polygonPoints(3, cx, cy, rx, ry)}"${fa}${sa}/>`;
      }
      case 3 /* SHAPE_PENTAGON */: {
        return `<polygon points="${polygonPoints(5, cx, cy, rx, ry)}"${fa}${sa}/>`;
      }
      case 4 /* SHAPE_HEXAGON */: {
        return `<polygon points="${polygonPoints(6, cx, cy, rx, ry)}"${fa}${sa}/>`;
      }
      case 5 /* SHAPE_HEPTAGON */: {
        return `<polygon points="${polygonPoints(7, cx, cy, rx, ry)}"${fa}${sa}/>`;
      }
      case 6 /* SHAPE_OCTAGON */: {
        return `<polygon points="${polygonPoints(8, cx, cy, rx, ry)}"${fa}${sa}/>`;
      }
      case 7 /* SHAPE_NONAGON */: {
        return `<polygon points="${polygonPoints(9, cx, cy, rx, ry)}"${fa}${sa}/>`;
      }
      case 8 /* SHAPE_DECAGON */: {
        return `<polygon points="${polygonPoints(10, cx, cy, rx, ry)}"${fa}${sa}/>`;
      }
      case 0 /* SHAPE_UNSPECIFIED */: {
        const cornerR = shape.cornerRadius !== undefined ? r(shape.cornerRadius) : "0";
        return `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${cornerR}"${fa}${sa}/>`;
      }
      case 2 /* SHAPE_RECT */: {
        const cornerR = shape.cornerRadius !== undefined ? r(shape.cornerRadius) : "0";
        return `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${cornerR}"${fa}${sa}/>`;
      }
      default: {
        const cornerR = shape.cornerRadius !== undefined ? r(shape.cornerRadius) : "0";
        return `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${cornerR}"${fa}${sa}/>`;
      }
    }
  }
}
function variantMarker(v) {
  switch (v) {
    case 2 /* ARROWHEAD_OPEN */:
      return buildMarker("ah-open", "10", "10", "10", "5", '<path d="M0,0 L10,5 L0,10" fill="none" stroke="context-stroke" stroke-width="1.50"/>');
    case 0 /* ARROWHEAD_UNSPECIFIED */:
      return buildMarker("ah-unspecified", "10", "10", "10", "5", '<path d="M0,0 L10,5 L0,10 Z" fill="context-stroke" stroke="none"/>');
    case 3 /* ARROWHEAD_FILLED */:
      return buildMarker("ah-filled", "10", "10", "10", "5", '<path d="M0,0 L10,5 L0,10 Z" fill="context-stroke" stroke="none"/>');
    case 4 /* ARROWHEAD_DIAMOND */:
      return buildMarker("ah-diamond", "10", "10", "10", "5", '<path d="M0,5 L5,0 L10,5 L5,10 Z" fill="context-stroke" stroke="none"/>');
    case 5 /* ARROWHEAD_CIRCLE */:
      return buildMarker("ah-circle", "10", "10", "10", "5", '<circle cx="5" cy="5" r="5" fill="context-stroke" stroke="none"/>');
    case 6 /* ARROWHEAD_TEE */:
      return buildMarker("ah-tee", "2", "10", "0", "5", '<line x1="0" y1="0" x2="0" y2="10" stroke="context-stroke" stroke-width="1.50"/>');
    default:
      return "";
  }
}
function buildMarker(id, w, h, refX, refY, body) {
  return `<marker id="${id}" markerWidth="${w}" markerHeight="${h}" refX="${refX}" refY="${refY}" orient="auto">${body}</marker>`;
}
// packages/core/src/renderer/svg_renderer/impl.ts
var parentAttr = (parent) => parent === undefined || parent === "" ? "" : ` data-parent="${escapeXml(parent)}"`;
var GROUP_LABEL_PADDING = 12;
function groupLabelPlacement(group) {
  const size = group.typography.size ?? 13;
  const ascent = size * 0.8;
  const descent = size * 0.2;
  const left = group.position.x + GROUP_LABEL_PADDING;
  const right = group.position.x + group.size.x - GROUP_LABEL_PADDING;
  const centerX = group.position.x + group.size.x / 2;
  const top = group.position.y + GROUP_LABEL_PADDING + ascent;
  const bottom = group.position.y + group.size.y - GROUP_LABEL_PADDING - descent;
  if (group.isSuperNode && group.layout?.labelPosition === undefined) {
    return {
      anchor: point(centerX, group.position.y + group.size.y / 2),
      align: 1 /* ALIGN_CENTER */
    };
  }
  switch (group.layout?.labelPosition) {
    case 2 /* GROUP_LABEL_TOP_CENTER */:
      return { anchor: point(centerX, top), align: 1 /* ALIGN_CENTER */ };
    case 3 /* GROUP_LABEL_TOP_RIGHT */:
      return { anchor: point(right, top), align: 3 /* ALIGN_RIGHT */ };
    case 4 /* GROUP_LABEL_BOTTOM_LEFT */:
      return { anchor: point(left, bottom), align: 2 /* ALIGN_LEFT */ };
    case 5 /* GROUP_LABEL_BOTTOM_CENTER */:
      return { anchor: point(centerX, bottom), align: 1 /* ALIGN_CENTER */ };
    case 6 /* GROUP_LABEL_BOTTOM_RIGHT */:
      return { anchor: point(right, bottom), align: 3 /* ALIGN_RIGHT */ };
    default:
      return { anchor: point(left, top), align: 2 /* ALIGN_LEFT */ };
  }
}
function groupLabel(group) {
  if (!group.isSuperNode || group.hiddenDescendantCount <= 0) {
    return group.label;
  }
  return group.label.map((l) => create(LocalizationSchema, { locale: l.locale, source: `${l.source} +${group.hiddenDescendantCount}` }));
}
function point(x, y) {
  return create(Vec2Schema, { x, y });
}
function markerId(variant) {
  switch (variant) {
    case 2 /* ARROWHEAD_OPEN */:
      return "ah-open";
    case 3 /* ARROWHEAD_FILLED */:
      return "ah-filled";
    case 4 /* ARROWHEAD_DIAMOND */:
      return "ah-diamond";
    case 5 /* ARROWHEAD_CIRCLE */:
      return "ah-circle";
    case 6 /* ARROWHEAD_TEE */:
      return "ah-tee";
    default:
      return "ah-unspecified";
  }
}
function sectionPoints(sections) {
  if (sections.length === 0) {
    return [];
  }
  const pts = [sections[0].startPoint];
  for (const sec of sections) {
    for (const bp of sec.bendPoints) {
      pts.push(bp);
    }
    pts.push(sec.endPoint);
  }
  return pts;
}

class SvgRendererImpl {
  render(diagram) {
    if (diagram.id === "") {
      return Err(init(new RenderError, { message: "diagram.id must not be empty" }));
    }
    const vb = viewBox(diagram);
    const vbParts = vb.split(" ");
    const svgWidth = vbParts[2];
    const svgHeight = vbParts[3];
    const sortedGroups = Object.values(diagram.groups).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const sortedNodes = Object.values(diagram.nodes).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const sortedEdges = Object.values(diagram.edges).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const sortedAnnotations = Object.values(diagram.annotations).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    const variantsSeen = new Set;
    for (const edge of sortedEdges) {
      if (edge.connection.arrowheads !== undefined) {
        variantsSeen.add(edge.connection.arrowheads.start);
        variantsSeen.add(edge.connection.arrowheads.end);
      }
    }
    for (const annotation of sortedAnnotations) {
      const sections = calloutSections(diagram, annotation);
      if (sections.length > 0 && annotation.callout?.arrowheads !== undefined) {
        variantsSeen.add(annotation.callout.arrowheads.start);
        variantsSeen.add(annotation.callout.arrowheads.end);
      }
    }
    const glyphKeys = new Set;
    const noteGlyph = (stroke) => {
      const glyph = glyphPatternOf(stroke);
      if (glyph !== undefined && stroke?.paint.case === "color") {
        glyphKeys.add(`${glyph}\x00${stroke.paint.value.value}`);
      }
    };
    for (const group of sortedGroups) {
      noteGlyph(group.shape.stroke);
    }
    for (const node of sortedNodes) {
      noteGlyph(node.shape.stroke);
    }
    for (const edge of sortedEdges) {
      noteGlyph(edge.connection.stroke);
    }
    for (const annotation of sortedAnnotations) {
      noteGlyph(annotation.shape.stroke);
      noteGlyph(annotation.callout?.stroke);
    }
    const defs = arrowMarkers([...variantsSeen]) + glyphPatterns([...glyphKeys].sort());
    let groupsSvg = "";
    for (const group of sortedGroups) {
      const shape = shapePath(group.shape, group.position, group.size);
      const placement = groupLabelPlacement(group);
      const labelTypography = group.typography.align !== undefined ? group.typography : create(TypographySchema, { ...group.typography, align: placement.align });
      const labelSvg = textElement(groupLabel(group), labelTypography, placement.anchor, group.isSuperNode);
      groupsSvg += `<g id="group-${escapeXml(group.id)}" data-element-id="${escapeXml(group.id)}" data-kind="group"${parentAttr(group.parentGroup)}>${shape}${labelSvg}</g>`;
    }
    let nodesSvg = "";
    for (const node of sortedNodes) {
      const shape = shapePath(node.shape, node.position, node.size);
      const centerX = node.position.x + node.size.x / 2;
      const centerY = node.position.y + node.size.y / 2;
      const center = create(Vec2Schema, { x: centerX, y: centerY });
      const labelSvg = textElement(node.label, node.typography, center, true);
      nodesSvg += `<g id="node-${escapeXml(node.id)}" data-element-id="${escapeXml(node.id)}" data-kind="node"${parentAttr(node.parentGroup)}>${shape}${labelSvg}</g>`;
    }
    let edgesSvg = "";
    for (const edge of sortedEdges) {
      const d = edgePath(edge.sections);
      const startVariant = edge.connection.arrowheads?.start;
      const endVariant = edge.connection.arrowheads?.end;
      const startMarkerAttr = startVariant !== undefined && startVariant !== 1 /* ARROWHEAD_NONE */ ? ` marker-start="url(#${markerId(startVariant)})"` : "";
      const endMarkerAttr = endVariant !== undefined && endVariant !== 1 /* ARROWHEAD_NONE */ ? ` marker-end="url(#${markerId(endVariant)})"` : "";
      const hitStroke = `<path d="${d}" fill="none" stroke="transparent" stroke-width="12" style="pointer-events: stroke"/>`;
      const edgeGlyph = glyphPatternOf(edge.connection.stroke);
      const edgeMarks = edgeGlyph !== undefined && edge.connection.stroke?.paint.case === "color" ? glyphMarks(sectionPoints(edge.sections), edgeGlyph, edge.connection.stroke.paint.value.value) : "";
      const visiblePath = `<path d="${d}" fill="none"${lineStrokeAttrs(edge.connection.stroke)}${startMarkerAttr}${endMarkerAttr}/>${edgeMarks}`;
      const hasLabel = edge.label.length > 0 && edge.sections.length > 0;
      const labelSvg = hasLabel ? textElement(edge.label, edge.typography, create(Vec2Schema, {
        x: (edge.sections[0].startPoint.x + edge.sections[0].endPoint.x) / 2,
        y: (edge.sections[0].startPoint.y + edge.sections[0].endPoint.y) / 2
      }), true) : "";
      edgesSvg += `<g id="edge-${escapeXml(edge.id)}" data-element-id="${escapeXml(edge.id)}" data-kind="edge" data-source="${escapeXml(edge.source)}" data-target="${escapeXml(edge.target)}">${hitStroke}${visiblePath}${labelSvg}</g>`;
    }
    let annotationsSvg = "";
    for (const ann of sortedAnnotations) {
      const annCenter = create(Vec2Schema, {
        x: ann.position.x + ann.size.x / 2,
        y: ann.position.y + ann.size.y / 2
      });
      const calloutSectionsForAnnotation = calloutSections(diagram, ann);
      const calloutPath = edgePath(calloutSectionsForAnnotation);
      const calloutStartVariant = ann.callout?.arrowheads?.start;
      const calloutEndVariant = ann.callout?.arrowheads?.end;
      const calloutStartMarker = calloutStartVariant !== undefined && calloutStartVariant !== 1 /* ARROWHEAD_NONE */ ? ` marker-start="url(#${markerId(calloutStartVariant)})"` : "";
      const calloutEndMarker = calloutEndVariant !== undefined && calloutEndVariant !== 1 /* ARROWHEAD_NONE */ ? ` marker-end="url(#${markerId(calloutEndVariant)})"` : "";
      const calloutGlyph = glyphPatternOf(ann.callout?.stroke);
      const calloutMarks = calloutGlyph !== undefined && ann.callout?.stroke?.paint.case === "color" ? glyphMarks(sectionPoints(calloutSections(diagram, ann)), calloutGlyph, ann.callout.stroke.paint.value.value) : "";
      const calloutSvg = calloutPath !== "" ? `<path d="${calloutPath}" fill="none"${lineStrokeAttrs(ann.callout?.stroke)}${calloutStartMarker}${calloutEndMarker}/>${calloutMarks}` : "";
      const shape = shapePath(ann.shape, ann.position, ann.size);
      const labelSvg = textElement(ann.content, ann.typography, annCenter, true);
      annotationsSvg += `<g id="annotation-${escapeXml(ann.id)}" data-element-id="${escapeXml(ann.id)}" data-kind="annotation">${calloutSvg}${shape}${labelSvg}</g>`;
    }
    const svg = `<!-- archeglyph version=1 --><svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${svgWidth}" height="${svgHeight}">${defs}${backgroundRect(diagram)}${groupsSvg}${nodesSvg}${edgesSvg}${annotationsSvg}</svg>`;
    return Ok(svg);
  }
}
// packages/core/src/layout/layout_request/impl.ts
class LayoutRequest {
  diagram;
}
// packages/core/src/layout/laid_out_annotation/impl.ts
class LaidOutAnnotation {
  id;
  anchor;
  position;
  size;
  shape;
  typography;
  callout;
  layout;
  content = [];
}
// packages/core/src/layout/laid_out_diagram/impl.ts
class LaidOutDiagram {
  id;
  canvas;
  nodes = {};
  edges = {};
  groups = {};
  annotations = {};
}
// packages/core/src/layout/laid_out_edge/impl.ts
class LaidOutEdge {
  id;
  source;
  target;
  sections = [];
  connection;
  typography;
  label = [];
  layout;
}
// packages/core/src/layout/laid_out_group/impl.ts
class LaidOutGroup {
  id;
  parentGroup;
  position;
  size;
  shape;
  typography;
  label = [];
  isSuperNode;
  hiddenDescendantCount;
  layout;
}
// packages/core/src/layout/laid_out_node/impl.ts
class LaidOutNode {
  id;
  parentGroup;
  position;
  size;
  shape;
  typography;
  label = [];
  layout;
}
// packages/core/src/delta/hue.ts
function rotateHue(color, degrees) {
  if (!/^#[0-9a-fA-F]{6}$/.test(color)) {
    return color;
  }
  const red = parseInt(color.slice(1, 3), 16) / 255;
  const green = parseInt(color.slice(3, 5), 16) / 255;
  const blue = parseInt(color.slice(5, 7), 16) / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  if (maximum === minimum) {
    return color.toLowerCase();
  }
  const lightness = (maximum + minimum) / 2;
  const difference = maximum - minimum;
  const saturation = lightness > 0.5 ? difference / (2 - maximum - minimum) : difference / (maximum + minimum);
  let hue;
  if (maximum === red) {
    hue = (green - blue) / difference + (green < blue ? 6 : 0);
  } else if (maximum === green) {
    hue = (blue - red) / difference + 2;
  } else {
    hue = (red - green) / difference + 4;
  }
  hue = hue * 60 + degrees;
  hue = (hue % 360 + 360) % 360;
  const hueFraction = hue / 360;
  const first = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
  const second = 2 * lightness - first;
  const channel2 = (t) => {
    let adjusted = t;
    if (adjusted < 0) {
      adjusted += 1;
    }
    if (adjusted > 1) {
      adjusted -= 1;
    }
    if (adjusted * 6 < 1) {
      return second + (first - second) * adjusted * 6;
    }
    if (adjusted * 2 < 1) {
      return first;
    }
    if (adjusted * 3 < 2) {
      return second + (first - second) * (2 / 3 - adjusted) * 6;
    }
    return second;
  };
  const rotatedRed = Math.round(channel2(hueFraction + 1 / 3) * 255);
  const rotatedGreen = Math.round(channel2(hueFraction) * 255);
  const rotatedBlue = Math.round(channel2(hueFraction - 1 / 3) * 255);
  return `#${rotatedRed.toString(16).padStart(2, "0")}${rotatedGreen.toString(16).padStart(2, "0")}${rotatedBlue.toString(16).padStart(2, "0")}`;
}
function hueOf(color) {
  if (!/^#[0-9a-fA-F]{6}$/.test(color))
    return;
  const red = parseInt(color.slice(1, 3), 16) / 255;
  const green = parseInt(color.slice(3, 5), 16) / 255;
  const blue = parseInt(color.slice(5, 7), 16) / 255;
  const max2 = Math.max(red, green, blue);
  const min2 = Math.min(red, green, blue);
  const span2 = max2 - min2;
  if (span2 === 0)
    return;
  const hue = max2 === red ? (green - blue) / span2 % 6 : max2 === green ? (blue - red) / span2 + 2 : (red - green) / span2 + 4;
  return (hue * 60 % 360 + 360) % 360;
}

// packages/core/src/delta/diff_color.ts
var SLOTS = [90, 180, 270];
var ADDED_TARGET = 120;
var DELETED_TARGET = 0;
function arcTo(hue, target) {
  return Math.abs(((hue - target) % 360 + 540) % 360 - 180);
}
function rotationFor(color, change) {
  const base = hueOf(color);
  if (base === undefined) {
    return SLOTS[0];
  }
  const nearest = (target, from) => from.reduce((best, slot) => arcTo(base + slot, target) < arcTo(base + best, target) ? slot : best);
  const added = nearest(ADDED_TARGET, SLOTS);
  const rest = SLOTS.filter((slot) => slot !== added);
  const deleted = nearest(DELETED_TARGET, rest);
  const modified = rest.filter((slot) => slot !== deleted)[0];
  if (change === 2 /* ADDED */)
    return added;
  if (change === 3 /* DELETED */)
    return deleted;
  return modified;
}
function diffColorFor(color, change, diffRoles) {
  if (change === 1 /* UNCHANGED */ || change === 0 /* CHANGE_TYPE_UNSPECIFIED */) {
    return color;
  }
  if (diffRoles !== undefined) {
    if (change === 2 /* ADDED */)
      return diffRoles.added;
    if (change === 4 /* MODIFIED */)
      return diffRoles.modified;
    if (change === 3 /* DELETED */)
      return diffRoles.deleted;
  }
  return rotateHue(color, rotationFor(color, change));
}

// packages/core/src/delta/diff_roles.ts
class DiffRoles {
  added;
  modified;
  deleted;
}
function resolveDiffRoles(tokens) {
  if (tokens === undefined)
    return;
  const roles = {
    added: "$roles.diff_added",
    modified: "$roles.diff_modified",
    deleted: "$roles.diff_deleted"
  };
  if (resolveTokensIn(roles, tokens).length > 0)
    return rotatedFrom(tokens);
  return init(new DiffRoles, {
    added: roles.added,
    modified: roles.modified,
    deleted: roles.deleted
  });
}
var ANCHOR = "$roles.node_outline";
function rotatedFrom(tokens) {
  const anchor = { color: ANCHOR };
  if (resolveTokensIn(anchor, tokens).length > 0)
    return;
  const color = anchor.color;
  return init(new DiffRoles, {
    added: rotateHue(color, rotationFor(color, 2 /* ADDED */)),
    modified: rotateHue(color, rotationFor(color, 4 /* MODIFIED */)),
    deleted: rotateHue(color, rotationFor(color, 3 /* DELETED */))
  });
}

// packages/core/src/delta/recolor_shape.ts
var WASH_OPACITY = 0.18;
var GLYPH_FOR_CHANGE = new Map([
  [2 /* ADDED */, 4 /* PLUS */],
  [3 /* DELETED */, 5 /* MINUS */],
  [4 /* MODIFIED */, 6 /* DELTA */]
]);
function recolorStroke(stroke, change, diffRoles, recolor) {
  const next = create(StrokeSchema, { ...stroke });
  if (recolor && stroke.paint.case === "color") {
    next.paint = {
      case: "color",
      value: { ...stroke.paint.value, value: diffColorFor(stroke.paint.value.value, change, diffRoles) }
    };
  }
  const glyph = GLYPH_FOR_CHANGE.get(change);
  if (glyph !== undefined) {
    next.dashing = { case: "pattern", value: glyph };
  }
  return next;
}
function recolorGlow(glow, change, diffRoles) {
  const next = create(GlowSchema, { ...glow });
  if (glow.color !== undefined) {
    next.color = { ...glow.color, value: diffColorFor(glow.color.value, change, diffRoles) };
  }
  return next;
}
function washFill(fill, change, diffRoles) {
  const next = create(FillSchema, { ...fill });
  if (change === 1 /* UNCHANGED */ || change === 0 /* CHANGE_TYPE_UNSPECIFIED */) {
    return next;
  }
  if (fill.paint.case === "color") {
    next.paint = {
      case: "color",
      value: { ...fill.paint.value, value: diffColorFor(fill.paint.value.value, change, diffRoles) }
    };
    next.opacity = WASH_OPACITY;
  }
  return next;
}
function recolorShape(glyph, change, diffRoles) {
  const next = create(Glyph2DSchema, { ...glyph });
  if (glyph.stroke !== undefined) {
    next.stroke = recolorStroke(glyph.stroke, change, diffRoles, false);
  }
  if (glyph.fill !== undefined) {
    next.fill = washFill(glyph.fill, change, diffRoles);
  }
  if (glyph.glow !== undefined) {
    next.glow = glyph.glow;
  }
  next.decorations = glyph.decorations;
  return next;
}
function recolorLine(glyph, change, diffRoles) {
  const next = create(Glyph1DSchema, { ...glyph });
  if (glyph.stroke !== undefined) {
    next.stroke = recolorStroke(glyph.stroke, change, diffRoles, true);
  }
  if (glyph.glow !== undefined) {
    next.glow = recolorGlow(glyph.glow, change, diffRoles);
  }
  return next;
}

// packages/core/src/delta/diff_palette.ts
function changeOf(map7, id) {
  const change = map7[id];
  return change === undefined ? 1 /* UNCHANGED */ : change;
}
function applyDiffPalette(laidOut, overlay, tokens) {
  const diffRoles = resolveDiffRoles(tokens);
  const nodes = {};
  for (const [id, node] of Object.entries(laidOut.nodes)) {
    const change = changeOf(overlay.nodes, id);
    nodes[id] = init(new LaidOutNode, {
      ...node,
      shape: recolorShape(node.shape, change, diffRoles),
      typography: node.typography
    });
  }
  const groups = {};
  for (const [id, group] of Object.entries(laidOut.groups)) {
    const change = changeOf(overlay.groups, id);
    groups[id] = init(new LaidOutGroup, {
      ...group,
      shape: recolorShape(group.shape, change, diffRoles),
      typography: group.typography
    });
  }
  const edges = {};
  for (const [id, edge] of Object.entries(laidOut.edges)) {
    const change = changeOf(overlay.edges, id);
    edges[id] = init(new LaidOutEdge, {
      ...edge,
      connection: recolorLine(edge.connection, change, diffRoles),
      typography: edge.typography
    });
  }
  const annotations2 = {};
  for (const [id, annotation] of Object.entries(laidOut.annotations)) {
    annotations2[id] = init(new LaidOutAnnotation, {
      ...annotation,
      shape: recolorShape(annotation.shape, 1 /* UNCHANGED */, diffRoles),
      typography: annotation.typography,
      callout: annotation.callout === undefined ? undefined : recolorLine(annotation.callout, 1 /* UNCHANGED */, diffRoles)
    });
  }
  return init(new LaidOutDiagram, {
    id: laidOut.id,
    canvas: laidOut.canvas,
    nodes,
    edges,
    groups,
    annotations: annotations2
  });
}

// packages/core/src/delta/delta_overlay.ts
class DeltaOverlay {
  diagram;
  nodes;
  edges;
  groups;
}

// packages/core/src/delta/merge_delta.ts
function mergeDelta(target, delta) {
  const graph = target.graph;
  const elements = graph !== undefined ? { ...graph.elements } : {};
  const edges = graph !== undefined ? { ...graph.edges } : {};
  const elementTypes = {};
  const edgeTypes = {};
  const restoredElements = new Set;
  const restoredEdges = new Set;
  for (const key of Object.keys(elements))
    elementTypes[key] = 1 /* UNCHANGED */;
  for (const key of Object.keys(edges))
    edgeTypes[key] = 1 /* UNCHANGED */;
  for (const entry of delta.elementDeltas) {
    const absent = elements[entry.elementId] === undefined;
    const side = entry.changeType === 3 /* DELETED */ ? entry.before : entry.after;
    if (entry.changeType === 0 /* CHANGE_TYPE_UNSPECIFIED */) {
      continue;
    }
    if (absent) {
      if (side !== undefined) {
        elements[entry.elementId] = side;
        elementTypes[entry.elementId] = entry.changeType;
        restoredElements.add(entry.elementId);
      }
    } else {
      elementTypes[entry.elementId] = entry.changeType;
    }
  }
  for (const entry of delta.edgeDeltas) {
    const absent = edges[entry.edgeId] === undefined;
    const side = entry.changeType === 3 /* DELETED */ ? entry.before : entry.after;
    if (entry.changeType === 0 /* CHANGE_TYPE_UNSPECIFIED */) {
      continue;
    }
    if (absent) {
      if (side !== undefined) {
        edges[entry.edgeId] = side;
        edgeTypes[entry.edgeId] = entry.changeType;
        restoredEdges.add(entry.edgeId);
      }
    } else {
      edgeTypes[entry.edgeId] = entry.changeType;
    }
  }
  for (const key of restoredElements) {
    const element = elements[key];
    if (element.parent !== undefined && elements[element.parent] === undefined) {
      elements[key] = create(ElementSchema, { ...element, parent: undefined });
    }
  }
  const isEntity = (id) => elements[id] !== undefined && elements[id].role !== 2 /* GROUPING */;
  for (const key of Object.keys(edges)) {
    const edge = edges[key];
    if (restoredEdges.has(key) && (!isEntity(edge.source) || !isEntity(edge.target))) {
      delete edges[key];
      delete edgeTypes[key];
    }
  }
  const mergedGraph = create(GraphSchema, { elements, edges });
  const diagram = create(DiagramSchema, {
    schemaVersion: target.schemaVersion,
    id: target.id,
    title: target.title,
    graph: mergedGraph,
    metadata: target.metadata
  });
  const children = childrenIndex(elements);
  const nodeTypes = {};
  const groupTypes = {};
  for (const key of Object.keys(elementTypes)) {
    if (isGroupLike(elements, children, key)) {
      groupTypes[key] = elementTypes[key];
    } else {
      nodeTypes[key] = elementTypes[key];
    }
  }
  return init(new DeltaOverlay, {
    diagram,
    nodes: nodeTypes,
    edges: edgeTypes,
    groups: groupTypes
  });
}

// packages/core/src/resolver/seed_bindings/impl.ts
function isUnset(component) {
  return component === undefined || component === "";
}
function seedComponentBindings(diagram, stylesheet, theme) {
  if (theme === undefined) {
    return stylesheet;
  }
  const graph = diagram.graph;
  const elements = { ...stylesheet.elements };
  const edges = { ...stylesheet.edges };
  const annotations2 = { ...stylesheet.annotations };
  if (graph !== undefined) {
    const children = childrenIndex(graph.elements);
    const nodeNames = theme.nodeComponents.map((component) => component.name);
    const nodeDefault = theme.defaultNodeComponent;
    if (nodeDefault !== undefined && nodeDefault !== "") {
      for (const id of Object.keys(graph.elements)) {
        const existing = elements[id];
        const derived = deriveComponent(graph.elements[id].tags["kind"], nodeNames, nodeDefault);
        if (derived !== undefined && derived !== nodeDefault && isUnset(existing?.component)) {
          elements[id] = create(ElementStyleEntrySchema, { ...existing, component: derived });
        }
      }
    }
    const edgeNames = theme.edgeComponents.map((component) => component.name);
    const edgeDefault = theme.defaultEdgeComponent;
    if (edgeDefault !== undefined && edgeDefault !== "") {
      for (const id of Object.keys(graph.edges)) {
        const existing = edges[id];
        const derived = deriveComponent(graph.edges[id].tags["kind"], edgeNames, edgeDefault);
        if (derived !== undefined && derived !== edgeDefault && isUnset(existing?.component)) {
          edges[id] = create(EdgeStyleEntrySchema, { ...existing, component: derived });
        }
      }
    }
    const groupNames = theme.groupComponents.map((component) => component.name);
    const groupDefault = theme.defaultGroupComponent;
    if (groupDefault !== undefined && groupDefault !== "") {
      for (const id of Object.keys(graph.elements)) {
        if (!isGroupLike(graph.elements, children, id)) {
          continue;
        }
        const existing = elements[id];
        const derived = deriveComponent(graph.elements[id].tags["kind"], groupNames, groupDefault);
        if (derived !== undefined && derived !== groupDefault && isUnset(existing?.boxComponent)) {
          elements[id] = create(ElementStyleEntrySchema, { ...existing, boxComponent: derived });
        }
      }
    }
  }
  const annotationNames = theme.annotationComponents.map((component) => component.name);
  const annotationDefault = theme.defaultAnnotationComponent;
  if (annotationDefault !== undefined && annotationDefault !== "") {
    for (const id of Object.keys(annotations2)) {
      const existing = annotations2[id];
      const derived = deriveComponent(existing.tags["kind"], annotationNames, annotationDefault);
      if (derived !== undefined && derived !== annotationDefault && isUnset(existing.component)) {
        annotations2[id] = create(AnnotationEntrySchema, { ...existing, component: derived });
      }
    }
  }
  return create(StylesheetSchema, { ...stylesheet, elements, edges, annotations: annotations2 });
}
// packages/core/src/pipeline/scene_pipeline.ts
var layoutPipelineE = (diagram, stylesheet, themes) => exports_Effect.gen(function* () {
  const resolved = yield* fromCoreResult(resolvePipeline(diagram, stylesheet, themes));
  const engine = yield* LayoutEngineService;
  return yield* engine.layout(init(new LayoutRequest, { diagram: resolved })).pipe(exports_Effect.mapError((e) => init(new PipelineError, { stage: "layout", detail: e.message })));
});
var scenePipelineE = (diagram, stylesheet, themes, delta) => exports_Effect.gen(function* () {
  let target = diagram;
  let sheet = stylesheet;
  let overlay;
  if (delta !== undefined) {
    overlay = mergeDelta(diagram, delta);
    target = overlay.diagram;
    sheet = seedComponentBindings(overlay.diagram, stylesheet ?? create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION }), themes.get("default"));
  }
  const laid = yield* layoutPipelineE(target, sheet, themes);
  return overlay === undefined ? laid : applyDiffPalette(laid, overlay, themes.get("default")?.tokens);
});

// packages/core/src/pipeline/render_pipeline.ts
var renderPipelineDetailedE = (diagram, stylesheet, themes, delta) => exports_Effect.gen(function* () {
  const scene = yield* scenePipelineE(diagram, stylesheet, themes, delta);
  const svg = yield* fromCoreResult(new SvgRendererImpl().render(scene)).pipe(exports_Effect.mapError((e) => init(new PipelineError, { stage: "render", detail: e.message })));
  return {
    svg,
    frameOverflow: frameOverflow(scene),
    frameMessage: frameOverflowMessage(scene)
  };
});
// packages/core/src/layout/route_avoiding.ts
var ROUTE_CLEARANCE = 12;
function sideOfAttach(hint) {
  if (hint === undefined)
    return;
  if (hint.x === 1 && hint.y === 0)
    return "right";
  if (hint.x === -1 && hint.y === 0)
    return "left";
  if (hint.x === 0 && hint.y === 1)
    return "bottom";
  if (hint.x === 0 && hint.y === -1)
    return "top";
  return;
}
function faceOf(bounds, p, toward) {
  const faces = [
    ["top", Math.abs(p.y - bounds.minY), { x: 0, y: -1 }],
    ["right", Math.abs(p.x - bounds.maxX), { x: 1, y: 0 }],
    ["bottom", Math.abs(p.y - bounds.maxY), { x: 0, y: 1 }],
    ["left", Math.abs(p.x - bounds.minX), { x: -1, y: 0 }]
  ];
  const least = Math.min(...faces.map((f) => f[1]));
  let best = "top";
  let bestDot = -Infinity;
  for (const [side, distance, dir] of faces) {
    if (distance !== least)
      continue;
    const dot = dir.x * (toward.x - p.x) + dir.y * (toward.y - p.y);
    if (dot > bestDot) {
      best = side;
      bestDot = dot;
    }
  }
  return best;
}
function stubOf(p, side, clearance) {
  switch (side) {
    case "left":
      return { x: p.x - clearance, y: p.y };
    case "right":
      return { x: p.x + clearance, y: p.y };
    case "top":
      return { x: p.x, y: p.y - clearance };
    case "bottom":
      return { x: p.x, y: p.y + clearance };
  }
}
function finiteBounds(b) {
  return Number.isFinite(b.minX) && Number.isFinite(b.minY) && Number.isFinite(b.maxX) && Number.isFinite(b.maxY);
}
function finiteVec(v) {
  return v === undefined || Number.isFinite(v.x) && Number.isFinite(v.y);
}
function sameBounds(a, b) {
  return a.minX === b.minX && a.minY === b.minY && a.maxX === b.maxX && a.maxY === b.maxY;
}
function contains(outer, inner) {
  return outer.minX <= inner.minX && outer.minY <= inner.minY && outer.maxX >= inner.maxX && outer.maxY >= inner.maxY;
}
function segmentHits(a, b, box) {
  return Math.min(a.x, b.x) < box.maxX && Math.max(a.x, b.x) > box.minX && Math.min(a.y, b.y) < box.maxY && Math.max(a.y, b.y) > box.minY;
}
function simplify(points) {
  const out = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (last !== undefined && last.x === p.x && last.y === p.y)
      continue;
    out.push(p);
  }
  let i = 1;
  while (i < out.length - 1) {
    const a = out[i - 1];
    const b = out[i];
    const c = out[i + 1];
    const between = (u, v, w) => u < v && v < w || w < v && v < u;
    if (a.x === b.x && b.x === c.x && between(a.y, b.y, c.y) || a.y === b.y && b.y === c.y && between(a.x, b.x, c.x))
      out.splice(i, 1);
    else
      i++;
  }
  return out;
}
function pathLength(path) {
  let total = 0;
  for (let i = 1;i < path.length; i++) {
    total += Math.abs(path[i].x - path[i - 1].x) + Math.abs(path[i].y - path[i - 1].y);
  }
  return total;
}
function routeOrthogonalAvoiding(source, target, obstacles, sourceAttach, targetAttach, clearance = ROUTE_CLEARANCE) {
  const fallback = () => routeOrthogonal(source, target, sourceAttach, targetAttach);
  if (obstacles.length === 0)
    return fallback();
  if (!finiteBounds(source) || !finiteBounds(target) || !obstacles.every(finiteBounds) || !finiteVec(sourceAttach) || !finiteVec(targetAttach) || !Number.isFinite(clearance))
    return fallback();
  if (sameBounds(source, target) || contains(source, target) || contains(target, source))
    return fallback();
  const sourceCentre = boundsCentre(source);
  const targetCentre = boundsCentre(target);
  const start = resolveAttachPoint(source, targetCentre, sourceAttach);
  const end = resolveAttachPoint(target, sourceCentre, targetAttach);
  if (start.x === end.x && start.y === end.y)
    return fallback();
  const sourceSide = sideOfAttach(sourceAttach) ?? faceOf(source, start, targetCentre);
  const targetSide = sideOfAttach(targetAttach) ?? faceOf(target, end, sourceCentre);
  let sourceStub = clearance;
  let targetStub = clearance;
  const facingGap = sourceSide === "right" && targetSide === "left" ? end.x - start.x : sourceSide === "left" && targetSide === "right" ? start.x - end.x : sourceSide === "bottom" && targetSide === "top" ? end.y - start.y : sourceSide === "top" && targetSide === "bottom" ? start.y - end.y : undefined;
  if (facingGap !== undefined && facingGap < 2 * clearance) {
    sourceStub = Math.max(0, facingGap) / 2;
    targetStub = Math.max(0, facingGap) / 2;
  }
  const s2 = stubOf(start, sourceSide, sourceStub);
  const e2 = stubOf(end, targetSide, targetStub);
  let minX = Math.min(source.minX, target.minX);
  let minY = Math.min(source.minY, target.minY);
  let maxX = Math.max(source.maxX, target.maxX);
  let maxY = Math.max(source.maxY, target.maxY);
  for (const o of obstacles) {
    minX = Math.min(minX, o.minX);
    minY = Math.min(minY, o.minY);
    maxX = Math.max(maxX, o.maxX);
    maxY = Math.max(maxY, o.maxY);
  }
  const midX = (s2.x + e2.x) / 2;
  const midY = (s2.y + e2.y) / 2;
  const candidates = [
    [{ x: e2.x, y: s2.y }],
    [{ x: s2.x, y: e2.y }],
    [{ x: midX, y: s2.y }, { x: midX, y: e2.y }],
    [{ x: s2.x, y: midY }, { x: e2.x, y: midY }]
  ];
  for (const y of [minY - clearance, maxY + clearance]) {
    candidates.push([{ x: s2.x, y }, { x: e2.x, y }]);
  }
  for (const x of [minX - clearance, maxX + clearance]) {
    candidates.push([{ x, y: s2.y }, { x, y: e2.y }]);
  }
  const inflated = obstacles.map((o) => ({
    minX: o.minX - clearance,
    minY: o.minY - clearance,
    maxX: o.maxX + clearance,
    maxY: o.maxY + clearance
  }));
  let best;
  let bestHits = Infinity;
  let bestLength = Infinity;
  for (const candidate of candidates) {
    const raw = [start, s2, ...candidate, e2, end];
    let hits = 0;
    for (let i = 1;i < raw.length; i++) {
      const a = raw[i - 1];
      const b = raw[i];
      if (a.x === b.x && a.y === b.y)
        continue;
      for (const o of inflated)
        if (segmentHits(a, b, o))
          hits++;
      if (i > 1 && i < raw.length - 1) {
        if (segmentHits(a, b, source))
          hits++;
        if (segmentHits(a, b, target))
          hits++;
      }
    }
    const path = simplify(raw);
    if (hits === 0)
      return path;
    const length = pathLength(path);
    if (hits < bestHits || hits === bestHits && length < bestLength) {
      best = path;
      bestHits = hits;
      bestLength = length;
    }
  }
  return best;
}

// packages/core/src/text/font_metrics/impl.ts
var MONOSPACE_ADVANCE_WIDTH_RATIO = 0.6;
var LINE_HEIGHT_RATIO = 1.2;
function measureLabel(text, font, size) {
  const lines = text.split(`
`);
  let longestLineLength = 0;
  for (const line of lines) {
    longestLineLength = Math.max(longestLineLength, line.length);
  }
  const width = longestLineLength * MONOSPACE_ADVANCE_WIDTH_RATIO * size;
  const height = lines.length * LINE_HEIGHT_RATIO * size;
  return {
    x: width,
    y: height
  };
}
// packages/core/src/layout/default_size.ts
var DEFAULT_WIDTH = 120;
var DEFAULT_HEIGHT = 40;
var LABEL_PADDING = 12;

// packages/core/src/text/label_fit.ts
function fitLabel(label, typography, defaultSize, padding) {
  let x = 0;
  let y = 0;
  for (const entry of label) {
    if (entry.source.trim() === "") {
      continue;
    }
    const measured = measureLabel(entry.source, typography?.font ?? "", typography?.size ?? defaultSize);
    x = Math.max(x, measured.x + 2 * padding);
    y = Math.max(y, measured.y + 2 * padding);
  }
  return { x, y };
}

// packages/core/src/layout/layout_engine/impl.ts
function pinnedPositions(diagram) {
  const pinned = new Map;
  for (const node of Object.values(diagram.nodes)) {
    if (node.layout?.position !== undefined) {
      pinned.set(node.id, node.layout.position);
    }
  }
  for (const group of Object.values(diagram.groups)) {
    if (group.layout?.position !== undefined) {
      pinned.set(group.id, group.layout.position);
    }
  }
  return pinned;
}
function withSeededPositions(diagram, seeded) {
  const apply = (element) => {
    const position = seeded.get(element.id);
    if (position === undefined || element.layout?.position !== undefined) {
      return element;
    }
    return Object.assign(Object.create(Object.getPrototypeOf(element)), element, {
      layout: Object.assign({}, element.layout, { position })
    });
  };
  return Object.assign(Object.create(Object.getPrototypeOf(diagram)), diagram, {
    nodes: Object.fromEntries(Object.entries(diagram.nodes).map(([id, node]) => [id, apply(node)])),
    groups: Object.fromEntries(Object.entries(diagram.groups).map(([id, group]) => [id, apply(group)]))
  });
}
function labelRoom(label, typography) {
  return fitLabel(label, typography, 16, typography?.size ?? 13);
}

class LayoutEngineImpl {
  adapter;
  constructor(adapter) {
    this.adapter = adapter;
  }
  isFullyPinned(diagram) {
    return Object.values(diagram.nodes).every((node) => node.layout?.position !== undefined) && Object.values(diagram.groups).every((group) => group.layout?.position !== undefined);
  }
  layout(request3) {
    return toPromiseResult(this.layoutE(request3).pipe(exports_Effect.provideService(LayoutAdapterService, adapterFromPromise(this.adapter))));
  }
  layoutE(request3) {
    return exports_Effect.gen({ self: this }, function* () {
      const adapter = yield* LayoutAdapterService;
      if (this.isFullyPinned(request3.diagram)) {
        return this.layoutFromPins(request3.diagram);
      }
      const pinned = pinnedPositions(request3.diagram);
      if (pinned.size > 0) {
        const seeded = yield* adapter.seedPositions(request3.diagram, pinned);
        return this.layoutFromPins(withSeededPositions(request3.diagram, seeded));
      }
      const laid = yield* adapter.runLayout(request3.diagram);
      this.absolutizePositions(laid);
      for (const node of Object.values(laid.nodes)) {
        const position = request3.diagram.nodes[node.id]?.layout?.position;
        if (position !== undefined) {
          const parent = node.parentGroup === undefined ? undefined : laid.groups[node.parentGroup];
          node.position = parent === undefined ? position : create(Vec2Schema, { x: parent.position.x + position.x, y: parent.position.y + position.y });
        }
      }
      for (const group of Object.values(laid.groups)) {
        const position = request3.diagram.groups[group.id]?.layout?.position;
        if (position !== undefined) {
          const parent = group.parentGroup === undefined ? undefined : laid.groups[group.parentGroup];
          group.position = parent === undefined ? position : create(Vec2Schema, { x: parent.position.x + position.x, y: parent.position.y + position.y });
        }
      }
      for (const edge of Object.values(laid.edges)) {
        const waypoints = request3.diagram.edges[edge.id]?.layout?.waypoints;
        if (waypoints !== undefined && waypoints.length > 0) {
          edge.sections = [init(new EdgeSection, {
            startPoint: waypoints[0],
            endPoint: waypoints[waypoints.length - 1],
            bendPoints: waypoints.slice(1, -1)
          })];
        }
      }
      return laid;
    });
  }
  layoutFromPins(diagram) {
    const absoluteGroupPosition = (id) => {
      const group = diagram.groups[id];
      if (group === undefined || group.layout?.position === undefined) {
        return { x: 0, y: 0 };
      }
      const parent = group.parentGroup === undefined ? { x: 0, y: 0 } : absoluteGroupPosition(group.parentGroup);
      return { x: parent.x + group.layout.position.x, y: parent.y + group.layout.position.y };
    };
    const sizeForLabel = (label, typography) => {
      let width = 0;
      let height = 0;
      for (const content of label) {
        const size = measureLabel(content.source, typography.font ?? "", typography.size ?? 16);
        width = Math.max(width, size.x);
        height = Math.max(height, size.y);
      }
      return { x: width, y: height };
    };
    const nodeSize = (node) => {
      if (node.layout?.size !== undefined) {
        return node.layout.size;
      }
      const label = fitLabel(node.label, node.typography, 16, LABEL_PADDING);
      return { x: Math.max(DEFAULT_WIDTH, label.x), y: Math.max(DEFAULT_HEIGHT, label.y) };
    };
    const nodes = Object.fromEntries(Object.values(diagram.nodes).map((node) => {
      const local = node.layout?.position;
      const parent = node.parentGroup === undefined ? { x: 0, y: 0 } : absoluteGroupPosition(node.parentGroup);
      return [node.id, init(new LaidOutNode, {
        id: node.id,
        parentGroup: node.parentGroup,
        position: create(Vec2Schema, { x: local.x + parent.x, y: local.y + parent.y }),
        size: create(Vec2Schema, nodeSize(node)),
        shape: node.shape,
        typography: node.typography,
        label: node.label,
        layout: node.layout
      })];
    }));
    const computedGroupSize = new Map;
    const groupSize = (group) => {
      const existing = computedGroupSize.get(group.id);
      if (existing !== undefined)
        return existing;
      const origin = absoluteGroupPosition(group.id);
      let width = 0;
      let height = 0;
      const extend = (x, y, w, h) => {
        width = Math.max(width, x - origin.x + w, origin.x - x + w);
        height = Math.max(height, y - origin.y + h, origin.y - y + h);
      };
      for (const child of Object.values(nodes).filter((node) => node.parentGroup === group.id)) {
        extend(child.position.x, child.position.y, child.size.x, child.size.y);
      }
      for (const child of Object.values(diagram.groups).filter((candidate) => candidate.parentGroup === group.id)) {
        const childOrigin = absoluteGroupPosition(child.id);
        const childExtent = groupSize(child);
        extend(childOrigin.x, childOrigin.y, childExtent.x, childExtent.y);
      }
      if (width > 0 || height > 0) {
        const inset = group.typography?.size ?? 13;
        width += inset;
        height += inset;
      }
      const room = labelRoom(group.label, group.typography);
      width = Math.max(width, room.x);
      height = Math.max(height, room.y);
      const requested = group.layout?.size;
      const size = requested === undefined ? { x: width, y: height } : { x: Math.max(width, requested.x), y: Math.max(height, requested.y) };
      computedGroupSize.set(group.id, size);
      return size;
    };
    const groups = Object.fromEntries(Object.values(diagram.groups).map((group) => {
      const position = absoluteGroupPosition(group.id);
      const size = groupSize(group);
      return [group.id, init(new LaidOutGroup, {
        id: group.id,
        parentGroup: group.parentGroup,
        position: create(Vec2Schema, position),
        size: create(Vec2Schema, size),
        shape: group.shape,
        typography: group.typography,
        label: group.label,
        isSuperNode: group.isSuperNode,
        hiddenDescendantCount: group.hiddenDescendantCount,
        layout: group.layout
      })];
    }));
    const endpointBounds = (id) => {
      const node = nodes[id];
      if (node !== undefined)
        return boundsFromRect(node.position, node.size);
      const group = groups[id];
      return group === undefined ? boundsFromRect(create(Vec2Schema, { x: 0, y: 0 }), create(Vec2Schema, { x: 0, y: 0 })) : boundsFromRect(group.position, group.size);
    };
    const obstaclesFor = (edge, nodeMap, groupMap) => {
      const parentOf = (id) => (nodeMap[id] ?? groupMap[id])?.parentGroup;
      const excluded = new Set([edge.source, edge.target]);
      for (const end of [edge.source, edge.target]) {
        for (let up = parentOf(end);up !== undefined && !excluded.has(up); up = parentOf(up))
          excluded.add(up);
      }
      const isDescendant = (id) => {
        const seen2 = new Set;
        for (let up = parentOf(id);up !== undefined && !seen2.has(up); up = parentOf(up)) {
          if (up === edge.source || up === edge.target)
            return true;
          seen2.add(up);
        }
        return false;
      };
      const boxes = [];
      for (const n of Object.values(nodeMap))
        boxes.push({ id: n.id, bounds: boundsFromRect(n.position, n.size) });
      for (const g of Object.values(groupMap))
        boxes.push({ id: g.id, bounds: boundsFromRect(g.position, g.size) });
      return boxes.filter((box) => !excluded.has(box.id) && !isDescendant(box.id)).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0).map((box) => box.bounds);
    };
    const edges = Object.fromEntries(Object.values(diagram.edges).map((edge) => {
      const layout = edge.layout;
      const waypoints = layout?.routing === 4 /* ROUTING_MANUAL */ && layout.waypoints.length > 0 ? layout.waypoints : layout?.routing === 2 /* ROUTING_ORTHOGONAL */ ? routeOrthogonalAvoiding(endpointBounds(edge.source), endpointBounds(edge.target), obstaclesFor(edge, nodes, groups), layout?.sourceAttach, layout?.targetAttach) : routeStraight(endpointBounds(edge.source), endpointBounds(edge.target), layout?.sourceAttach, layout?.targetAttach);
      return [edge.id, init(new LaidOutEdge, {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        sections: [init(new EdgeSection, {
          startPoint: waypoints[0],
          endPoint: waypoints[waypoints.length - 1],
          bendPoints: waypoints.slice(1, -1)
        })],
        connection: edge.connection,
        typography: edge.typography,
        label: edge.label,
        layout: edge.layout
      })];
    }));
    const annotations2 = Object.fromEntries(Object.values(diagram.annotations).map((annotation) => {
      const measured = sizeForLabel(annotation.content, annotation.typography);
      const position = annotation.layout?.position ?? create(Vec2Schema, { x: 0, y: 0 });
      const size = annotation.layout?.size ?? create(Vec2Schema, measured);
      return [annotation.id, init(new LaidOutAnnotation, {
        id: annotation.id,
        position,
        size,
        anchor: annotation.anchor,
        shape: annotation.shape,
        typography: annotation.typography,
        callout: annotation.callout,
        layout: annotation.layout,
        content: annotation.content
      })];
    }));
    return init(new LaidOutDiagram, {
      id: diagram.id,
      canvas: diagram.canvas,
      nodes,
      groups,
      edges,
      annotations: annotations2
    });
  }
  absolutizePositions(laid) {
    function depthOf(group) {
      let depth = 0;
      let current = group;
      while (current?.parentGroup !== undefined) {
        current = laid.groups[current.parentGroup];
        depth += 1;
      }
      return depth;
    }
    const orderedGroups = Object.values(laid.groups).sort((a, b) => depthOf(a) - depthOf(b));
    for (const group of orderedGroups) {
      if (group.parentGroup !== undefined) {
        const parent = laid.groups[group.parentGroup];
        if (parent !== undefined)
          group.position = create(Vec2Schema, { x: group.position.x + parent.position.x, y: group.position.y + parent.position.y });
      }
    }
    for (const node of Object.values(laid.nodes)) {
      const parent = node.parentGroup === undefined ? undefined : laid.groups[node.parentGroup];
      if (parent !== undefined)
        node.position = create(Vec2Schema, { x: node.position.x + parent.position.x, y: node.position.y + parent.position.y });
    }
  }
}
var LayoutEngineLive = exports_Layer.effect(LayoutEngineService, exports_Effect.gen(function* () {
  const adapter = yield* LayoutAdapterService;
  const engine = new LayoutEngineImpl;
  return {
    layout: (request3) => engine.layoutE(request3).pipe(exports_Effect.provideService(LayoutAdapterService, adapter))
  };
}));
// packages/core/src/layout/elk_service/impl.ts
class Elk extends exports_Context.Service()("@archeglyph/Elk") {
}
var toLayoutError2 = (e) => init(new LayoutError, { message: e instanceof Error ? e.message : String(e) });
var serviceOf = (elk) => ({
  layout: (graph) => exports_Effect.tryPromise({ try: () => elk.layout(graph), catch: toLayoutError2 })
});
var acquireElk = (create2) => exports_Effect.acquireRelease(exports_Effect.sync(create2), (elk) => exports_Effect.sync(() => elk.terminateWorker()));
var elkLayer = (create2) => exports_Layer.effect(Elk, exports_Effect.map(acquireElk(create2), serviceOf));

// packages/core/src/layout/seed_newcomers.ts
var GAP = 20;
function vec2(x, y) {
  return create(Vec2Schema, { x, y });
}
function rect(item) {
  return {
    minX: item.x,
    minY: item.y,
    maxX: item.x + item.width,
    maxY: item.y + item.height
  };
}
var INSET = 16;
var GROUP_LABEL_PADDING2 = 12;
function parentOf(diagram, id) {
  return diagram.nodes[id]?.parentGroup ?? diagram.groups[id]?.parentGroup;
}
function absoluteOrigins(diagram, pinned, seeded) {
  const origins = new Map;
  const resolving = new Set;
  const originOf = (groupId) => {
    if (groupId === undefined || diagram.groups[groupId] === undefined)
      return vec2(0, 0);
    const done3 = origins.get(groupId);
    if (done3 !== undefined)
      return done3;
    if (resolving.has(groupId))
      return vec2(0, 0);
    resolving.add(groupId);
    const pin = pinned.get(groupId);
    let origin;
    if (pin !== undefined) {
      const parent = originOf(parentOf(diagram, groupId));
      origin = vec2(parent.x + pin.x, parent.y + pin.y);
    } else {
      let minX = Number.POSITIVE_INFINITY;
      let minY = Number.POSITIVE_INFINITY;
      for (const childId of [...Object.keys(diagram.nodes), ...Object.keys(diagram.groups)].sort()) {
        if (parentOf(diagram, childId) !== groupId)
          continue;
        const childAt = diagram.groups[childId] !== undefined ? originOf(childId) : seeded.get(childId);
        if (childAt === undefined)
          continue;
        minX = Math.min(minX, childAt.x);
        minY = Math.min(minY, childAt.y);
      }
      const labelled = diagram.groups[groupId];
      const fontSize = labelled?.typography?.size ?? 13;
      const topInset = labelled !== undefined && labelled.label.length > 0 ? Math.max(INSET, Math.round(fontSize * 1.2) + 2 * GROUP_LABEL_PADDING2) : INSET;
      origin = minX === Number.POSITIVE_INFINITY ? seeded.get(groupId) ?? vec2(0, 0) : vec2(minX - INSET, minY - topInset);
    }
    resolving.delete(groupId);
    origins.set(groupId, origin);
    return origin;
  };
  for (const groupId of Object.keys(diagram.groups).sort())
    originOf(groupId);
  return origins;
}
function sizeOf(item) {
  if (item.layout?.size !== undefined)
    return item.layout.size;
  const fit = fitLabel(item.label ?? [], item.typography, 16, LABEL_PADDING);
  return vec2(Math.max(DEFAULT_WIDTH, fit.x), Math.max(DEFAULT_HEIGHT, fit.y));
}
var seedNewcomersE = (diagram, pinned) => exports_Effect.gen(function* () {
  const elk = yield* Elk;
  const pinnedOrigins = absoluteOrigins(diagram, pinned, new Map);
  const absolutePin = (id) => {
    const pin = pinned.get(id);
    if (pin === undefined)
      return;
    const parent = pinnedOrigins.get(parentOf(diagram, id) ?? "") ?? vec2(0, 0);
    return vec2(parent.x + pin.x, parent.y + pin.y);
  };
  const elements = new Map;
  for (const group of Object.values(diagram.groups)) {
    const size = sizeOf(group);
    elements.set(group.id, { id: group.id, width: size.x, height: size.y, position: absolutePin(group.id) });
  }
  for (const node of Object.values(diagram.nodes)) {
    const size = sizeOf(node);
    elements.set(node.id, { id: node.id, width: size.x, height: size.y, position: absolutePin(node.id) });
  }
  const newcomerIds = [...elements.values()].filter((item) => item.position === undefined).map((item) => item.id).sort();
  const result3 = new Map;
  if (newcomerIds.length === 0)
    return result3;
  const adjacency = new Map;
  for (const id of elements.keys())
    adjacency.set(id, new Set);
  for (const edge of Object.values(diagram.edges)) {
    if (!elements.has(edge.source) || !elements.has(edge.target))
      continue;
    adjacency.get(edge.source)?.add(edge.target);
    adjacency.get(edge.target)?.add(edge.source);
  }
  const pinnedIds = [...elements.values()].filter((item) => item.position !== undefined).map((item) => item.id).sort();
  const pinnedRects = pinnedIds.map((id) => {
    const item = elements.get(id);
    return { id, x: item.position.x, y: item.position.y, width: item.width, height: item.height };
  });
  let contentBounds2;
  for (const item of pinnedRects)
    contentBounds2 = contentBounds2 === undefined ? rect(item) : boundsUnion(contentBounds2, rect(item));
  const fallbackY = (contentBounds2?.maxY ?? 0) + GAP;
  let fallbackIndex = 0;
  const remaining = new Set(newcomerIds);
  while (remaining.size > 0) {
    const first = [...remaining].sort()[0];
    const component = new Set([first]);
    const queue = [first];
    remaining.delete(first);
    while (queue.length > 0) {
      const current = queue.shift();
      for (const neighbour of [...adjacency.get(current) ?? []].sort()) {
        if (elements.get(neighbour)?.position === undefined) {
          if (!component.has(neighbour)) {
            component.add(neighbour);
            remaining.delete(neighbour);
            queue.push(neighbour);
          }
        }
      }
    }
    const anchors = new Set;
    for (const id of component) {
      for (const neighbour of adjacency.get(id) ?? []) {
        if (elements.get(neighbour)?.position !== undefined)
          anchors.add(neighbour);
      }
    }
    if (anchors.size === 0) {
      for (const id of [...component].sort()) {
        const item = elements.get(id);
        result3.set(id, vec2(fallbackIndex * (item.width + GAP), fallbackY));
        fallbackIndex += 1;
      }
      continue;
    }
    const included = new Set([...component, ...anchors]);
    const children = [...included].sort().map((id) => {
      const item = elements.get(id);
      const node = { id, width: item.width, height: item.height };
      if (item.position !== undefined) {
        node.x = item.position.x;
        node.y = item.position.y;
        node.layoutOptions = { "org.eclipse.elk.fixed": "true" };
      }
      return node;
    });
    const edges = Object.values(diagram.edges).filter((edge) => included.has(edge.source) && included.has(edge.target)).sort((a, b) => a.id.localeCompare(b.id)).map((edge) => ({ id: edge.id, sources: [edge.source], targets: [edge.target] }));
    const laidOut = yield* elk.layout({
      id: `seed-${[...component].sort()[0]}`,
      children,
      edges,
      layoutOptions: {
        "org.eclipse.elk.algorithm": "org.eclipse.elk.layered",
        "org.eclipse.elk.interactive": "true",
        "org.eclipse.elk.spacing.nodeNode": String(GAP)
      }
    });
    const laid = new Map;
    for (const child of laidOut.children ?? []) {
      const item = elements.get(child.id);
      laid.set(child.id, {
        id: child.id,
        x: child.x ?? 0,
        y: child.y ?? 0,
        width: item.width,
        height: item.height
      });
    }
    let dx = 0;
    let dy = 0;
    for (const id of [...anchors].sort()) {
      const actual = elements.get(id).position;
      const generated = laid.get(id);
      if (generated !== undefined) {
        dx += actual.x - generated.x;
        dy += actual.y - generated.y;
      }
    }
    dx /= anchors.size;
    dy /= anchors.size;
    const occupied = pinnedRects.concat([...result3.entries()].map(([id, at]) => {
      const item = elements.get(id);
      return { id, x: at.x, y: at.y, width: item.width, height: item.height };
    }));
    let shiftY = 0;
    while (true) {
      const collision = [...component].sort().some((id) => {
        const item = laid.get(id);
        return occupied.some((taken) => boundsIntersects({ minX: item.x + dx, minY: item.y + dy + shiftY, maxX: item.x + dx + item.width, maxY: item.y + dy + shiftY + item.height }, rect(taken)));
      });
      if (!collision)
        break;
      shiftY += GAP;
    }
    for (const id of [...component].sort()) {
      const item = laid.get(id);
      result3.set(id, vec2(item.x + dx, item.y + dy + shiftY));
    }
  }
  const origins = absoluteOrigins(diagram, pinned, result3);
  const relative = new Map;
  for (const id of [...result3.keys()].sort()) {
    const own = diagram.groups[id] !== undefined ? origins.get(id) ?? result3.get(id) : result3.get(id);
    const parent = origins.get(parentOf(diagram, id) ?? "") ?? vec2(0, 0);
    relative.set(id, vec2(own.x - parent.x, own.y - parent.y));
  }
  return relative;
});

// packages/core/src/layout/layout_adapter/impl.ts
function vec22(x, y) {
  return create(Vec2Schema, { x, y });
}
function boxSize(layout, label, typography, padding = 0) {
  if (layout?.size !== undefined) {
    return { width: layout.size.x, height: layout.size.y };
  }
  const fit = fitLabel(label, typography, 16, padding);
  return { width: Math.max(DEFAULT_WIDTH, fit.x), height: Math.max(DEFAULT_HEIGHT, fit.y) };
}
var elkAdapterE = {
  seedPositions: (diagram, pinned) => seedNewcomersE(diagram, pinned),
  runLayout: (diagram) => exports_Effect.gen(function* () {
    const elk = yield* Elk;
    try {
      let walkElkNode = function(elkNode, origin) {
        if (elkNode.id !== "root") {
          nodePositions[elkNode.id] = {
            x: elkNode.x ?? 0,
            y: elkNode.y ?? 0,
            w: elkNode.width ?? DEFAULT_WIDTH,
            h: elkNode.height ?? DEFAULT_HEIGHT
          };
        }
        const absolute = vec22(origin.x + (elkNode.x ?? 0), origin.y + (elkNode.y ?? 0));
        containerOrigin[elkNode.id] = absolute;
        const elkEdges = elkNode.edges ?? [];
        for (const edge of elkEdges) {
          const sections = edge.sections ?? [];
          const existing = edgeSectionsRaw[edge.id];
          if (sections.length > 0 || existing === undefined) {
            edgeSectionsRaw[edge.id] = sections;
          }
        }
        const elkChildren = elkNode.children ?? [];
        for (const child of elkChildren) {
          walkElkNode(child, absolute);
        }
      }, ancestry = function(id) {
        const chain = [];
        let current = parentOf2[id];
        const seen2 = new Set;
        while (current !== undefined && !seen2.has(current)) {
          seen2.add(current);
          chain.unshift(current);
          current = parentOf2[current];
        }
        return chain;
      }, edgeOrigin = function(source, target) {
        const a = ancestry(source);
        const b = ancestry(target);
        if (b.includes(source)) {
          return containerOrigin[source] ?? vec22(0, 0);
        }
        if (a.includes(target)) {
          return containerOrigin[target] ?? vec22(0, 0);
        }
        let common;
        for (let i = 0;i < Math.min(a.length, b.length); i++) {
          if (a[i] !== b[i]) {
            break;
          }
          common = a[i];
        }
        return common === undefined ? vec22(0, 0) : containerOrigin[common] ?? vec22(0, 0);
      };
      const groupElkNodes = {};
      for (const group of Object.values(diagram.groups)) {
        const position = group.layout?.position;
        groupElkNodes[group.id] = group.isSuperNode ? {
          id: group.id,
          ...boxSize(group.layout, group.label, group.typography),
          ...position !== undefined ? {
            x: position.x,
            y: position.y,
            layoutOptions: { "org.eclipse.elk.position": `(${position.x},${position.y})` }
          } : {}
        } : {
          id: group.id,
          ...boxSize(group.layout, group.label, group.typography),
          children: [],
          edges: [],
          ...position !== undefined ? {
            x: position.x,
            y: position.y,
            layoutOptions: { "org.eclipse.elk.position": `(${position.x},${position.y})` }
          } : {}
        };
        if (position !== undefined) {
          groupElkNodes[group.id].x = position.x;
          groupElkNodes[group.id].y = position.y;
          groupElkNodes[group.id].layoutOptions = { "org.eclipse.elk.position": `(${position.x},${position.y})` };
        }
      }
      const rootChildren = [];
      for (const group of Object.values(diagram.groups)) {
        const elkGroup = groupElkNodes[group.id];
        if (group.parentGroup) {
          const parent = groupElkNodes[group.parentGroup];
          if (parent?.children) {
            parent.children.push(elkGroup);
          } else {
            rootChildren.push(elkGroup);
          }
        } else {
          rootChildren.push(elkGroup);
        }
      }
      for (const node of Object.values(diagram.nodes)) {
        const position = node.layout?.position;
        const elkNode = {
          id: node.id,
          ...boxSize(node.layout, node.label, node.typography, LABEL_PADDING),
          ...position !== undefined ? {
            x: position.x,
            y: position.y,
            layoutOptions: { "org.eclipse.elk.position": `(${position.x},${position.y})` }
          } : {}
        };
        if (position !== undefined) {
          elkNode.x = position.x;
          elkNode.y = position.y;
          elkNode.layoutOptions = { "org.eclipse.elk.position": `(${position.x},${position.y})` };
        }
        if (node.parentGroup) {
          const parent = groupElkNodes[node.parentGroup];
          if (parent?.children) {
            parent.children.push(elkNode);
          } else {
            rootChildren.push(elkNode);
          }
        } else {
          rootChildren.push(elkNode);
        }
      }
      for (const group of Object.values(diagram.groups)) {
        const elkGroup = groupElkNodes[group.id];
        const hasPositionedChild = Object.values(diagram.groups).some((child) => child.parentGroup === group.id && child.layout?.position !== undefined) || Object.values(diagram.nodes).some((child) => child.parentGroup === group.id && child.layout?.position !== undefined);
        if (hasPositionedChild) {
          elkGroup.layoutOptions = {
            ...elkGroup.layoutOptions ?? {},
            "org.eclipse.elk.fixed": "true"
          };
        }
        const requested = group.layout?.size;
        const measured = boxSize(undefined, group.label, group.typography);
        const inset = group.typography?.size ?? 13;
        const minWidth = Math.max(requested?.x ?? 0, measured.width + 2 * inset);
        const minHeight = Math.max(requested?.y ?? 0, measured.height);
        const band = group.label.length > 0 ? Math.round(measured.height + 2 * inset) : inset;
        elkGroup.layoutOptions = {
          ...elkGroup.layoutOptions ?? {},
          "org.eclipse.elk.nodeSize.constraints": "MINIMUM_SIZE",
          "org.eclipse.elk.nodeSize.minimum": `(${minWidth},${minHeight})`,
          "org.eclipse.elk.padding": `[top=${band},left=${inset},bottom=${inset},right=${inset}]`
        };
      }
      const layoutOptions = {
        "org.eclipse.elk.algorithm": "org.eclipse.elk.layered",
        "org.eclipse.elk.interactive": "true",
        "org.eclipse.elk.hierarchyHandling": "INCLUDE_CHILDREN"
      };
      const hasPositionedRootChild = Object.values(diagram.groups).some((group) => group.parentGroup === undefined && group.layout?.position !== undefined) || Object.values(diagram.nodes).some((node) => node.parentGroup === undefined && node.layout?.position !== undefined);
      if (hasPositionedRootChild) {
        layoutOptions["org.eclipse.elk.fixed"] = "true";
      }
      if (diagram.canvas?.nodeSpacing !== undefined) {
        layoutOptions["org.eclipse.elk.spacing.nodeNode"] = String(diagram.canvas.nodeSpacing);
      }
      if (diagram.canvas?.edgeSpacing !== undefined) {
        layoutOptions["org.eclipse.elk.spacing.edgeNode"] = String(diagram.canvas.edgeSpacing);
      }
      if (diagram.canvas?.layoutPadding !== undefined) {
        const padding = String(diagram.canvas.layoutPadding);
        layoutOptions["org.eclipse.elk.padding"] = `[top=${padding},left=${padding},bottom=${padding},right=${padding}]`;
      }
      const elkGraph = {
        id: "root",
        layoutOptions,
        children: rootChildren,
        edges: Object.values(diagram.edges).map((edge) => ({
          id: edge.id,
          sources: [edge.source],
          targets: [edge.target]
        }))
      };
      const result3 = yield* elk.layout(elkGraph);
      const nodePositions = {};
      const edgeSectionsRaw = {};
      const containerOrigin = {};
      walkElkNode(result3, vec22(0, 0));
      const parentOf2 = {};
      for (const node of Object.values(diagram.nodes)) {
        parentOf2[node.id] = node.parentGroup;
      }
      for (const group of Object.values(diagram.groups)) {
        parentOf2[group.id] = group.parentGroup;
      }
      const nodes = Object.values(diagram.nodes).map((node) => {
        const pos = nodePositions[node.id] ?? { x: 0, y: 0, w: DEFAULT_WIDTH, h: DEFAULT_HEIGHT };
        return init(new LaidOutNode, {
          id: node.id,
          parentGroup: node.parentGroup,
          position: vec22(pos.x, pos.y),
          size: vec22(pos.w, pos.h),
          shape: node.shape,
          typography: node.typography,
          label: node.label,
          layout: node.layout
        });
      });
      const edges = Object.values(diagram.edges).map((edge) => {
        const origin = edgeOrigin(edge.source, edge.target);
        const point2 = (p) => vec22(origin.x + (p?.x ?? 0), origin.y + (p?.y ?? 0));
        const sections = (edgeSectionsRaw[edge.id] ?? []).map((s) => init(new EdgeSection, {
          startPoint: point2(s.startPoint),
          bendPoints: (s.bendPoints ?? []).map(point2),
          endPoint: point2(s.endPoint)
        }));
        return init(new LaidOutEdge, {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sections,
          connection: edge.connection,
          typography: edge.typography,
          label: edge.label,
          layout: edge.layout
        });
      });
      const groups = Object.values(diagram.groups).map((group) => {
        const pos = nodePositions[group.id] ?? { x: 0, y: 0, w: DEFAULT_WIDTH, h: DEFAULT_HEIGHT };
        return init(new LaidOutGroup, {
          id: group.id,
          parentGroup: group.parentGroup,
          position: vec22(pos.x, pos.y),
          size: vec22(pos.w, pos.h),
          shape: group.shape,
          typography: group.typography,
          label: group.label,
          isSuperNode: group.isSuperNode,
          hiddenDescendantCount: group.hiddenDescendantCount,
          layout: group.layout
        });
      });
      const annotations2 = Object.values(diagram.annotations).map((ann) => {
        const font = ann.typography.font ?? "";
        const fontSize = ann.typography.size ?? 16;
        let measuredWidth = 0;
        let measuredHeight = 0;
        for (const localizedContent of ann.content) {
          const measured = measureLabel(localizedContent.source, font, fontSize);
          measuredWidth = Math.max(measuredWidth, measured.x);
          measuredHeight = Math.max(measuredHeight, measured.y);
        }
        const size = ann.layout?.size ?? vec22(measuredWidth, measuredHeight);
        return init(new LaidOutAnnotation, {
          id: ann.id,
          anchor: ann.anchor,
          position: ann.layout?.position ?? vec22(0, 0),
          size,
          shape: ann.shape,
          typography: ann.typography,
          callout: ann.callout,
          layout: ann.layout,
          content: ann.content
        });
      });
      const byId = (items) => Object.fromEntries(items.map((item) => [item.id, item]));
      return init(new LaidOutDiagram, {
        id: diagram.id,
        canvas: diagram.canvas,
        nodes: byId(nodes),
        edges: byId(edges),
        groups: byId(groups),
        annotations: byId(annotations2)
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      return yield* exports_Effect.fail(init(new LayoutError, { message }));
    }
  })
};
var ElkAdapterLive = exports_Layer.effect(LayoutAdapterService, exports_Effect.gen(function* () {
  const elk = yield* Elk;
  return {
    seedPositions: (diagram, pinned) => elkAdapterE.seedPositions(diagram, pinned).pipe(exports_Effect.provideService(Elk, elk)),
    runLayout: (diagram) => elkAdapterE.runLayout(diagram).pipe(exports_Effect.provideService(Elk, elk))
  };
}));
// packages/core/src/layout/elk_host_node/impl.ts
import ElkConstructor from "elkjs";
import { createRequire } from "node:module";
var require2 = createRequire(import.meta.url);
function createNodeElk() {
  return new ElkConstructor({
    workerUrl: require2.resolve("elkjs/lib/elk-worker.min.js")
  });
}
var acquireNodeElk = acquireElk(createNodeElk);
var ElkNodeLive = elkLayer(createNodeElk);
// packages/ops/src/render/render_params.ts
class RenderParams {
  diagram;
  style;
  theme;
  delta;
  out;
}
var renderParamsSchema = exports_external.object({
  diagram: exports_external.string().describe("Path to the .arch diagram file to render."),
  style: exports_external.string().optional().describe("Path to a .style stylesheet; uses the diagram default if omitted."),
  theme: exports_external.string().optional().describe("Rebind one theme name: <name>=<theme>, or a bare <theme> to rebind `default`. The theme is a bundled name (light, dark, blueprint) or a path. Without this, the stylesheet's own bindings are used."),
  delta: exports_external.string().optional().describe("Path to a Delta JSON file from `archeglyph diff`. Draws the union of the diagram and what the Delta says was deleted, coloured by change type."),
  out: exports_external.string().optional().describe("Output SVG path; defaults to the diagram path with a .svg extension.")
});

// packages/ops/src/render/render_output.ts
class RenderOutput {
  svg;
  outPath;
  bytesWritten;
}

// packages/ops/src/style_path.ts
import { basename, dirname, extname, join } from "node:path";
function deriveDefaultStylePath(diagramPath) {
  const diagBase = basename(diagramPath);
  const dotIdx = diagBase.indexOf(".");
  const stem = dotIdx >= 0 ? diagBase.slice(0, dotIdx) : diagBase;
  return join(dirname(diagramPath), stem + ".style.json");
}
function deriveOutPath(diagramPath, extension = ".svg") {
  const ext = extname(diagramPath);
  const base = ext ? basename(diagramPath, ext) + extension : basename(diagramPath) + extension;
  const dir = dirname(diagramPath);
  return dir === "." ? base : join(dir, base);
}

// packages/ops/src/themes/resolve_themes.ts
import { readFile as readFile2 } from "node:fs/promises";
import { resolve } from "node:path";

// packages/themes/src/index.ts
var BUNDLED_THEME_NAMES = ["light", "dark", "blueprint"];
var BLUEPRINT_PALETTE = {
  sky: "#38bdf8",
  navy: "#122238",
  ice: "#bfe3ff",
  teal: "#2dd4bf",
  violet: "#8b5cf6",
  slate: "#8b98a9",
  mist: "#b3c0cf",
  ground: "#0f1724"
};
var LIGHT_PALETTE = {
  ink: "#000000",
  paper: "#FFFFFF",
  near: "#1a1a1a",
  grey: "#8A8A8A",
  dim: "#5a5a5a",
  ground: "#F5F5F5",
  green: "#2e7d32",
  blue: "#1565c0",
  red: "#c62828"
};
var DARK_PALETTE = {
  white: "#FFFFFF",
  black: "#000000",
  lavender: "#c0caf5",
  steel: "#9aa5ce",
  slate: "#7f8694",
  mist: "#a7aec0",
  ground: "#1a1b26",
  green: "#9ece6a",
  blue: "#7aa2f7",
  red: "#f7768e"
};
var BLUEPRINT_ROLES = {
  node_outline: "$palette.sky",
  node_fill: "$palette.navy",
  node_glow: "$palette.sky",
  node_label: "$palette.ice",
  node_label_background: "$palette.navy",
  node_decoration: "$palette.sky",
  edge_stroke: "$palette.teal",
  edge_glow: "$palette.teal",
  edge_label: "$palette.ice",
  edge_label_background: "$palette.navy",
  group_outline: "$palette.violet",
  group_fill: "$palette.violet",
  group_glow: "$palette.violet",
  group_label: "$palette.violet",
  group_label_background: "$palette.navy",
  group_decoration: "$palette.violet",
  annotation_outline: "$palette.slate",
  annotation_fill: "$palette.slate",
  annotation_glow: "$palette.slate",
  annotation_label: "$palette.mist",
  annotation_label_background: "$palette.navy",
  annotation_decoration: "$palette.slate",
  annotation_callout: "$palette.slate",
  annotation_callout_glow: "$palette.slate",
  background: "$palette.ground"
};
var LIGHT_ROLES = {
  node_outline: "$palette.ink",
  node_fill: "$palette.paper",
  node_glow: "$palette.ink",
  node_label: "$palette.near",
  node_label_background: "$palette.paper",
  node_decoration: "$palette.ink",
  edge_stroke: "$palette.ink",
  edge_glow: "$palette.ink",
  edge_label: "$palette.near",
  edge_label_background: "$palette.paper",
  group_outline: "$palette.grey",
  group_fill: "$palette.grey",
  group_glow: "$palette.grey",
  group_label: "$palette.grey",
  group_label_background: "$palette.paper",
  group_decoration: "$palette.grey",
  annotation_outline: "$palette.grey",
  annotation_fill: "$palette.grey",
  annotation_glow: "$palette.grey",
  annotation_label: "$palette.dim",
  annotation_label_background: "$palette.paper",
  annotation_decoration: "$palette.grey",
  annotation_callout: "$palette.grey",
  annotation_callout_glow: "$palette.grey",
  background: "$palette.ground",
  diff_added: "$palette.green",
  diff_modified: "$palette.blue",
  diff_deleted: "$palette.red"
};
var DARK_ROLES = {
  node_outline: "$palette.white",
  node_fill: "$palette.black",
  node_glow: "$palette.white",
  node_label: "$palette.lavender",
  node_label_background: "$palette.black",
  node_decoration: "$palette.white",
  edge_stroke: "$palette.white",
  edge_glow: "$palette.white",
  edge_label: "$palette.lavender",
  edge_label_background: "$palette.black",
  group_outline: "$palette.steel",
  group_fill: "$palette.steel",
  group_glow: "$palette.steel",
  group_label: "$palette.steel",
  group_label_background: "$palette.black",
  group_decoration: "$palette.steel",
  annotation_outline: "$palette.slate",
  annotation_fill: "$palette.slate",
  annotation_glow: "$palette.slate",
  annotation_label: "$palette.mist",
  annotation_label_background: "$palette.black",
  annotation_decoration: "$palette.slate",
  annotation_callout: "$palette.slate",
  annotation_callout_glow: "$palette.slate",
  background: "$palette.ground",
  diff_added: "$palette.green",
  diff_modified: "$palette.blue",
  diff_deleted: "$palette.red"
};
function glyphNodeComponent() {
  return create(NodeComponentSchema, {
    name: "glyph",
    typography: create(TypographySchema, { color: create(ColorSchema, { value: "$roles.node_label" }) }),
    shape: create(Glyph2DSchema, {
      shapeKind: { case: "standard", value: 2 /* SHAPE_RECT */ },
      cornerRadius: 0,
      stroke: create(StrokeSchema, { paint: { case: "color", value: create(ColorSchema, { value: "$roles.node_outline" }) } }),
      fill: create(FillSchema, { paint: { case: "color", value: create(ColorSchema, { value: "$roles.node_fill" }) } })
    })
  });
}
function glyphEdgeComponent() {
  return create(EdgeComponentSchema, {
    name: "glyph",
    connection: create(Glyph1DSchema, {
      stroke: create(StrokeSchema, { paint: { case: "color", value: create(ColorSchema, { value: "$roles.edge_stroke" }) } })
    }),
    typography: create(TypographySchema, { color: create(ColorSchema, { value: "$roles.edge_label" }) })
  });
}
function glyphGroupComponent() {
  return create(NodeComponentSchema, {
    name: "glyph",
    shape: create(Glyph2DSchema, {
      shapeKind: { case: "standard", value: 2 /* SHAPE_RECT */ },
      cornerRadius: 3,
      stroke: create(StrokeSchema, {
        paint: { case: "color", value: create(ColorSchema, { value: "$roles.group_outline" }) },
        width: 1,
        dashing: { case: "customDasharray", value: "2,3" }
      }),
      fill: create(FillSchema, {
        paint: { case: "color", value: create(ColorSchema, { value: "$roles.group_fill" }) },
        opacity: 0.06
      })
    }),
    typography: create(TypographySchema, { color: create(ColorSchema, { value: "$roles.group_label" }) })
  });
}
function glyphAnnotationComponent() {
  return create(AnnotationComponentSchema, {
    name: "glyph",
    shape: create(Glyph2DSchema, {
      shapeKind: { case: "standard", value: 2 /* SHAPE_RECT */ },
      cornerRadius: 2,
      stroke: create(StrokeSchema, {
        paint: { case: "color", value: create(ColorSchema, { value: "$roles.annotation_outline" }) },
        width: 1
      })
    }),
    typography: create(TypographySchema, {
      color: create(ColorSchema, { value: "$roles.annotation_label" }),
      size: 11
    }),
    callout: create(Glyph1DSchema, {
      stroke: create(StrokeSchema, {
        paint: { case: "color", value: create(ColorSchema, { value: "$roles.annotation_callout" }) },
        width: 1,
        dashing: { case: "customDasharray", value: "2,3" }
      })
    })
  });
}
function blueprintNodeShape(strokeColor, fillColor) {
  return create(Glyph2DSchema, {
    shapeKind: { case: "standard", value: 2 /* SHAPE_RECT */ },
    cornerRadius: 2,
    stroke: create(StrokeSchema, {
      paint: { case: "color", value: create(ColorSchema, { value: strokeColor }) },
      width: 1.2
    }),
    fill: create(FillSchema, {
      paint: { case: "color", value: create(ColorSchema, { value: fillColor }) },
      opacity: 0
    })
  });
}
function blueprintNodeComponent() {
  return create(NodeComponentSchema, {
    name: "glyph",
    shape: blueprintNodeShape("$roles.node_outline", "$roles.node_fill"),
    typography: create(TypographySchema, { color: create(ColorSchema, { value: "$roles.node_label" }) })
  });
}
function blueprintEdgeComponent() {
  return create(EdgeComponentSchema, {
    name: "glyph",
    connection: create(Glyph1DSchema, {
      stroke: create(StrokeSchema, {
        paint: { case: "color", value: create(ColorSchema, { value: "$roles.edge_stroke" }) },
        width: 1.2
      }),
      arrowheads: create(ArrowheadsSchema, {
        start: 1 /* ARROWHEAD_NONE */,
        end: 3 /* ARROWHEAD_FILLED */
      })
    }),
    typography: create(TypographySchema, { color: create(ColorSchema, { value: "$roles.edge_label" }) })
  });
}
function blueprintGroupComponent() {
  return create(NodeComponentSchema, {
    name: "glyph",
    shape: create(Glyph2DSchema, {
      shapeKind: { case: "standard", value: 2 /* SHAPE_RECT */ },
      cornerRadius: 3,
      stroke: create(StrokeSchema, {
        paint: { case: "color", value: create(ColorSchema, { value: "$roles.group_outline" }) },
        width: 1,
        dashing: { case: "customDasharray", value: "2,3" }
      }),
      fill: create(FillSchema, {
        paint: { case: "color", value: create(ColorSchema, { value: "$roles.group_fill" }) },
        opacity: 0.04
      })
    }),
    typography: create(TypographySchema, { color: create(ColorSchema, { value: "$roles.group_label" }) })
  });
}
function darkTheme() {
  return create(ThemeSchema, {
    schemaVersion: 1,
    name: "dark",
    tokens: create(TokensSchema, {
      palette: DARK_PALETTE,
      roles: DARK_ROLES,
      fonts: {
        body: create(FontSpecSchema, {
          family: "-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
        }),
        mono: create(FontSpecSchema, {
          family: "'Noto Sans Mono', ui-monospace, Menlo, Consolas, Liberation Mono, monospace"
        })
      },
      sizes: {
        stroke_thin: 1,
        font_small: 11,
        font_normal: 13,
        font_large: 16
      },
      dashes: {
        dashed: "5,4",
        dotted: "2,3"
      },
      shapePaths: {}
    }),
    defaultNodeComponent: "glyph",
    defaultEdgeComponent: "glyph",
    defaultGroupComponent: "glyph",
    defaultAnnotationComponent: "glyph",
    nodeComponents: [glyphNodeComponent()],
    edgeComponents: [glyphEdgeComponent()],
    groupComponents: [glyphGroupComponent()],
    annotationComponents: [glyphAnnotationComponent()]
  });
}
function lightTheme() {
  const tokens = create(TokensSchema, {
    palette: LIGHT_PALETTE,
    roles: LIGHT_ROLES,
    fonts: {
      body: create(FontSpecSchema, { family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }),
      mono: create(FontSpecSchema, { family: "'Noto Sans Mono', ui-monospace, Menlo, 'Cascadia Code', Consolas, monospace" })
    },
    sizes: {
      stroke_thin: 1,
      font_small: 11,
      font_normal: 13,
      font_large: 16
    },
    dashes: {
      dashed: "5,4",
      dotted: "2,3"
    },
    shapePaths: {}
  });
  return create(ThemeSchema, {
    schemaVersion: 1,
    name: "light",
    tokens,
    defaultNodeComponent: "glyph",
    defaultEdgeComponent: "glyph",
    defaultGroupComponent: "glyph",
    defaultAnnotationComponent: "glyph",
    nodeComponents: [glyphNodeComponent()],
    edgeComponents: [glyphEdgeComponent()],
    groupComponents: [glyphGroupComponent()],
    annotationComponents: [glyphAnnotationComponent()]
  });
}
function blueprintTheme() {
  return create(ThemeSchema, {
    schemaVersion: 1,
    name: "blueprint",
    tokens: create(TokensSchema, {
      palette: BLUEPRINT_PALETTE,
      roles: BLUEPRINT_ROLES,
      fonts: {
        body: create(FontSpecSchema, {
          family: "-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
        }),
        mono: create(FontSpecSchema, {
          family: "'Noto Sans Mono', ui-monospace, Menlo, Consolas, Liberation Mono, monospace"
        })
      },
      sizes: {
        stroke_thin: 1,
        font_small: 11,
        font_normal: 13,
        font_large: 16
      },
      dashes: {
        dashed: "5,4",
        dotted: "2,3"
      },
      shapePaths: {}
    }),
    defaultNodeComponent: "glyph",
    defaultEdgeComponent: "glyph",
    defaultGroupComponent: "glyph",
    defaultAnnotationComponent: "glyph",
    nodeComponents: [blueprintNodeComponent()],
    edgeComponents: [blueprintEdgeComponent()],
    groupComponents: [blueprintGroupComponent()],
    annotationComponents: [glyphAnnotationComponent()]
  });
}
function getBundledTheme(name) {
  if (name === "dark")
    return darkTheme();
  if (name === "blueprint")
    return blueprintTheme();
  return lightTheme();
}
function findBundledTheme(name) {
  if (!BUNDLED_THEME_NAMES.includes(name))
    return null;
  return getBundledTheme(name);
}

// packages/ops/src/themes/resolve_themes.ts
var FALLBACK_BINDING = [["default", "dark"]];
var resolveThemes = (bindings, override, projectRoot) => exports_Effect.gen(function* () {
  const wanted = new Map(Object.keys(bindings).length > 0 ? Object.entries(bindings) : FALLBACK_BINDING);
  if (override !== undefined) {
    const eq = override.indexOf("=");
    if (eq < 0) {
      wanted.set("default", override);
    } else {
      const name = override.slice(0, eq);
      if (name === "") {
        return yield* exports_Effect.fail({ message: `--theme '${override}': expected <name>=<theme> or <theme>` });
      }
      wanted.set(name, override.slice(eq + 1));
    }
  }
  const loaded = new Map;
  for (const [name, ref] of wanted) {
    const bundled = findBundledTheme(ref);
    if (bundled !== null) {
      loaded.set(name, bundled);
      continue;
    }
    const text = yield* exports_Effect.tryPromise({
      try: () => readFile2(resolve(projectRoot, ref), "utf8"),
      catch: (e) => ({ message: e instanceof Error ? e.message : String(e) })
    });
    const theme = yield* loadThemeE(text).pipe(exports_Effect.mapError((e) => ({ message: `theme '${name}' (${ref}): ${e.message}` })));
    loaded.set(name, theme);
  }
  return loaded;
});

// packages/ops/src/render/op.ts
var fail7 = failFor("render");
var renderBody = exports_Effect.fn("render.run")(function* (params, ctx) {
  const diagramPath = resolve2(ctx.projectRoot, params.diagram);
  const diagramText = yield* readText(fail7, "load", diagramPath);
  const diagram = yield* loadDiagramE(diagramText).pipe(exports_Effect.mapError((e) => fail7("load", e)));
  const stylePath = params.style !== undefined ? resolve2(ctx.projectRoot, params.style) : deriveDefaultStylePath(diagramPath);
  const styleExists = params.style !== undefined || (yield* pathExists(stylePath));
  let stylesheet;
  if (styleExists) {
    const styleText = yield* readText(fail7, "load", stylePath);
    stylesheet = yield* loadStylesheetE(styleText).pipe(exports_Effect.mapError((e) => fail7("load", e)));
  }
  const themes = yield* resolveThemes(stylesheet?.themes ?? {}, params.theme, ctx.projectRoot).pipe(exports_Effect.mapError((e) => fail7("load", e)));
  let delta;
  if (params.delta !== undefined) {
    const deltaText = yield* readText(fail7, "load", resolve2(ctx.projectRoot, params.delta));
    delta = yield* loadDeltaE(deltaText).pipe(exports_Effect.mapError((e) => fail7("load", e)));
  }
  const seeded = delta === undefined ? seedComponentBindings(diagram, stylesheet ?? create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION }), themes.get("default")) : stylesheet;
  const detailed = yield* renderPipelineDetailedE(diagram, seeded, themes, delta).pipe(exports_Effect.mapError((e) => fail7(e.stage, new Error(e.detail ?? e.stage))), exports_Effect.provide(exports_Layer.provide(LayoutEngineLive, exports_Layer.provide(ElkAdapterLive, ElkNodeLive))));
  if (detailed.frameMessage !== undefined) {
    ctx.logger.warn(detailed.frameMessage);
  }
  const outPath = resolve2(ctx.projectRoot, params.out ?? deriveOutPath(params.diagram));
  yield* writeText(fail7, "write", outPath, detailed.svg);
  const bytesWritten = Buffer.byteLength(detailed.svg, "utf8");
  return init(new RenderOutput, { svg: detailed.svg, outPath, bytesWritten });
});
var renderEffect = (params, ctx) => renderBody(params, ctx).pipe(exports_Effect.scoped);
var renderOp = effectOp({
  name: "render",
  description: "Render a diagram file to SVG",
  params: renderParamsSchema,
  format: (o) => `wrote ${o.bytesWritten} bytes to ${o.outPath}`,
  run: renderEffect
});

// packages/ops/src/validate/op.ts
import { resolve as resolve3 } from "node:path";

// packages/core/src/validator/validate_response/impl.ts
class ValidateResponse {
  violations;
}
// packages/core/src/validator/violation/impl.ts
var VIOLATION_KIND_ORDER = {
  ["ELEMENT_CYCLE" /* ELEMENT_CYCLE */]: 0,
  ["EDGE_SOURCE_MISSING" /* EDGE_SOURCE_MISSING */]: 1,
  ["EDGE_TARGET_MISSING" /* EDGE_TARGET_MISSING */]: 2,
  ["EDGE_ENDPOINT_NOT_ENTITY" /* EDGE_ENDPOINT_NOT_ENTITY */]: 3,
  ["ELEMENT_PARENT_MISSING" /* ELEMENT_PARENT_MISSING */]: 4,
  ["STYLE_TARGET_IS_BUNDLE" /* STYLE_TARGET_IS_BUNDLE */]: 5,
  ["STYLE_TARGET_MISSING" /* STYLE_TARGET_MISSING */]: 6,
  ["RENDER_MODE_DISSOLVED_ON_ENTITY" /* RENDER_MODE_DISSOLVED_ON_ENTITY */]: 7,
  ["OPEN_DEPTH_TOO_SMALL" /* OPEN_DEPTH_TOO_SMALL */]: 8,
  ["ANNOTATION_ANCHOR_MISSING" /* ANNOTATION_ANCHOR_MISSING */]: 9,
  ["ID_CONTROL_CHARACTER" /* ID_CONTROL_CHARACTER */]: 10
};

class Violation {
  kind;
  location;
  message;
}
// packages/core/src/validator/validator/impl.ts
class ValidatorImpl {
  validate(request3) {
    const graph = request3.diagram.graph;
    const elementsMap = graph !== undefined ? graph.elements : {};
    const edgesMap = graph !== undefined ? graph.edges : {};
    const sortedKeys = (obj) => Object.keys(obj).sort();
    const normParent = (raw) => {
      if (raw === undefined || raw === "") {
        return;
      } else {
        return raw;
      }
    };
    const violations = [];
    const idKinds = [["element", elementsMap], ["edge", edgesMap]];
    for (const [label, ids] of idKinds) {
      for (const id of sortedKeys(ids)) {
        if (hasControlCharacter(id)) {
          violations.push(init(new Violation, {
            kind: "ID_CONTROL_CHARACTER" /* ID_CONTROL_CHARACTER */,
            location: id,
            message: `${label} id ${JSON.stringify(id)} contains a control character, which an SVG attribute cannot carry`
          }));
        }
      }
    }
    const sortedEdgeIds = sortedKeys(edgesMap);
    for (const id of sortedEdgeIds) {
      const edge = edgesMap[id];
      const source = elementsMap[edge.source];
      if (source === undefined) {
        violations.push(init(new Violation, {
          kind: "EDGE_SOURCE_MISSING" /* EDGE_SOURCE_MISSING */,
          location: id,
          message: `edge '${id}' source '${edge.source}' does not reference an existing entity element`
        }));
      } else if (source.role === 2 /* GROUPING */) {
        violations.push(init(new Violation, {
          kind: "EDGE_ENDPOINT_NOT_ENTITY" /* EDGE_ENDPOINT_NOT_ENTITY */,
          location: id,
          message: `edge '${id}' source '${edge.source}' is a grouping element`
        }));
      }
      const target = elementsMap[edge.target];
      if (target === undefined) {
        violations.push(init(new Violation, {
          kind: "EDGE_TARGET_MISSING" /* EDGE_TARGET_MISSING */,
          location: id,
          message: `edge '${id}' target '${edge.target}' does not reference an existing entity element`
        }));
      } else if (target.role === 2 /* GROUPING */) {
        violations.push(init(new Violation, {
          kind: "EDGE_ENDPOINT_NOT_ENTITY" /* EDGE_ENDPOINT_NOT_ENTITY */,
          location: id,
          message: `edge '${id}' target '${edge.target}' is a grouping element`
        }));
      }
    }
    const sortedElementIds = sortedKeys(elementsMap);
    for (const id of sortedElementIds) {
      const element = elementsMap[id];
      const p = normParent(element.parent);
      if (p !== undefined && elementsMap[p] === undefined) {
        violations.push(init(new Violation, {
          kind: "ELEMENT_PARENT_MISSING" /* ELEMENT_PARENT_MISSING */,
          location: id,
          message: `element '${id}' parent '${p}' does not reference an existing element`
        }));
      } else {}
    }
    const colors2 = new Map;
    for (const id of sortedElementIds) {
      colors2.set(id, "white");
    }
    const dfs = (id, stack) => {
      colors2.set(id, "gray");
      stack.push(id);
      const element = elementsMap[id];
      const parentId = normParent(element.parent);
      if (parentId !== undefined && elementsMap[parentId] !== undefined) {
        const parentColor = colors2.get(parentId);
        if (parentColor === "gray") {
          const cycleStart = stack.indexOf(parentId);
          const cyclePath = stack.slice(cycleStart);
          cyclePath.push(parentId);
          const location = cyclePath.join(", ");
          violations.push(init(new Violation, {
            kind: "ELEMENT_CYCLE" /* ELEMENT_CYCLE */,
            location,
            message: `element cycle detected: ${location}`
          }));
        } else if (parentColor === "white") {
          dfs(parentId, stack);
        } else {}
      } else {}
      stack.pop();
      colors2.set(id, "black");
    };
    for (const id of sortedElementIds) {
      if (colors2.get(id) === "white") {
        dfs(id, []);
      } else {}
    }
    const stylesheet = request3.stylesheet;
    if (stylesheet !== undefined) {
      const checkStyleTargets = (entries, targets, kindLabel) => {
        for (const key of sortedKeys(entries)) {
          if (targets[key] === undefined) {
            violations.push(init(new Violation, {
              kind: "STYLE_TARGET_MISSING" /* STYLE_TARGET_MISSING */,
              location: key,
              message: `stylesheet styles ${kindLabel} '${key}', which the graph does not define`
            }));
          }
        }
      };
      checkStyleTargets(stylesheet.elements, elementsMap, "element");
      const authoredEdgeStyles = {};
      for (const key of sortedKeys(stylesheet.edges)) {
        if (key.startsWith("bundle:") && edgesMap[key] === undefined) {
          violations.push(init(new Violation, {
            kind: "STYLE_TARGET_IS_BUNDLE" /* STYLE_TARGET_IS_BUNDLE */,
            location: key,
            message: `stylesheet styles derived bundle '${key}', which cannot be styled`
          }));
        } else {
          authoredEdgeStyles[key] = stylesheet.edges[key];
        }
      }
      checkStyleTargets(authoredEdgeStyles, edgesMap, "edge");
      for (const key of sortedKeys(stylesheet.elements)) {
        const entry = stylesheet.elements[key];
        const element = elementsMap[key];
        if (entry !== undefined && element !== undefined && entry.renderMode === 2 /* DISSOLVED */ && element.role !== 2 /* GROUPING */) {
          violations.push(init(new Violation, {
            kind: "RENDER_MODE_DISSOLVED_ON_ENTITY" /* RENDER_MODE_DISSOLVED_ON_ENTITY */,
            location: key,
            message: `element '${key}' has dissolved render mode but is not grouping`
          }));
        }
      }
      if (stylesheet.openDepth !== undefined && stylesheet.openDepth < 1) {
        violations.push(init(new Violation, {
          kind: "OPEN_DEPTH_TOO_SMALL" /* OPEN_DEPTH_TOO_SMALL */,
          location: "openDepth",
          message: `stylesheet openDepth must be at least 1`
        }));
      }
      for (const key of sortedKeys(stylesheet.annotations)) {
        const anchor = stylesheet.annotations[key].anchor;
        if (anchor === undefined) {
          continue;
        }
        const targets = anchor.refKind === 1 /* ELEMENT */ ? elementsMap : anchor.refKind === 2 /* EDGE */ ? edgesMap : undefined;
        if (targets === undefined || targets[anchor.refId] === undefined) {
          violations.push(init(new Violation, {
            kind: "ANNOTATION_ANCHOR_MISSING" /* ANNOTATION_ANCHOR_MISSING */,
            location: key,
            message: `annotation '${key}' anchors to '${anchor.refId}', which the graph does not define`
          }));
        }
      }
    }
    violations.sort((a, b) => {
      const kindDiff = VIOLATION_KIND_ORDER[a.kind] - VIOLATION_KIND_ORDER[b.kind];
      if (kindDiff !== 0) {
        return kindDiff;
      } else {
        return a.location < b.location ? -1 : a.location > b.location ? 1 : 0;
      }
    });
    return Ok(init(new ValidateResponse, { violations }));
  }
}
// packages/core/src/validator/validate_request/impl.ts
class ValidateRequest {
  diagram;
  stylesheet;
}
// packages/ops/src/validate/validate_params.ts
var validateParamsSchema = exports_external.object({
  diagram: exports_external.string().describe("Path to the .arch diagram file to validate."),
  style: exports_external.string().optional().describe("Path to a .style stylesheet; uses the diagram default if omitted."),
  theme: exports_external.string().optional().describe("Bundled theme name (light, dark, blueprint) or path to a .theme.json file; uses the bundled dark theme if omitted.")
});

// packages/ops/src/validate/validate_output.ts
class ValidateOutput {
  violations;
  passed;
  stagesRun;
}

// packages/ops/src/validate/op.ts
var fail8 = failFor("validate");
var validateOp = effectOp({
  name: "validate",
  description: "Validate a diagram file for structural correctness",
  params: validateParamsSchema,
  format: (o) => o.passed ? "diagram is valid" : `${o.violations.length} violation(s) found`,
  exitCode: (o) => o.passed ? 0 : 1,
  run: exports_Effect.fn("validate.run")(function* (params, ctx) {
    const stagesRun = [];
    const diagramText = yield* readText(fail8, "load", resolve3(ctx.projectRoot, params.diagram));
    const diagram = yield* loadDiagramE(diagramText).pipe(exports_Effect.mapError((e) => fail8("load", e)));
    stagesRun.push("load");
    const stylePath = params.style !== undefined ? resolve3(ctx.projectRoot, params.style) : deriveDefaultStylePath(resolve3(ctx.projectRoot, params.diagram));
    let styleExists = params.style !== undefined;
    if (!styleExists) {
      styleExists = yield* pathExists(stylePath);
    }
    let stylesheet;
    if (styleExists) {
      const styleText = yield* readText(fail8, "load", stylePath);
      stylesheet = yield* loadStylesheetE(styleText).pipe(exports_Effect.mapError((e) => fail8("load", e)));
    }
    const validated = yield* fromResult3(fail8, "validate", new ValidatorImpl().validate(init(new ValidateRequest, { diagram, stylesheet })));
    stagesRun.push("validate");
    const themes = yield* resolveThemes(stylesheet?.themes ?? {}, params.theme, ctx.projectRoot).pipe(exports_Effect.mapError((e) => fail8("load", e)));
    const seeded = seedComponentBindings(diagram, stylesheet ?? create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION }), themes.get("default"));
    yield* fromResult3(fail8, (e) => e.stage, resolvePipeline(diagram, seeded, themes));
    stagesRun.push("resolve");
    const violations = validated.violations;
    const passed = violations.length === 0;
    return init(new ValidateOutput, { violations, passed, stagesRun });
  })
});

// packages/ops/src/format/op.ts
import { resolve as resolve4 } from "node:path";

// packages/ops/src/format/format_params.ts
var formatParamsSchema = exports_external.object({
  file: exports_external.string().describe("Path to the file to format (.diag.json, .style.json, or .theme.json).")
});

// packages/ops/src/format/format_output.ts
class FormatOutput {
  json;
}

// packages/ops/src/format/op.ts
var fail9 = failFor("format");
var formatOp = effectOp({
  name: "format",
  description: "Pretty-print a diagram, stylesheet, or theme file as canonical JSON",
  params: formatParamsSchema,
  format: (o) => o.json,
  exitCode: (_o) => 0,
  run: exports_Effect.fn("format.run")(function* (params, ctx) {
    const absPath = resolve4(ctx.projectRoot, params.file);
    const text = yield* readText(fail9, "dispatch", absPath);
    let json;
    if (params.file.endsWith(".diag.json")) {
      const diagram = yield* loadDiagramE(text).pipe(exports_Effect.mapError((e) => fail9("parse", e)));
      json = toJson3(DiagramSchema, diagram);
    } else if (params.file.endsWith(".style.json")) {
      const stylesheet = yield* loadStylesheetE(text).pipe(exports_Effect.mapError((e) => fail9("parse", e)));
      json = toJson3(StylesheetSchema, stylesheet);
    } else if (params.file.endsWith(".theme.json")) {
      const theme = yield* loadThemeE(text).pipe(exports_Effect.mapError((e) => fail9("parse", e)));
      json = toJson3(ThemeSchema, theme);
    } else {
      return yield* exports_Effect.fail(fail9("dispatch", new Error(`unrecognised extension: ${params.file}`)));
    }
    return init(new FormatOutput, { json });
  })
});

// packages/ops/src/init/op.ts
import { resolve as resolve5 } from "node:path";

// packages/ops/src/init/init_params.ts
var rawInitParamsSchema = exports_external.object({
  name: exports_external.string().default("diagram")
});
var initParamsSchema = rawInitParamsSchema;

// packages/ops/src/init/init_output.ts
class InitOutput {
  path;
}

// packages/ops/src/init/op.ts
var fail10 = failFor("init");
var initOp = effectOp({
  name: "init",
  description: "Scaffold a new diagram file",
  params: initParamsSchema,
  format: (o) => `wrote ${o.path}`,
  exitCode: () => 0,
  run: exports_Effect.fn("init.run")(function* (params, ctx) {
    const path = resolve5(ctx.projectRoot, `${params.name}.diag.json`);
    const exists = yield* pathExists(path);
    if (exists) {
      return yield* exports_Effect.fail(fail10("exists"));
    }
    const en = (source) => [create(LocalizationSchema, { locale: "en", source })];
    const msg = create(DiagramSchema, {
      schemaVersion: CONTENT_SCHEMA_VERSION,
      id: params.name,
      title: en(params.name),
      graph: create(GraphSchema, {
        elements: {
          first: create(ElementSchema, { label: en("first") }),
          second: create(ElementSchema, { label: en("second") })
        },
        edges: {
          first__second: create(EdgeSchema, { source: "first", target: "second" })
        }
      }),
      metadata: { generator: "archeglyph init", canonicalLocale: "en" }
    });
    const json = toJson3(DiagramSchema, msg);
    yield* writeText(fail10, "write", path, json);
    return init(new InitOutput, { path });
  })
});

// packages/ops/src/bind/op.ts
import { resolve as resolve6 } from "node:path";

// packages/ops/src/bind/bind_params.ts
var rawBindParamsSchema = exports_external.object({
  diagram: exports_external.string(),
  style: exports_external.string().optional(),
  where: exports_external.string(),
  elementType: exports_external.enum(["node", "edge", "group"]).default("node"),
  component: exports_external.string()
});
var bindParamsSchema = rawBindParamsSchema;

// packages/ops/src/bind/bind_output.ts
class BindOutput {
  matched;
  path;
  component;
}

// packages/ops/src/bind/predicate.ts
function parsePredicate(expr) {
  const parts2 = expr.split("&&").map((s) => s.trim());
  const predicates = parts2.map(parseClause);
  return (a0) => predicates.every((p) => p(a0));
}
function parseClause(clause) {
  const tagEq = /^tags\.(\w+)\s*==\s*'([^']*)'$/.exec(clause);
  if (tagEq !== null) {
    const key = tagEq[1];
    const val = tagEq[2];
    return (a0) => a0.tags[key] === val;
  }
  const parentEq = /^parent_group\s*==\s*'([^']*)'$/.exec(clause);
  if (parentEq !== null) {
    const val = parentEq[1];
    return (a0) => a0.parent_group === val;
  }
  const idSw = /^id\s+startsWith\s+'([^']*)'$/.exec(clause);
  if (idSw !== null) {
    const prefix = idSw[1];
    return (a0) => a0.id.startsWith(prefix);
  }
  throw new Error(`parsePredicate: unrecognised clause: ${clause}`);
}

// packages/ops/src/bind/op.ts
var fail11 = failFor("bind");
var bindOp = effectOp({
  name: "bind",
  description: "Bind a theme component to matching diagram elements in a stylesheet",
  params: bindParamsSchema,
  format: (o) => `${o.matched} element(s) bound to '${o.component}' in ${o.path}`,
  exitCode: () => 0,
  run: exports_Effect.fn("bind.run")(function* (params, ctx) {
    const diagramPath = resolve6(ctx.projectRoot, params.diagram);
    const diagramText = yield* readText(fail11, "load_diagram", diagramPath);
    const diagram = yield* loadDiagramE(diagramText).pipe(exports_Effect.mapError((e) => fail11("load_diagram", e)));
    const stylePath = params.style !== undefined ? resolve6(ctx.projectRoot, params.style) : deriveDefaultStylePath(diagramPath);
    const styleExists = yield* pathExists(stylePath);
    let stylesheet;
    if (styleExists) {
      const styleText = yield* readText(fail11, "load_style", stylePath);
      stylesheet = yield* loadStylesheetE(styleText).pipe(exports_Effect.mapError((e) => fail11("load_style", e)));
    } else {
      stylesheet = create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION });
    }
    const predicate = yield* exports_Effect.try({
      try: () => parsePredicate(params.where),
      catch: (err) => fail11("parse_predicate", err)
    });
    const graph = diagram.graph;
    let matched = 0;
    const elements = graph?.elements ?? {};
    const children = childrenIndex(elements);
    if (params.elementType === "node") {
      for (const [id, element] of Object.entries(elements)) {
        if (!isGroupLike(elements, children, id) && predicate({ id, tags: element.tags, parent_group: element.parent })) {
          const entry = stylesheet.elements[id] ?? create(ElementStyleEntrySchema, {});
          entry.component = params.component;
          stylesheet.elements[id] = entry;
          matched++;
        }
      }
    } else if (params.elementType === "edge") {
      for (const [id, edge] of Object.entries(graph?.edges ?? {})) {
        if (predicate({ id, tags: edge.tags, parent_group: undefined })) {
          const entry = stylesheet.edges[id] ?? create(EdgeStyleEntrySchema, {});
          entry.component = params.component;
          stylesheet.edges[id] = entry;
          matched++;
        }
      }
    } else {
      for (const [id, element] of Object.entries(elements)) {
        if (isGroupLike(elements, children, id) && predicate({ id, tags: element.tags, parent_group: element.parent })) {
          const entry = stylesheet.elements[id] ?? create(ElementStyleEntrySchema, {});
          entry.boxComponent = params.component;
          stylesheet.elements[id] = entry;
          matched++;
        }
      }
    }
    yield* writeText(fail11, "write", stylePath, toJson3(StylesheetSchema, stylesheet));
    return init(new BindOutput, { matched, path: stylePath, component: params.component });
  })
});

// packages/ops/src/watch/op.ts
import { watch } from "node:fs";
import { resolve as resolve7 } from "node:path";

// packages/ops/src/watch/watch_params.ts
var watchParamsSchema = exports_external.object({
  diagram: exports_external.string().describe("Path to the .arch diagram file to watch and re-render on changes."),
  style: exports_external.string().optional().describe("Path to a .style stylesheet; uses the diagram default if omitted."),
  theme: exports_external.string().optional().describe("Path to a .theme.json file; uses the bundled light theme if omitted."),
  out: exports_external.string().optional().describe("Output SVG path; defaults to the diagram path with a .svg extension.")
});

// packages/ops/src/watch/watch_output.ts
class WatchOutput {
  cyclesCompleted;
  path;
}

// packages/ops/src/watch/op.ts
var fail12 = failFor("watch");
var watchOp = effectOp({
  name: "watch",
  description: "Watch a diagram file and re-render on changes",
  params: watchParamsSchema,
  format: (o) => `watched ${o.path} — ${o.cyclesCompleted} render(s) completed`,
  exitCode: () => 0,
  run: exports_Effect.fn("watch.run")(function* (params, ctx) {
    const renderParams = init(new RenderParams, {
      diagram: params.diagram,
      style: params.style,
      theme: params.theme,
      out: params.out
    });
    yield* renderEffect(renderParams, ctx).pipe(exports_Effect.mapError((e) => fail12("initial_render", e)));
    let cyclesCompleted = 1;
    const watchPaths = [resolve7(ctx.projectRoot, params.diagram)];
    if (params.style !== undefined)
      watchPaths.push(resolve7(ctx.projectRoot, params.style));
    if (params.theme !== undefined)
      watchPaths.push(resolve7(ctx.projectRoot, params.theme));
    return yield* exports_Effect.callback((resume) => {
      const watchers = [];
      let debounceTimer;
      const cleanup = () => {
        if (debounceTimer !== undefined)
          clearTimeout(debounceTimer);
        for (const watcher of watchers)
          watcher.close();
        resume(exports_Effect.succeed(init(new WatchOutput, { cyclesCompleted, path: params.diagram })));
      };
      const onSettle = () => exports_Effect.runPromiseExit(renderEffect(renderParams, ctx)).then((exit3) => {
        if (exports_Exit.isFailure(exit3))
          ctx.logger.error(describeError(exports_Cause.squash(exit3.cause)));
        else
          cyclesCompleted += 1;
      });
      const onEvent = () => {
        if (debounceTimer !== undefined)
          clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          debounceTimer = undefined;
          onSettle();
        }, 100);
      };
      process.once("SIGINT", cleanup);
      try {
        for (const p of watchPaths) {
          watchers.push(watch(p, onEvent));
        }
      } catch (err) {
        process.off("SIGINT", cleanup);
        for (const watcher of watchers)
          watcher.close();
        resume(exports_Effect.fail(fail12("setup_watch", err)));
        return;
      }
      return exports_Effect.sync(() => {
        process.off("SIGINT", cleanup);
        if (debounceTimer !== undefined)
          clearTimeout(debounceTimer);
        for (const watcher of watchers)
          watcher.close();
      });
    });
  })
});

// packages/ops/src/diff/op.ts
import { relative, resolve as resolve8 } from "node:path";

// packages/core/src/diff/diff.ts
function diff(base, target, options) {
  const baseElements = base.graph !== undefined ? base.graph.elements : {};
  const targetElements = target.graph !== undefined ? target.graph.elements : {};
  const baseEdges = base.graph !== undefined ? base.graph.edges : {};
  const targetEdges = target.graph !== undefined ? target.graph.edges : {};
  const includeUnchanged = options !== undefined && options.includeUnchanged === true;
  const elementDeltas = [];
  const elementIds = Array.from(new Set([...Object.keys(baseElements), ...Object.keys(targetElements)])).sort();
  for (const elementId of elementIds) {
    const before = baseElements[elementId];
    const after = targetElements[elementId];
    if (before === undefined && after !== undefined) {
      elementDeltas.push(create(ElementDeltaSchema, {
        elementId,
        changeType: 2 /* ADDED */,
        after
      }));
    } else if (before !== undefined && after === undefined) {
      elementDeltas.push(create(ElementDeltaSchema, {
        elementId,
        changeType: 3 /* DELETED */,
        before
      }));
    } else if (before !== undefined && after !== undefined && !equals3(ElementSchema, before, after)) {
      elementDeltas.push(create(ElementDeltaSchema, {
        elementId,
        changeType: 4 /* MODIFIED */,
        before,
        after
      }));
    } else if (includeUnchanged && before !== undefined && after !== undefined) {
      elementDeltas.push(create(ElementDeltaSchema, {
        elementId,
        changeType: 1 /* UNCHANGED */,
        before,
        after
      }));
    }
  }
  const edgeDeltas = [];
  const edgeIds = Array.from(new Set([...Object.keys(baseEdges), ...Object.keys(targetEdges)])).sort();
  for (const edgeId of edgeIds) {
    const before = baseEdges[edgeId];
    const after = targetEdges[edgeId];
    if (before === undefined && after !== undefined) {
      edgeDeltas.push(create(EdgeDeltaSchema, {
        edgeId,
        changeType: 2 /* ADDED */,
        after
      }));
    } else if (before !== undefined && after === undefined) {
      edgeDeltas.push(create(EdgeDeltaSchema, {
        edgeId,
        changeType: 3 /* DELETED */,
        before
      }));
    } else if (before !== undefined && after !== undefined && !equals3(EdgeSchema, before, after)) {
      edgeDeltas.push(create(EdgeDeltaSchema, {
        edgeId,
        changeType: 4 /* MODIFIED */,
        before,
        after
      }));
    } else if (includeUnchanged && before !== undefined && after !== undefined) {
      edgeDeltas.push(create(EdgeDeltaSchema, {
        edgeId,
        changeType: 1 /* UNCHANGED */,
        before,
        after
      }));
    }
  }
  return create(DeltaSchema, {
    schemaVersion: CONTENT_SCHEMA_VERSION,
    baseRef: base.id,
    targetRef: target.id,
    edgeDeltas,
    elementDeltas
  });
}
// packages/ops/src/diff/diff_params.ts
var diffParamsSchema = exports_external.object({
  base: exports_external.string().describe("Path to the diagram file to compare FROM."),
  target: exports_external.string().describe("Path to the diagram file to compare TO."),
  out: exports_external.string().optional().describe("Path to write the Delta JSON to; prints the summary only if omitted."),
  includeUnchanged: exports_external.boolean().optional().describe("Emit an UNCHANGED entry for every element that did not change, rather than omitting it.")
});

// packages/ops/src/diff/diff_output.ts
class DiffCounts {
  added;
  deleted;
  modified;
}

class DiffOutput {
  baseRef;
  targetRef;
  elements;
  edges;
  changed;
  outPath;
}

// packages/ops/src/diff/op.ts
var fail13 = failFor("diff");
function countBy(entries) {
  const of = (want) => entries.filter((entry) => entry.changeType === want).length;
  return init(new DiffCounts, {
    added: of(2 /* ADDED */),
    deleted: of(3 /* DELETED */),
    modified: of(4 /* MODIFIED */)
  });
}
function line(label, counts) {
  const total = counts.added + counts.deleted + counts.modified;
  return total === 0 ? undefined : `${label}: +${counts.added} -${counts.deleted} ~${counts.modified}`;
}
var read = (path, ctx) => exports_Effect.gen(function* () {
  const text = yield* readText(fail13, "load", resolve8(ctx.projectRoot, path));
  return yield* loadDiagramE(text).pipe(exports_Effect.mapError((e) => fail13("load", e)));
});
var diffOp = effectOp({
  name: "diff",
  description: "Compare two diagram files and emit the change set between them",
  params: diffParamsSchema,
  format: (o) => {
    if (!o.changed) {
      return `no changes between ${o.baseRef} and ${o.targetRef}`;
    }
    const parts2 = [line("elements", o.elements), line("edges", o.edges)].filter((part) => part !== undefined);
    const written = o.outPath === undefined ? "" : `
wrote ${o.outPath}`;
    return `${o.baseRef} -> ${o.targetRef}
${parts2.join(`
`)}${written}`;
  },
  exitCode: () => 0,
  run: exports_Effect.fn("diff.run")(function* (params, ctx) {
    const base = yield* read(params.base, ctx);
    const target = yield* read(params.target, ctx);
    const delta = diff(base, target, { includeUnchanged: params.includeUnchanged === true });
    delta.baseRef = params.base;
    delta.targetRef = params.target;
    let outPath;
    if (params.out !== undefined) {
      const absolute = resolve8(ctx.projectRoot, params.out);
      yield* writeText(fail13, "write", absolute, `${toJson3(DeltaSchema, delta)}
`);
      const nearby = relative(ctx.projectRoot, absolute);
      outPath = nearby.startsWith("..") ? absolute : nearby;
    }
    const elements = countBy(delta.elementDeltas);
    const edges = countBy(delta.edgeDeltas);
    const changed = [elements, edges].some((counts) => counts.added + counts.deleted + counts.modified > 0);
    return init(new DiffOutput, {
      baseRef: delta.baseRef,
      targetRef: delta.targetRef,
      elements,
      edges,
      changed,
      outPath
    });
  })
});

// packages/ops/src/open/op.ts
import { resolve as resolve9 } from "node:path";

// packages/core/src/resolver/focus/impl.ts
function openSet(elements, picks, depth) {
  const children = childrenIndex(elements);
  const open = new Set;
  const openBelow = (id, level) => {
    const inside = children.get(id);
    if (level >= depth || inside === undefined) {
      return;
    }
    open.add(id);
    for (const child of inside) {
      openBelow(child, level + 1);
    }
  };
  for (const pick2 of picks) {
    if (elements[pick2] === undefined) {
      continue;
    }
    const seen2 = new Set([pick2]);
    let above = elements[pick2].parent;
    while (above !== undefined && above !== "" && !seen2.has(above)) {
      seen2.add(above);
      open.add(above);
      above = elements[above]?.parent;
    }
    openBelow(pick2, 0);
  }
  return open;
}
function hiddenOutside(elements, filtered, picks, hops) {
  const visible = new Map;
  for (const node of Object.values(filtered.nodes)) {
    visible.set(node.id, node.parentGroup);
  }
  for (const group of Object.values(filtered.groups)) {
    visible.set(group.id, group.parentGroup);
  }
  const pickSet = new Set(picks);
  const insidePick = (id) => {
    const seen2 = new Set;
    for (let at = id;at !== undefined && at !== "" && !seen2.has(at); at = elements[at]?.parent) {
      if (pickSet.has(at)) {
        return true;
      }
      seen2.add(at);
    }
    return false;
  };
  const touching = new Map;
  const link = (from, to) => {
    const set2 = touching.get(from);
    if (set2 === undefined) {
      touching.set(from, new Set([to]));
    } else {
      set2.add(to);
    }
  };
  for (const edge of Object.values(filtered.edges)) {
    if (edge.source !== edge.target) {
      link(edge.source, edge.target);
      link(edge.target, edge.source);
    }
  }
  let ring = [...visible.keys()].filter(insidePick).sort();
  const reached = new Set(ring);
  for (let hop = 0;hop < hops; hop++) {
    const next = [];
    for (const id of ring) {
      for (const other of [...touching.get(id) ?? []].sort()) {
        if (!reached.has(other)) {
          reached.add(other);
          next.push(other);
        }
      }
    }
    ring = next;
  }
  const kept = new Set(reached);
  for (const id of reached) {
    for (let above = visible.get(id);above !== undefined && !kept.has(above); above = visible.get(above)) {
      kept.add(above);
    }
  }
  const topOfHidden = (id) => {
    const above = visible.get(id);
    return !kept.has(id) && (above === undefined || kept.has(above));
  };
  return [...visible.keys()].filter(topOfHidden).sort();
}
// packages/ops/src/open/open_output.ts
class OpenOutput {
  opened;
  picks;
  hidden;
  depth;
  path;
}

// packages/ops/src/open/open_params.ts
var rawOpenParamsSchema = exports_external.object({
  diagram: exports_external.string().describe("The diagram to choose a view of"),
  style: exports_external.string().optional().describe("The stylesheet to write; default: the one beside the diagram"),
  id: exports_external.array(exports_external.string()).min(1).describe("An element to look at; repeat the flag to pick several"),
  depth: exports_external.number().int().min(0).default(1).describe("How many levels of each pick to open: 0 leaves it one closed block, 1 opens it with its contents as blocks, 2 opens those too"),
  hops: exports_external.number().int().min(0).optional().describe("Show only the picks and what is within this many edges of them, as drawn; 0 is the picks alone. Default: show everything"),
  kind: exports_external.array(exports_external.string()).optional().describe("Draw only edges of this kind; repeat the flag for several. Other edges are left out, and --hops follows only these. Default: every kind")
});
var openParamsSchema = rawOpenParamsSchema;

// packages/ops/src/open/op.ts
var fail14 = failFor("open");
var openOp = effectOp({
  name: "open",
  description: "Choose a view of a diagram: open the elements you name, to a depth, and leave the rest as closed blocks",
  params: openParamsSchema,
  format: (o) => `${o.opened} element(s) opened for ${o.picks} pick(s) at depth ${o.depth}` + `${o.hidden > 0 ? `, ${o.hidden} hidden` : ""} in ${o.path}`,
  exitCode: () => 0,
  run: exports_Effect.fn("open.run")(function* (params, ctx) {
    const diagramPath = resolve9(ctx.projectRoot, params.diagram);
    const diagramText = yield* readText(fail14, "load_diagram", diagramPath);
    const diagramResult = yield* loadDiagramE(diagramText).pipe(exports_Effect.mapError((e) => fail14("load_diagram", e)));
    const elements = diagramResult.graph?.elements ?? {};
    const unknown = params.id.filter((id) => elements[id] === undefined);
    if (unknown.length > 0) {
      return yield* exports_Effect.fail(fail14("unknown_id", new Error(`no such element: ${unknown.map((id) => `'${id}'`).join(", ")}`)));
    }
    const stylePath = params.style !== undefined ? resolve9(ctx.projectRoot, params.style) : deriveDefaultStylePath(diagramPath);
    const styleExists = yield* pathExists(stylePath);
    let stylesheet = create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION });
    if (styleExists) {
      const styleText = yield* readText(fail14, "load_style", stylePath);
      stylesheet = yield* loadStylesheetE(styleText).pipe(exports_Effect.mapError((e) => fail14("load_style", e)));
    }
    for (const entry of Object.values(stylesheet.elements)) {
      entry.visibility = undefined;
      if (entry.renderMode !== 2 /* DISSOLVED */) {
        entry.renderMode = undefined;
      }
    }
    stylesheet.openDepth = 1;
    stylesheet.shownEdgeKinds = params.kind ?? [];
    const open = [...openSet(elements, params.id, params.depth)].filter((id) => stylesheet.elements[id]?.renderMode !== 2 /* DISSOLVED */);
    for (const id of open) {
      const entry = stylesheet.elements[id] ?? create(ElementStyleEntrySchema, {});
      entry.renderMode = 1 /* OPEN */;
      stylesheet.elements[id] = entry;
    }
    let hidden = [];
    if (params.hops !== undefined) {
      const drawn = new VisibilityFilterImpl().filter(init(new FilterRequest, {
        diagram: diagramResult,
        stylesheet
      }));
      const drawnView = yield* fromResult3(fail14, "resolve", drawn);
      hidden = hiddenOutside(elements, drawnView, params.id, params.hops);
      for (const id of hidden) {
        const entry = stylesheet.elements[id] ?? create(ElementStyleEntrySchema, {});
        entry.visibility = 1 /* HIDDEN */;
        stylesheet.elements[id] = entry;
      }
    }
    yield* writeText(fail14, "write", stylePath, toJson3(StylesheetSchema, stylesheet));
    return init(new OpenOutput, { opened: open.length, picks: params.id.length, depth: params.depth, hidden: hidden.length, path: stylePath });
  })
});

// packages/ops/src/mermaid/op.ts
import { resolve as resolve10 } from "node:path";

// packages/core/src/mermaid/mermaid_text.ts
var MERMAID_WARN_EDGES = 500;
var MERMAID_WARN_CHARS = 50000;
function escapeLabel(text) {
  return text.replaceAll("#", "#35;").replaceAll('"', "#quot;").replaceAll("<", "#lt;").replaceAll(">", "#gt;").replaceAll("&", "#amp;").replaceAll("`", "#96;").replace(/\r\n|[\n\r\u2028\u2029]/g, " ");
}
function labelOf(label, fallback) {
  const first = label[0];
  return first === undefined ? fallback : first.source;
}
// packages/core/src/mermaid/to_mermaid.ts
function isOpen(group) {
  return group.viewRole === "box";
}
function nonEmpty(text) {
  return text === "" ? " " : text;
}
function byDefaultOrder(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function toMermaid(diagram, direction) {
  const ids = [...Object.keys(diagram.nodes), ...Object.keys(diagram.groups)].sort();
  const opaque = new Map;
  ids.forEach((id, k) => opaque.set(id, `n${k}`));
  const edges = Object.values(diagram.edges);
  for (const e of edges) {
    for (const end of [e.source, e.target]) {
      if (!opaque.has(end)) {
        return Err(`edge '${e.id}' has an endpoint '${end}' that is not in the diagram`);
      }
    }
  }
  const children = new Map;
  const roots = [];
  const place = (id, parent) => {
    if (parent === undefined || parent === "" || !diagram.groups[parent]) {
      roots.push(id);
      return;
    }
    const list = children.get(parent);
    if (list === undefined)
      children.set(parent, [id]);
    else
      list.push(id);
  };
  for (const n of Object.values(diagram.nodes))
    place(n.id, n.parentGroup);
  for (const g of Object.values(diagram.groups))
    place(g.id, g.parentGroup);
  const lines = [`flowchart ${direction}`];
  const emit = (id, depth) => {
    const pad = "  ".repeat(depth);
    const name = opaque.get(id);
    const group = diagram.groups[id];
    if (group === undefined) {
      const text = nonEmpty(escapeLabel(labelOf(diagram.nodes[id].label, id)));
      lines.push(`${pad}${name}["${text}"]`);
    } else if (isOpen(group)) {
      lines.push(`${pad}subgraph ${name}["${nonEmpty(escapeLabel(labelOf(group.label, id)))}"]`);
      for (const child of (children.get(id) ?? []).sort(byDefaultOrder))
        emit(child, depth + 1);
      lines.push(`${pad}end`);
    } else {
      const base = nonEmpty(escapeLabel(labelOf(group.label, id)));
      const text = group.hiddenDescendantCount > 0 ? `${base} (+${group.hiddenDescendantCount})` : base;
      lines.push(`${pad}${name}[["${text}"]]`);
    }
  };
  for (const id of roots.sort(byDefaultOrder))
    emit(id, 1);
  const ordered = edges.sort((a, b) => a.ordinal !== b.ordinal ? a.ordinal - b.ordinal : byDefaultOrder(a.id, b.id));
  for (const e of ordered) {
    const text = labelOf(e.label, "");
    const arrow = text === "" ? "-->" : `-->|"${escapeLabel(text)}"|`;
    lines.push(`  ${opaque.get(e.source)} ${arrow} ${opaque.get(e.target)}`);
  }
  return Ok(lines.join(`
`) + `
`);
}
// packages/ops/src/mermaid/mermaid_output.ts
class MermaidOutput {
  outPath;
  bytesWritten;
  nodes;
  edges;
}

// packages/ops/src/mermaid/mermaid_params.ts
var rawMermaidParamsSchema = exports_external.object({
  diagram: exports_external.string().describe("The diagram to convert"),
  style: exports_external.string().optional().describe("The stylesheet choosing the view; default: the one beside the diagram, if any"),
  direction: exports_external.enum(["TB", "BT", "LR", "RL"]).optional().describe("Flow direction of the flowchart; default LR"),
  fence: exports_external.boolean().optional().describe("Wrap the output in a ```mermaid code fence and write a .md file"),
  out: exports_external.string().optional().describe("Where to write the text; default: beside the diagram, as .mmd (.md with --fence)")
});
var mermaidParamsSchema = rawMermaidParamsSchema;

// packages/ops/src/mermaid/op.ts
var fail15 = failFor("mermaid");
var mermaidOp = effectOp({
  name: "mermaid",
  description: "Convert a diagram, as the stylesheet views it, to Mermaid flowchart text",
  params: mermaidParamsSchema,
  format: (o) => `wrote ${o.bytesWritten} bytes (${o.nodes} node(s), ${o.edges} edge(s)) to ${o.outPath}`,
  run: exports_Effect.fn("mermaid.run")(function* (params, ctx) {
    const diagramPath = resolve10(ctx.projectRoot, params.diagram);
    const diagramText = yield* readText(fail15, "load", diagramPath);
    const diagram = yield* loadDiagramE(diagramText).pipe(exports_Effect.mapError((e) => fail15("load", e)));
    const stylePath = params.style !== undefined ? resolve10(ctx.projectRoot, params.style) : deriveDefaultStylePath(diagramPath);
    const styleExists = params.style !== undefined || (yield* pathExists(stylePath));
    let stylesheet;
    if (styleExists) {
      const styleText = yield* readText(fail15, "load", stylePath);
      stylesheet = yield* loadStylesheetE(styleText).pipe(exports_Effect.mapError((e) => fail15("load", e)));
    }
    const filtered = yield* fromResult3(fail15, "filter", new VisibilityFilterImpl().filter(init(new FilterRequest, { diagram, stylesheet })));
    const text = yield* fromResult3(fail15, "convert", toMermaid(filtered, params.direction ?? "LR"));
    const nodes = Object.keys(filtered.nodes).length + Object.keys(filtered.groups).length;
    const edges = Object.keys(filtered.edges).length;
    if (edges > MERMAID_WARN_EDGES) {
      ctx.logger.warn(`${edges} edges is more than Mermaid draws legibly (over ${MERMAID_WARN_EDGES}); narrow the view with a stylesheet or \`open\``);
    }
    if (text.length > MERMAID_WARN_CHARS) {
      ctx.logger.warn(`${text.length} characters is more than Mermaid renders by default (over ${MERMAID_WARN_CHARS}); narrow the view with a stylesheet or \`open\``);
    }
    const fence = params.fence === true;
    const body = fence ? `\`\`\`mermaid
${text}\`\`\`
` : text;
    const outPath = resolve10(ctx.projectRoot, params.out ?? deriveOutPath(params.diagram, fence ? ".md" : ".mmd"));
    yield* writeText(fail15, "write", outPath, body);
    return init(new MermaidOutput, { outPath, bytesWritten: Buffer.byteLength(body, "utf8"), nodes, edges });
  })
});

// packages/ops/src/registry.ts
var REGISTRY = [
  renderOp,
  validateOp,
  formatOp,
  initOp,
  bindOp,
  watchOp,
  diffOp,
  openOp,
  mermaidOp
];
// packages/ops/src/zod_argv.ts
import { parseArgs } from "node:util";
function toKebabCase(key) {
  let result3 = "";
  for (let i = 0;i < key.length; i++) {
    const ch = key[i];
    const isUpper = ch >= "A" && ch <= "Z";
    const sep = isUpper && i > 0 ? "-" : "";
    const lower = isUpper ? ch.toLowerCase() : ch;
    result3 = result3 + sep + lower;
  }
  return result3;
}
function toCamelCase(key) {
  const parts2 = key.split("-");
  let result3 = parts2[0];
  for (let i = 1;i < parts2.length; i++) {
    const part = parts2[i];
    const capitalized = part.length > 0 ? part[0].toUpperCase() + part.slice(1) : "";
    result3 = result3 + capitalized;
  }
  return result3;
}
function unwrapField(schema) {
  const typeName = schema._def.typeName;
  if (typeName === "ZodOptional" || typeName === "ZodDefault") {
    return unwrapField(schema._def.innerType);
  } else {
    return schema;
  }
}
function getTypeLabel(innerTypeName, inner) {
  if (innerTypeName === "ZodString") {
    return "string";
  } else if (innerTypeName === "ZodNumber") {
    return "number";
  } else if (innerTypeName === "ZodBoolean") {
    return "boolean";
  } else if (innerTypeName === "ZodEnum") {
    const vals = inner._def.values;
    return "enum<" + vals.join("|") + ">";
  } else if (innerTypeName === "ZodArray") {
    return "string[]";
  } else {
    return "string";
  }
}
function getRequiredTag(outerTypeName, rawSchema) {
  if (outerTypeName === "ZodOptional") {
    return "[optional]";
  } else if (outerTypeName === "ZodDefault") {
    const defaultValue = rawSchema._def.defaultValue();
    return `[default: ${String(defaultValue)}]`;
  } else {
    return "[required]";
  }
}
function parseArgv(schema, argv) {
  const options = {};
  const numberKeys = [];
  const shapeEntries = Object.entries(schema.shape);
  for (const shapeEntry of shapeEntries) {
    const key = shapeEntry[0];
    const rawSchema = shapeEntry[1];
    const flagName = toKebabCase(key);
    const inner = unwrapField(rawSchema);
    const typeName = inner._def.typeName;
    if (typeName === "ZodString") {
      options[flagName] = { type: "string" };
    } else if (typeName === "ZodNumber") {
      options[flagName] = { type: "string" };
      numberKeys.push(key);
    } else if (typeName === "ZodBoolean") {
      options[flagName] = { type: "boolean" };
    } else if (typeName === "ZodEnum") {
      options[flagName] = { type: "string" };
    } else if (typeName === "ZodArray") {
      options[flagName] = { type: "string", multiple: true };
    } else {
      throw new Error(`parseArgv: unsupported Zod type for field "${key}" — use a different schema, or restructure`);
    }
  }
  const { values } = parseArgs({ args: argv, options, allowPositionals: false });
  const rebuilt = {};
  const valueEntries = Object.entries(values);
  for (const valueEntry of valueEntries) {
    const kebabKey = valueEntry[0];
    const val = valueEntry[1];
    rebuilt[toCamelCase(kebabKey)] = val;
  }
  for (const numKey of numberKeys) {
    const val = rebuilt[numKey];
    if (val !== undefined) {
      rebuilt[numKey] = Number.parseFloat(val);
    }
  }
  const parsed = schema.parse(rebuilt);
  return parsed;
}
function formatOpHelp(op) {
  const meta = op;
  const shapeEntries = Object.entries(meta.params.shape);
  const rows = shapeEntries.map((entry) => {
    const key = entry[0];
    const rawSchema = entry[1];
    const outerTypeName = rawSchema._def.typeName;
    const inner = unwrapField(rawSchema);
    const innerTypeName = inner._def.typeName;
    const flagStr = "--" + toKebabCase(key);
    const typeStr = getTypeLabel(innerTypeName, inner);
    const descStr = rawSchema.description ?? "(no description)";
    const reqStr = getRequiredTag(outerTypeName, rawSchema);
    return [flagStr, typeStr, descStr, reqStr];
  });
  const maxFlag = rows.reduce((acc, row) => Math.max(acc, row[0].length), 0);
  const maxType = rows.reduce((acc, row) => Math.max(acc, row[1].length), 0);
  const maxDesc = rows.reduce((acc, row) => Math.max(acc, row[2].length), 0);
  const optionLines = rows.map((row) => {
    const flag = row[0].padEnd(maxFlag);
    const typeStr = row[1].padEnd(maxType);
    const desc = row[2].padEnd(maxDesc);
    return `  ${flag}  ${typeStr}  ${desc}  ${row[3]}`;
  });
  const headerLines = [
    `archeglyph ${meta.name} — ${meta.description}`,
    "",
    `Usage: archeglyph ${meta.name} [options]`,
    "",
    "Options:"
  ];
  return headerLines.concat(optionLines).join(`
`);
}
function formatRootHelp(ops) {
  const metas = ops;
  const opNames = metas.map((op) => op.name);
  const allNames = opNames.concat(["help"]);
  const maxName = allNames.reduce((acc, name) => Math.max(acc, name.length), 0);
  const subLines = metas.map((op) => {
    return `  ${op.name.padEnd(maxName)}  ${op.description}`;
  });
  const fixedLines = [
    `  ${"help".padEnd(maxName)}  Show this help (or pass --help to any subcommand)`
  ];
  const headerLines = [
    "archeglyph — node-and-edge graph rendering tool",
    "",
    "Usage: archeglyph <subcommand> [options]",
    "",
    "Subcommands:"
  ];
  const footerLines = [
    "",
    "Run `archeglyph <subcommand> --help` for per-command details."
  ];
  return headerLines.concat(subLines).concat(fixedLines).concat(footerLines).join(`
`);
}
// packages/cli/src/main.ts
function formatZodError(err) {
  if (err instanceof ZodError) {
    return err.issues.map((issue) => `  ${issue.path.join(".")}: ${issue.message}`).join(`
`);
  }
  return err instanceof Error ? err.message : String(err);
}
async function run(argv) {
  if (argv.length === 0 || argv[0] === "--help" || argv[0] === "-h" || argv[0] === "help") {
    process.stdout.write(formatRootHelp(REGISTRY));
    process.exit(0);
  }
  if (argv[0] === "--version" || argv[0] === "-V") {
    process.stdout.write(`0.0.0
`);
    process.exit(0);
  }
  const subcommand = argv[0];
  const rest = argv.slice(1);
  const op2 = REGISTRY.find((o) => o.name === subcommand);
  if (op2 === undefined) {
    process.stderr.write(`unknown subcommand: ${subcommand}

`);
    process.stderr.write(formatRootHelp(REGISTRY));
    process.exit(1);
  }
  if (rest.includes("--help") || rest.includes("-h")) {
    process.stdout.write(formatOpHelp(op2));
    process.exit(0);
  }
  let params;
  try {
    params = parseArgv(op2.params, rest);
  } catch (err) {
    process.stderr.write(`error parsing arguments for '${subcommand}':
`);
    process.stderr.write(formatZodError(err) + `

`);
    process.stderr.write(formatOpHelp(op2));
    process.exit(2);
  }
  const ctx = createOpContext();
  process.exit(await dispatchCli(op2, params, ctx));
}

// packages/cli/bin/archeglyph.ts
await run(process.argv.slice(2));
