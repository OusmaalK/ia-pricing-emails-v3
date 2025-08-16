# IA Pricing + EmailJS (Vite + React + Tailwind)

## Lancer
```bash
npm install
npm run dev
```

## Identifiants EmailJS intégrés
- SERVICE_ID = `service02`
- TEMPLATE_ID = `templatte_02`
- PUBLIC_KEY = `zWsp1udh_8GVcBES`

> ⚠️ Clé publique uniquement. Ne mettez jamais votre clé privée côté front-end.

## Template EmailJS (ID: `templatte_02`)
**Subject:**
```
Nouvelle demande de devis : {{plan}}
```
**HTML Body:**
```html
<h2>Nouvelle demande de devis</h2>
<p><strong>Plan choisi :</strong> {{plan}}</p>
<p><strong>Entreprise :</strong> {{company}}</p>
<p><strong>Nom du contact :</strong> {{contact}}</p>
<p><strong>Email :</strong> {{email}}</p>
<p><strong>Téléphone :</strong> {{phone}}</p>
{{#if message}}<p><strong>Message :</strong><br/> {{message}}</p>{{/if}}
<hr>
<p>📌 Cet email a été envoyé automatiquement via le formulaire de votre site.</p>
```

## Test d'email (exemple attendu)
**Objet :** `Nouvelle demande de devis : Business`

**Contenu (exemple) :**
```html
<h2>Nouvelle demande de devis</h2>
<p><strong>Plan choisi :</strong> Business</p>
<p><strong>Entreprise :</strong> SARL TechVision</p>
<p><strong>Nom du contact :</strong> Ahmed B.</p>
<p><strong>Email :</strong> ahmed.ben@example.com</p>
<p><strong>Téléphone :</strong> +213 670 123 456</p>
<p><strong>Message :</strong><br/> Bonjour, nous souhaitons une démonstration.</p>
<hr>
<p>📌 Cet email a été envoyé automatiquement via le formulaire de votre site.</p>
```
