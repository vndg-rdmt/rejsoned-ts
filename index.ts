import {
    JSONArray,
    JSONDate,
    JSONInt64,
    JSONObject,
    JSONString,
} from "./src/types";

import { JSONTagOptions } from "./src/JSONTagOptions";
import JSONTag from "./src/JSONTag";
import JSONType from "./src/JSONType";
import JSONSchema from "./src/JSONSchema";
import JSONField from "./src/JSONField";

export {
    JSONArray,
    JSONDate,
    JSONInt64,
    JSONObject,
    JSONString,
    JSONSchema,
    JSONTag,
    JSONTagOptions,
    JSONType,
}

export namespace Rejsoned {

    export const Array = JSONArray;
    export const Date = JSONDate;
    export const Int64 = JSONInt64;
    export const Object = JSONObject;
    export const String = JSONString;
    export const Schema = JSONSchema;
    export const Tag = JSONTag;
    export const Type = JSONType;
    export const Field = JSONField;
    export const TagOptions = JSONTagOptions;

    export function date(): JSONDate {
        return new JSONDate();
    }

    export function int64(): JSONInt64 {
        return new JSONInt64();
    }

    export function object<T extends {[key: string]: any}>(fields: Array<JSONField<keyof T, any, any>>): JSONObject<T> {
        return new JSONObject<T>(fields);
    }

    export function string(): JSONString {
        return new JSONString();
    }

    export function tag<O extends any, T extends JSONType<O>>(tagtype: T, opts?: JSONTagOptions): JSONTag<O,T> {
        return new JSONTag<O,T>(tagtype, opts);
    }

    export function field<F extends string | number | symbol, O extends any, T extends JSONType<O>> (field: F, tag: JSONTag<O, T>): JSONField<F, O, T> {
        return new JSONField(field, tag);
    }
}

const rejsoned = {
    array: JSONArray,
    date: JSONDate,
    int64: JSONInt64,
    object: JSONObject,
    string: JSONString,
    schema: JSONSchema,
    tag: JSONTag,
    type: JSONType,
    field: JSONField,
    TagOptions: JSONTagOptions,
}

// export default rejsoned;

