export class ErrorWithCause extends Error {
    cause;
    constructor(message, options) {
        super(message);
        this.name = this.constructor.name;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.cause = options?.cause;
    }
}
