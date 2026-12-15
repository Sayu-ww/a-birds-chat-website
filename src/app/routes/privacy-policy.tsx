import { SharedLib, SharedUi } from '@shared'
import { LayoutUi } from '@widgets/layout'
import { Link } from 'react-router'

export default function PrivacyPolicy() {
  const renderWithBoldNot = (value: string) => {
    return value.split(/\b(not)\b/gi).map((part, index) => {
      if (/^not$/i.test(part)) {
        return <strong key={index}>{part}</strong>
      }

      return part
    })
  }

  return (
    <LayoutUi.Layout>
      <section className="flex flex-col gap-3 bg-black py-5 lg:py-10">
        <SharedUi.BackButton />
        <article className="flex flex-col gap-3 text-white">
          {/* header */}
          <div className="flex flex-col gap-3">
            <h1 className="text-2.5xl/8">{SharedLib.Consts.PrivacyPolicy.header.title}</h1>
            <span className="text-gray-450/60 text-sm md:text-xl">
              {SharedLib.Consts.PrivacyPolicy.header.lastUpdated}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {SharedLib.Consts.PrivacyPolicy.rules.map(({ context, title }, index) => (
              <div key={index} className="flex flex-col gap-3">
                <hr className="text-dark-gray-950 mt-2 flex w-full items-center justify-center self-center py-2 lg:mt-6" />
                <h3 className="text-lg/5.5 md:md:text-2xl">
                  {index + 1}. {title}
                </h3>
                {context.map(({ text, list }, contextIndex) => (
                  <div key={contextIndex} className="flex flex-col gap-2">
                    {text.map((value, textIndex) => (
                      <span className="text-sm md:text-xl" key={textIndex}>
                        {title === 'No Personal Data Collection' ? renderWithBoldNot(value) : value}
                      </span>
                    ))}
                    <ul className="flex flex-col gap-1">
                      {list?.map((listItem, textIndex) => (
                        <li
                          className="relative pl-4 before:absolute before:top-0.5 before:left-0 before:text-sm before:content-['•'] md:text-xl"
                          key={textIndex}
                        >
                          {title === 'No Personal Data Collection' ? renderWithBoldNot(listItem) : listItem}
                        </li>
                      ))}
                    </ul>
                    {index === SharedLib.Consts.PrivacyPolicy.rules.length - 1 && (
                      <ul className="flex flex-col gap-1 md:text-xl">
                        <li className="relative pl-4 before:absolute before:top-0.5 before:left-0 before:text-sm before:content-['•']">
                          A-Birds Chat
                        </li>
                        <li className="relative pl-4 before:absolute before:top-0.5 before:left-0 before:text-sm before:content-['•']">
                          Website:{' '}
                          <Link to="https://lyskimasaski.work" className="text-blue-550 underline">
                            lyskimasaski.work
                          </Link>
                        </li>
                        <li className="relative pl-4 before:absolute before:top-0.5 before:left-0 before:text-sm before:content-['•']">
                          Email:{' '}
                          <Link to="mailto:info@lyskimasaski.work" className="text-blue-550 underline">
                            info@lyskimasaski.work
                          </Link>
                        </li>
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </article>
      </section>
    </LayoutUi.Layout>
  )
}
