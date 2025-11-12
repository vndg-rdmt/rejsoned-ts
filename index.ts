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

const rejsoned = {
    Array: JSONArray,
    Date: JSONDate,
    Int64: JSONInt64,
    Object: JSONObject,
    String: JSONString,
    Schema: JSONSchema,
    Tag: JSONTag,
    TagOptions: JSONTagOptions,
    Type: JSONType,
}

export default rejsoned;
