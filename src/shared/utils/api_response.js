class ApiResponse {
    constructor(data, message = "SUCCESS") {
        this.message = message
        this.data = data
        this.success = true
    }
}

export default ApiResponse