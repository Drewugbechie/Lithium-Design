/** Groups thousands, so 4820 reads as 4,820. */
export const defaultFormat = (value: number) => value.toLocaleString('en-US')
