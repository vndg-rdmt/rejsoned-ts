import {
    ErrorUnmarshalError,
    ErrorMismatchType,
} from "../errors";
import JSONType from "../JSONType";;


/**
 * JSON string tag type. Used in JSON Schema for
 * defining string types in json.
 */
export default class JSONString extends JSONType<string> {

    static get typeName(): string {
        return "string";
    }
    
    constructor() {
        super();
    }
    
    get name(): string {
        return JSONString.typeName;
    }

    unmarshal(value: any): any|ErrorUnmarshalError {
        if (typeof value == "string") {
            return value;
        }

        return new ErrorMismatchType(this.name, typeof value);
    }

    default(): string {
        return "";
    }
}
