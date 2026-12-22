export class FileSizeLimitReached extends Error {
  constructor() {
    super('File size limit reached.')
  }
}
