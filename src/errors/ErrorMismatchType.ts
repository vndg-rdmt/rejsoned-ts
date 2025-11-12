import ErrorUnmarshalError from "./ErrorUnmarshalError";

export default class ErrorMismatchType extends ErrorUnmarshalError {
    constructor(
        public readonly expectedType: string,
        public readonly actualType: string,
    ) {
        super();
    }

    get message(): string {
        return `expected '${this.expectedType}', got '${this.actualType}'`;
    }
}