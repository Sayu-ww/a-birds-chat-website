import { SharedUi } from '@shared'
import { LayoutUi } from '@widgets/layout'

export default function IndexRoute() {
  return (
    <LayoutUi.Layout>
      <SharedUi.BackButton className='pt-5'/>
      <SharedUi.ContactsSection timestampOffsetMinutes={3} className='my-auto'/>
    </LayoutUi.Layout>
  )
}
