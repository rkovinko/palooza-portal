import { getBiType } from '@/lib/bi-types.config'
import BiListPage from '@/components/bi/bi-list-page'

export default function Page() {
  const config = getBiType('subscription-contracts')
  return <BiListPage config={config} />
}
