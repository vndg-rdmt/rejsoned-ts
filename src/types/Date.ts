import {
    ErrorUnmarshalError,
    ErrorMismatchType,
} from "../errors";
import JSONType from "../JSONType";;

/**
 * JSON date tag type. Used in JSON Schema for
 * defining date types in json.
 */
export default class JSONDate extends JSONType<Date> {

    static get typeName(): string {
        return "Date";
    }

    public static valid(v: any): boolean {
        return (v instanceof Date && !isNaN(v.getTime()));
    }

    constructor() {
        super();
    }

    get name(): string {
        return JSONDate.name;
    }

    unmarshal(value: any): Date|ErrorUnmarshalError {

        if (typeof value == "string") {
            try {
                const res = new Date(Date.parse(value));
                if (JSONDate.valid(res)) {
                    return res;
                }
            } catch {}
        }

        return new ErrorMismatchType(this.name, typeof value);
    }

    default(): Date {
        return new Date(0);
    }
}