import { useState } from "react"

function Searchtest() {

  const widgets =  [
    {
      "id": 1,
      "name": "PublishRoutingBOM",
      "dashboard": "Routing + M-BOM Publication Dashboard",
      "erp": "ARP",
      "role": "Routing_BOM_Publisher",
      "description": "Permet au ME d'envoyer ses Routings et BOM vers ARP",
      "actions": ["Publish Routing", "Publish BOM", "Display Status", "Check Info"]
    },
    {
      "id": 2,
      "name": "Configuration Request",
      "dashboard": "MPC Dashboard",
      "erp": "APS",
      "role": "ManufChangeRole",
      "description": "Permet au ME de demander une configuration pour un PPC"
    },
    {
      "id": 3,
      "name": "Configuration Monitoring",
      "dashboard": "MPC Dashboard",
      "erp": "APS",
      "role": "ManufChangeRole",
      "description": "Affiche les réponses APS et permet de choisir une configuration"
    },
    {
      "id": 4,
      "name": "PPC Subscription",
      "dashboard": "MPC Dashboard",
      "erp": "APS",
      "role": "ManufChangeRole",
      "description": "Permet au ME de s'abonner à ses PPCs pour suivre les changements"
    },
    {
      "id": 5,
      "name": "DS Update & BlackList",
      "dashboard": "MPC Dashboard",
      "erp": "APS",
      "role": "ManufChangeRole",
      "description": "Contrôle le flux de modifications venant de l'Engineering"
    },
    {
      "id": 6,
      "name": "Operation Time Monitoring",
      "dashboard": "TiCon Dashboard",
      "erp": "TiCon",
      "role": "ManufTiconRole",
      "description": "Calcule le temps de travail pour chaque opération"
    },
    {
      "id": 7,
      "name": "Import Document and Jigs & Tools",
      "dashboard": "My First Dashboard",
      "erp": "ARP",
      "role": null,
      "description": "Importe depuis ARP les outils et documents vers la R-View"
    },
    {
      "id": 8,
      "name": "MESSmartProxy",
      "dashboard": "MES Viewer Dashboard",
      "erp": "MES",
      "role": "MESViewerRole",
      "description": "Interface ouvrier pour interagir avec les détails d'une opération"
    },
    {
      "id": 9,
      "name": "3DWorkbook",
      "dashboard": "MES Viewer Dashboard",
      "erp": "MES",
      "role": "MESViewerRole",
      "description": "Affiche la maquette 3D et les iSOI pour l'ouvrier en usine"
    },
    {
      "id": 10,
      "name": "E2E Process",
      "dashboard": "E2E Process Dashboard",
      "erp": null,
      "role": "ManufChangeRole",
      "description": "Vue synthétique du processus complet de préparation de travail"
    }
  ]
  const [search,setSearch] = useState("")

  const filtered = widgets.filter((el) =>
    el.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {/* L'input est TOUJOURS affiché, peu importe le state */}
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Seule la liste change selon le contenu de search */}
      {search === "" ? (
        <div>
          {widgets.map((el) => (
            <div key={el.id}>
              <p>{el.name}</p>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <h1>Filtered</h1>
          {filtered.map((el) => (
            <div key={el.id}>
              <p>{el.name} : {el.id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Searchtest