import PricingPlans from './PricingPlans'
export default function App() {
  return (
    <div className="min-h-screen p-6">
      <header className="max-w-5xl mx-auto mb-6">
        <h1 className="text-3xl font-bold">Nos Offres IA</h1>
        <p className="text-gray-600">Choisissez un plan et envoyez votre demande de devis.</p>
      </header>
      <main className="max-w-5xl mx-auto">
        <PricingPlans />
      </main>
    </div>
  )
}
