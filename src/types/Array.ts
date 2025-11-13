import { ErrorUnmarshalError } from "../errors";
import JSONTag from "../JSONTag";
import JSONType from "../JSONType";

export default class JSONArray<T> extends JSONType<Array<T>> {
    
    constructor(
        protected readonly tag: JSONTag<Array<T>, JSONType<Array<T>>>,
    ) {
        super();
    }

    unmarshal(value: any): T[] | ErrorUnmarshalError {
        if (Array.isArray(value)) {
            const ctx = this;

            for (let i = 0; i < value.length; i++) {
                const res = ctx.tag.unmarshal(value[i]);
                if (ErrorUnmarshalError.is(res)) {
                    return res;
                }
                value[i] = res;
            }
            return value;
        }

        return this.default();
    }

    default(): T[] {
        return [];
    }
}