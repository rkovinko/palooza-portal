import { getBiType } from '@/lib/bi-types.config'
import BiDetailPage from '@/components/bi/bi-detail-page'

export default function Page({ params }) {
  const config = getBiType('subscription-contracts')
  return <BiDetailPage config={config} biId={params.biId} />
}
