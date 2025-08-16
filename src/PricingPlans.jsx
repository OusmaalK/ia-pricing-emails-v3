import { useState } from "react"
import emailjs from "emailjs-com"

// ⚠️ Identifiants EmailJS (tes valeurs)
const SERVICE_ID = "service02"
const TEMPLATE_ID = "template_02"
const PUBLIC_KEY = "zVwsp1udh_8GVcBES"

export default function PricingPlans() {
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    company: "",
    contact: "",
    email: "",
    phone: "",
    message: "",
  })

  const plans = [
    {
      name: "Starter",
      price: "25.000 – 40.000 DA / mois",
      setup: "80.000 – 120.000 DA (one-shot)",
      features: [
        "Chatbot simple (WhatsApp ou site web)",
        "Tableau de bord basique (ventes)",
        "Support email basique",
      ],
    },
    {
      name: "Business",
      price: "60.000 – 100.000 DA / mois",
      setup: "150.000 – 200.000 DA (one-shot)",
      features: [
        "Chatbot multicanal (site, WhatsApp, Messenger)",
        "Tableaux de bord interactifs (stocks, ventes, performance)",
        "Automatisation administrative simple",
        "Segmentation clients + email marketing",
        "Support email + téléphone",
      ],
    },
    {
      name: "Premium",
      price: "150.000 – 250.000 DA / mois",
      setup: "250.000 – 400.000 DA (one-shot)",
      features: [
        "Chatbot avancé avec intégration CRM",
        "BI avancée + analyse prédictive",
        "Automatisation multi-départements",
        "Vision par ordinateur + OCR",
        "Recommandation e-commerce + pub ciblée",
        "Cybersécurité IA (SOC + détection fraude)",
        "Support prioritaire 24/7",
      ],
    },
  ]

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedPlan) return alert("Veuillez choisir un plan avant d'envoyer.")
    setLoading(true)
    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        { ...formData, plan: selectedPlan },
        PUBLIC_KEY
      )
      .then(() => {
        alert("Votre demande a été envoyée avec succès ✅")
        setFormData({
          company: "",
          contact: "",
          email: "",
          phone: "",
          message: "",
        })
        setSelectedPlan(null)
      })
      .catch((err) => {
        console.error(err)
        alert("Une erreur est survenue ❌ Vérifiez vos identifiants EmailJS.")
      })
      .finally(() => setLoading(false))
  }

  return (
    <div className="space-y-10">
      {/* Plans */}
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="rounded-2xl bg-white shadow-lg p-6 flex flex-col"
          >
            <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
            <p className="text-lg text-gray-700 mb-1">{plan.price}</p>
            <p className="text-sm text-gray-500 mb-4">
              Mise en place : {plan.setup}
            </p>
            <ul className="space-y-2 flex-1">
              {plan.features.map((f, i) => (
                <li key={i} className="text-gray-700">
                  ✅ {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setSelectedPlan(plan.name)}
              className="mt-6 w-full rounded-xl bg-black text-white py-2 hover:bg-gray-800"
            >
              Demander un devis
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl relative">
            {/* Bouton fermer */}
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
            >
              ✖
            </button>

            <h3 className="text-xl font-bold mb-4">
              Formulaire de demande – {selectedPlan}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium mb-1"
                >
                  Nom de l’entreprise
                </label>
                <input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/30"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact"
                    className="block text-sm font-medium mb-1"
                  >
                    Nom et prénom du contact
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/30"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-1"
                  >
                    Téléphone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/30"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-1"
                >
                  Email professionnel
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/30"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-1"
                >
                  Message / besoins spécifiques
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/30"
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="min-w-[180px] rounded-xl bg-black text-white py-2 hover:bg-gray-800"
                >
                  {loading ? "Envoi en cours..." : "Envoyer la demande"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="rounded-2xl px-4 py-2 border font-medium hover:bg-gray-50"
                >
                  Annuler
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Les informations envoyées seront reçues à l’adresse configurée
                dans EmailJS.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
