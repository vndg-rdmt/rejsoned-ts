import ErrorUnmarshalError from "./ErrorUnmarshalError";

export default class ErrorFieldFailed extends ErrorUnmarshalError {
    constructor(
        public readonly field: string,
        public readonly error: ErrorUnmarshalError,
    ) {
        super();
    }

    get message(): string {
        return `failed to parse field '${this.field}': ${this.error.message}`
    }
}