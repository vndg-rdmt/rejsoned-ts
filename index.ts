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

const Rejsoned = {

    Array:      JSONArray,
    Date:       JSONDate,
    Int64:      JSONInt64,
    Object:     JSONObject,
    String:     JSONString,
    Schema:     JSONSchema,
    Tag:        JSONTag,
    Type:       JSONType,
    Field:      JSONField,
    TagOptions: JSONTagOptions,

    date(): JSONDate {
        return new JSONDate();
    },

    int64(): JSONInt64 {
        return new JSONInt64();
    },

    array<T>(tag: JSONTag<Array<T>, JSONType<Array<T>>>) {
        return new JSONArray<T>(tag);
    },

    object<T extends {[key: string]: any}>(proto: new () => T, fields: Array<JSONField<keyof T, any, any>>): JSONObject<T> {
        return new JSONObject<T>(proto, fields);
    },

    string(): JSONString {
        return new JSONString();
    },

    tag<O extends any, T extends JSONType<O>>(tagtype: T, opts?: JSONTagOptions): JSONTag<O,T> {
        return new JSONTag<O,T>(tagtype, opts);
    },

    field<F extends string | number | symbol, O extends any, T extends JSONType<O>> (field: F, tag: JSONTag<O, T>): JSONField<F, O, T> {
        return new JSONField(field, tag);
    },

}

export default Rejsoned;
