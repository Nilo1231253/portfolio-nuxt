export function usePortfolioSeo(title: string, description: string) {
  const pageTitle = `${title} | Georcy Nilo Perez`

  useHead({ title: pageTitle })
  useSeoMeta({
    description,
    ogTitle: pageTitle,
    ogDescription: description,
    ogType: 'website',
    ogImage: '/images/profile.png',
    twitterTitle: pageTitle,
    twitterDescription: description,
    twitterCard: 'summary_large_image',
  })
}
