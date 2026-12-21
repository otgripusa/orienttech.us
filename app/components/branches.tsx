const branches = [
  {
    name: "Salwa",
    address: "Street 340, Building 452, Ain Khalid, Salwa Road, Doha",
    phone: "+974 3129 4192",
  },
  { name: "Duhail", address: "Zone 30, Street 854, Building 126, Duhail, Doha", phone: "+974 3129 4193" },
  { name: "Al Rayyan", address: "Building 452, Street 350, Zone 52, Al Rayyan", phone: "+974 3129 4191" },
  { name: "Al Waab", address: "Street 340, Zone 55, Building 280, Al Waab, Doha", phone: "+974 3129 4194" },
];

export function Branches({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "grid grid-cols-2 gap-4" : "grid gap-4 md:grid-cols-2 lg:grid-cols-4"}>
      {branches.map(({ name, phone, address }) => (
        <div key={name} className={compact ? "panel p-3 min-[370px]:p-4" : "panel p-6"}>
          <h3 className="text-title-md mb-1">
            {name}
            {!compact && " Branch"}
          </h3>
          {!compact && <p className="text-body-sm text-light-on-surface-variant mb-2">{address}</p>}
          <a
            className={`block font-mono text-mono-sm hover:underline ${compact ? "text-light-on-surface-variant" : "text-light-primary"}`}
            href={`tel:${phone.replaceAll(" ", "")}`}
          >
            {phone}
          </a>
        </div>
      ))}
    </div>
  );
}
