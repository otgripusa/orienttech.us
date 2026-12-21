type SymbolName =
  | "arrow_back"
  | "arrow_forward"
  | "arrow_outward"
  | "close"
  | "expand_more"
  | "hub"
  | "local_shipping"
  | "mail"
  | "menu"
  | "oil_barrel"
  | "settings"
  | "south";

export function Icon({ name, className = "" }: { name: SymbolName; className?: string }) {
  return (
    <span aria-hidden="true" className={`symbol ${name} ${className}`}>
      {name}
    </span>
  );
}
