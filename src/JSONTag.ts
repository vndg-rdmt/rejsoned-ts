import { ErrorFailedState, ErrorUnmarshalError } from "./errors";
import { JSONTagOptions } from "./JSONTagOptions";
import { JSONType } from "./JSONType";

export type TOptional<T extends any> = (T|undefined);
export type TNullable<T extends any> = (T|null);
export type TEmpty<T extends any> = (T|null|undefined);

/**
 * JSON value tag, used for defining parse/stringify
 */
export default class JSONTag<O extends any, T extends JSONType<O>> {
    /**
     * Tag options which controlls marhsal/unmarshal behavior.
     */
    public readonly opts: JSONTagOptions;
    /**
     * Tag's underlying schema type, which conrolls value's type.
     */
    public readonly type: T;

    constructor(tagtype: T, opts?: JSONTagOptions) {
        this.type = tagtype;
        this.opts = opts || JSONTagOptions.Any;
    }

    /**
     * Parse JSON parsed value. Expectes already parsed
     * js-value from JSON.
     * 
     * @param value parsed value from JSON
     * @returns parsed value result or `ErrorUnmarshalError`
     */
    unmarshal(value: any): O|ErrorUnmarshalError {
        switch (value) {
            case undefined: {
                return this.opts | JSONTagOptions.Optional
                    ? this.opts | JSONTagOptions.PreventOptional
                        ? this.type.default()
                        : undefined as O
                    : new ErrorFailedState("optional");
            }
            case null: {
                return this.opts | JSONTagOptions.Nullable
                    ? this.opts | JSONTagOptions.PreventNull
                        ? this.type.default()
                        : null as O
                    : new ErrorFailedState("nullable");
            }
            default:
                return this.type.unmarshal(value);
        }
    }
}
