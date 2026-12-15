import { SharedUi } from '@shared'
import { LayoutUi } from '@widgets/layout'

export default function NotFound() {
  return (
    <LayoutUi.Layout>
      <section className="my-auto !min-h-full">
        <article className="relative flex h-full flex-col justify-center">
          <div className="flex max-h-0 items-center justify-center">
            <svg viewBox="0 0 500 200" className="w-100">
              <defs>
                <path id="curve" d="M 50 150 A 200 120 0 0 1 450 150" fill="transparent" />
              </defs>

              <text className="fill-white text-3xl font-semibold tracking-wide">
                <textPath href="#curve" startOffset="50%" textAnchor="middle" fontSize={42}>
                  404: Page not found
                </textPath>
              </text>
            </svg>
          </div>
          <div className='flex-center'>
            <div className="md:shadow-ellipse-md shadow-ellipse shadow-blue-550 bg-blue-550 absolute translate-0 z-0 size-36 rounded-4xl blur-3xl md:size-20" />
            <SharedUi.Icon name="owlBlueFull" className="md:size-70 size-50 self-center z-10" />
          </div>
          <div className="flex max-h-0 items-center justify-center">
            <svg viewBox="0 0 500 200" className="w-100">
              <defs>
                <path id="curved" d="M 50 50 A 200 120 0 0 0 450 50" fill="transparent" />
              </defs>
              <text className="fill-white text-3xl font-semibold tracking-wide">
                <textPath
                  href="#curved"
                  startOffset="50%"
                  textAnchor="middle"
                  fontSize={42}
                  dominantBaseline="middle"
                >
                  404: Page not found
                </textPath>
              </text>
            </svg>
          </div>
        </article>
      </section>
    </LayoutUi.Layout>
  )
}