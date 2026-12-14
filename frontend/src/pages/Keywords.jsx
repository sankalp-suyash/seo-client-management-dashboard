import ManagementPage from "../components/ManagementPage";

const fields = [
  {
    name: "client",
    label: "Client",
    type: "select",
    required: true,
  },
  {
    name: "keyword",
    label: "Keyword",
    required: true,
    placeholder: "Enter SEO keyword",
  },
  {
    name: "ranking",
    label: "Google Ranking",
    type: "number",
    min: 1,
    placeholder: "Enter current ranking",
  },
];

export default function Keywords() {
  return (
    <ManagementPage
      title="Keywords"
      subtitle="Track and update keyword rankings for your clients."
      resource="keywords"
      singular="Keyword"
      fields={fields}
      needsClient
    />
  );
}