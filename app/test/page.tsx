import { client } from "@/lib/sanity";

export default async function TestPage() {
  const posts = await client.fetch(`
    *[_type == "post"]{
      title
    }
  `);

  return (
    <pre>
      {JSON.stringify(posts, null, 2)}
    </pre>
  );
}