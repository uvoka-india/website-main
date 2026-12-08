import { ADD_ONS, PACKAGES } from "@/lib/site"

const features = [
  "Profile optimization",
  "Content strategy",
  "Design (banner, featured, carousels)",
  "Community and network building",
  "Outreach",
]

export default function PackagesTable() {
  return (
    <>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300 border-collapse">
          <caption className="sr-only">UVOKA LinkedIn branding packages compared</caption>
          <thead>
            <tr className="border-b border-purple-200 dark:border-purple-800">
              <th scope="col" className="py-3 pr-4 font-semibold text-gray-900 dark:text-white">Feature</th>
              {PACKAGES.map((p) => (
                <th key={p.name} scope="col" className="py-3 pr-4 font-semibold text-gray-900 dark:text-white">
                  {p.name}
                  <span className="block text-xs font-normal text-gray-500">{p.tier}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-purple-100 dark:border-purple-900">
              <th scope="row" className="py-3 pr-4 font-medium">Content pieces</th>
              {PACKAGES.map((p) => (
                <td key={p.name} className="py-3 pr-4">{p.content}</td>
              ))}
            </tr>
            {features.map((f) => (
              <tr key={f} className="border-b border-purple-100 dark:border-purple-900">
                <th scope="row" className="py-3 pr-4 font-medium">{f}</th>
                {PACKAGES.map((p) => (
                  <td key={p.name} className="py-3 pr-4">{p.includes.includes(f) ? "Yes" : "No"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
        Add-ons: {ADD_ONS.join(", ").toLowerCase()}. All packages include personalized strategy and dedicated support.
        Pricing is tailored to your goals and quoted after a short call.
      </p>
    </>
  )
}
