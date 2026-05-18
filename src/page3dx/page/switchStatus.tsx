function statusComp(status: string) {
  switch (status) {
    case "actif":
      return "brown";
    case "inactif":
      return "red";
    case "en attente":
      return "green";
    default:
      return undefined;
  }
}

const SwitchStatus = () => {
  const objets = [
    {
      id: 1,
      name: "Objet A",
      status: "actif",
    },
    {
      id: 2,
      name: "Objet B",
      status: "inactif",
    },
    {
      id: 3,
      name: "Objet C",
      status: "en attente",
    },
  ];

  const STATUS_COLORS: Record<string, string> = {
    "actif": "brown",
    "inactif": "red",
    "en attente": "green",
}

  return (
    <div>
      {objets.map((el) => (
        <div key={el.id}>
          <p>{el.name}</p>
          <p style={{ color: statusComp(el.status) }}>{el.status}</p>
        </div>
      ))}
        <hr />
      <div>
        {objets.map((el) => (
        <div key={el.id}>
          <p>{el.name}</p>
          <p style={{ color: STATUS_COLORS[el.status] }}>{el.status}</p>
        </div>
      ))}
      </div>
    </div>
  );
};

export default SwitchStatus;
