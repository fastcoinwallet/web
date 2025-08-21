import { ErrorWithDetails } from './ErrorWithDetails';
export function createErrorClass(name) {
    const cls = {
        [name]: class extends ErrorWithDetails {
            constructor(message, options) {
                super(message, options);
                this.name = name;
                this.code = options?.code || `ERR_${name.substring(0, name.indexOf('Error'))}`;
            }
        },
    };
    return cls[name];
}
