export type TermsOfUseRule = {
  title: string
  context: Array<{
    text: string[]
    list?: string[]
  }>
}

export type TermsOfUse = {
  header: {
    title: string
    lastUpdated: string
  }
  rules: TermsOfUseRule[]
}
