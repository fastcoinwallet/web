import cloneDeep from 'lodash.clonedeep';
import snakeCase from 'lodash.snakecase';
import { ErrorWithCause } from './ErrorWithCause';
export class ErrorWithDetails extends ErrorWithCause {
    details;
    /**
     * A string representing the error state
     *
     * This allows different language translations to be used for a given error
     * rather than relying on the text the programmer put in the error message
     */
    #code;
    constructor(message, options) {
        super(message, options);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (options?.details)
            this.details = cloneDeep(options.details);
        this.code = options?.code;
    }
    get code() {
        return this.#code;
    }
    /**
     * Normalize error codes to uppercase + snake_case for consistency
     */
    set code(value) {
        this.#code = snakeCase(value || 'ERR_UNKNOWN').toUpperCase();
    }
}
