export default function DataError({ section }: { section: string }) {
  return (
    <p className="data-error" role="alert">
      {section} is unavailable. Check the Supabase connection and confirm the
      portfolio database migration has been applied.
    </p>
  );
}
