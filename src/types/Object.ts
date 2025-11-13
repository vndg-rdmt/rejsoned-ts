import {
    ErrorFieldFailed,
    ErrorMismatchType,
    ErrorUnmarshalError,
} from "../errors";
import JSONType from "../JSONType";
import JSONObjectField from "../JSONField";


export default class JSONObject<T extends {[key: string]: any}> extends JSONType<T>{

    static get typeName(): string {
        return "Object";
    }

    constructor(
        protected readonly proto: (new () => T)|null|undefined,
        protected readonly fields: Array<JSONObjectField<keyof T, any, any>>,
    ) {
        super();
    }

    get name(): string {
        return JSONObject.typeName;
    }
    
    unmarshal(value: any): T|ErrorUnmarshalError {
        if (typeof value === "object") {
            return this.parseFields(value);
        }

        return new ErrorMismatchType(this.name, typeof value)
    }


    default() {
        if (!this.proto) {
            return {} as T;
        }
        return new this.proto();
    }

    protected parseFields(obj: T): T|ErrorUnmarshalError {
        for (let i = 0; i < this.fields.length; i++) {
            const value = this.fields[i].tag.unmarshal(
                obj[this.fields[i].field]
            );
            if (ErrorUnmarshalError.is(value)) {
                return new ErrorFieldFailed(
                    this.fields[i].field as string,
                    value,
                )
            };
            obj[this.fields[i].field] = value;
        }

        return obj;
    }
}