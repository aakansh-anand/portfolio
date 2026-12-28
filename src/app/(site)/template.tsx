export default function SiteTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 motion-reduce:animate-none">
      {children}
    </div>
  );
}
