type JsonLdData = Record<string, unknown> | Record<string, unknown>[];

function JsonLdItem({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function JsonLd({ data }: { data: JsonLdData }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <JsonLdItem key={i} data={d} />
      ))}
    </>
  );
}
