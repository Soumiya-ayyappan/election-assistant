/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ElectionAssistant from "./components/ElectionAssistant"
import ButtonDemo from "./components/demo"

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <ElectionAssistant />
      {/* Visual Demo of the components requested */}
      <section className="bg-white py-12 border-t border-slate-200">
        <div className="container mx-auto px-8">
          <ButtonDemo />
        </div>
      </section>
    </div>
  )
}

