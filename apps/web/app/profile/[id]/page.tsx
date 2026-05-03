export default function Profile({ params }: { params: { id: string }}) {
  return <main className="p-8"><h1 className="text-4xl">Profile {params.id}</h1></main>;
}
