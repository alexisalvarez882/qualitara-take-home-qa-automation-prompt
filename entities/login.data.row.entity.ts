export class LoginDataRow {
    readonly username: string
    readonly password: string
    readonly isValid: boolean
    readonly error?: string

    constructor(params: { username: string; password: string; isValid: true })
    constructor(params: { username: string; password: string; isValid: false; error: string })
    constructor(params: { username: string; password: string; isValid: boolean; error?: string }) {
        this.username = params.username
        this.password = params.password
        this.isValid = params.isValid
        this.error = params.error
    }
}

