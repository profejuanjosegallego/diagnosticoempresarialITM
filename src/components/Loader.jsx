export default function Loader({ text = "Cargando..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3 animate-fade-in">
      <div className="w-10 h-10 border-3 border-itm-blue/20 border-t-itm-blue rounded-full animate-spin" />
      <p className="text-sm text-itm-blue/60">{text}</p>
    </div>
  );
}
