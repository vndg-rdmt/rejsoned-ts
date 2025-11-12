import { ErrorUnmarshalError } from "./errors";
import JSONTag from "./JSONTag";


/**
 * JSON Schema class. Defines a JSON serialize/deserialize-able
 * data type.
 */
export default class JSONSchema<T extends JSONTag<any, any>> {

    protected readonly tag: T;

    constructor (tag: T) {
        this.tag = tag;
    }

    unmarshal(value: any): T|never {
        const res = this.tag.unmarshal(value);
        ErrorUnmarshalError.check(res);
        return res as T;
    }
}
