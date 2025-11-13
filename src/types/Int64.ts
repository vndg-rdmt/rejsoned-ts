import {
    ErrorUnmarshalError,
    ErrorMismatchType,
} from "../errors";
import JSONType from "../JSONType";;

/**
 * JSON int64 tag type. Used in JSON Schema for
 * defining int64 types in json.
 */
export default class JSONInt64 extends JSONType<number> {

    static get typeName(): string {
        return "int64";
    }

    constructor() {
        super();
    }

    get name(): string {
        return JSONInt64.typeName;
    }

    unmarshal(value: any): number|ErrorUnmarshalError {
        if (typeof value == "number") {
            return value;
        }

        return new ErrorMismatchType(this.name, typeof value);
    }

    default(): number {
        return 0;
    }
}
