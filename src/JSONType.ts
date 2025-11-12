import { ErrorUnmarshalError } from "./errors";

/**
 * JSON type protocol for custom types implementations, which
 * can be used for processing json parsed values.
 */
export default abstract class JSONType<T extends any> {
    
    static get typeName(): string {
        return "any";
    }
    
    get name(): string {
        return JSONType.typeName;
    }

    /**
     * Unmarshals parsed JSON value.
     */
    unmarshal(value: any): T|ErrorUnmarshalError {
        return value;
    };

    /**
     * Returns default value for this type.
     */
    default(): T {
        return null as any;
    };
}