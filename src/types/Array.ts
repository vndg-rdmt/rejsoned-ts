import JSONType from "../JSONType";;

export default class JSONArray<T> extends JSONType<Array<T>> {
    
    constructor() {
        super();
    }

    unmarshal(value: any): T[] | Error {
        return [];
    }

    default(): T[] {
        return [];
    }
}