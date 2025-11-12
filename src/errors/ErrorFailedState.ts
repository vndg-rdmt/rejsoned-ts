import ErrorUnmarshalError from "./ErrorUnmarshalError";

export default class ErrorFailedState extends ErrorUnmarshalError {
    constructor(
        public readonly failedFlag: "optional" | "nullable",
    ) {
        super();
    }

    get message(): string {
        return `value is not '${this.failedFlag}'`;
    }
}