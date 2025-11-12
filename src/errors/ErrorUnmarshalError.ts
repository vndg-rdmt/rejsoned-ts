export default abstract class ErrorUnmarshalError {

    public static is(value: any): boolean {
        return (
            (typeof value === "object") &&
            (ErrorUnmarshalError.prototype.isPrototypeOf(value))
        );
    }

    public static check(value: any): never|void {
        if (ErrorUnmarshalError.is(value)) {
            throw value;
        }
        return;
    }

    get message(): string {return ""}
    constructor() {}
}