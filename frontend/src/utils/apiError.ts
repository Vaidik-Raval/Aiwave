// utils/apiError.ts
export class ApiError extends Error {
  constructor(message: string, public showToast: boolean = true) {
    super(message);
  }
}

