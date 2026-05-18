import { useEffect, useState } from "react"

function SearchMultipletest() {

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

  const [search, setSearch] = useState("")
  const [erp, setErp] = useState("")   
  const [dashboard , setDashboard] = useState("")        
  const [hasRole, setHasRole] = useState(false) 

  const filtered = widgets.filter((el) => {
    const matchSearch = el.name.toLowerCase().includes(search.toLowerCase())
    const matchErp = erp === "" || el.erp === erp
    const matchDashbooard = dashboard === "" || el.dashboard === dashboard
    const matchRole = !hasRole || el.role !== null

    return matchSearch && matchErp && matchRole && matchDashbooard
  })


  const filteredDashboardwidget = [...new Set(widgets.map((el) => el.dashboard))]
  
  useEffect(() => {
    console.log(filteredDashboardwidget);
  }, [])

  return (
    <div>
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={erp} onChange={(e) => setErp(e.target.value)}>
        <option value="">Tous les ERP</option>
        <option value="ARP">ARP</option>
        <option value="APS">APS</option>
        <option value="MES">MES</option>
        <option value="TiCon">TiCon</option>
      </select>

      <select value={dashboard} onChange={(e) => setDashboard(e.target.value)}>
        <option value="">Tous les dashboards</option>
        {filteredDashboardwidget.map((d) => (
            <option key={d} value={d}>{d}</option>
        ))}
    </select>

      <label>
        <input
          type="checkbox"
          checked={hasRole}
          onChange={(e) => setHasRole(e.target.checked)}
        />
        Avec rôle uniquement
      </label>

      {filtered.map((el) => (
        <div key={el.id}>
          <p>{el.name} — {el.erp} - {el.dashboard}</p>
        </div>
      ))}
    </div>
  )
}

export default SearchMultipletest;