import JSONTag from "./JSONTag";
import JSONType from "./JSONType";

export default class JSONObjectField<F extends string | number | symbol, O extends any, T extends JSONType<O>> {
    constructor(
        public readonly field: F,
        public readonly tag: JSONTag<O, T>,
    ) {}
}
