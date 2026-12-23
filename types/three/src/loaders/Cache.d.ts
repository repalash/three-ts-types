declare const Cache: {
    /**
     * @default false
     */
    enabled: boolean;

    /**
     * @default {}
     */
    files: any;

    /**
     * @param type three-modded: keeps the file apart from the one without a type and from the other types (the responses
     * of `FileLoader` under their `responseType`, the blobs of `ImageLoader` and `ImageBitmapLoader` under `'blob'`).
     */
    add(key: string, file: any, type?: string): void;

    get(key: string): any;
    /**
     * three-modded: with a `type`, resolves with the file added with that type, or `undefined`.
     */
    get(key: string, type: string, mimeType?: string): Promise<any>;

    remove(key: string, type?: string): void;

    clear(): void;
};

export { Cache };
