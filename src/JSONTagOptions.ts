/**
 * JSON type flags, which determines
 */
export enum JSONTagOptions {
    /**
     * Default none flag value.
     */
    Any             = 0x00000000,
    /**
     * if set, `undefined` values is allowed.
     */
    Optional        = 0x00000001,
    /**
     * if set, `undefined` values is allowed, but prevents value
     * to be `undefined`, which sets value to it's type default value.
     */
    PreventOptional = 0x00000011,
    /**
     * if set, `null` value is allowed.
     */
    Nullable        = 0x00000100,
    /**
     * if set, `null` value is allowed, but prevents value to
     * be `null`, which sets value to it's type default value.
     */
    PreventNull     = 0x00001100,
    /**
     * Macro that allows, but not prevents `undefined` and `null`,
     * values.
     */
    Empty           = 0x00000101,
    /**
     * Macro that allows, but prevents `undefined` and `null`,
     * which results value to be always set to it's default value.
     */
    NonEmpty        = 0x00001111,
}
