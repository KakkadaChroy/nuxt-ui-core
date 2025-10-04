export default defineAppConfig({
  ui: {
    colors: {
      primary: 'green',
      neutral: 'slate'
    },
    button: {
      slots: {
        base: [
          'rounded-full'
        ]
      }
    },
    table: {
      slots: {
        th: 'bg-primary'
      }
    },
    icons: {
      loading: 'i-heroicons-arrow-path-20-solid'
    }
  }
})
